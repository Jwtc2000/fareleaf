import { createWorker, type Block, type Worker } from 'tesseract.js'
import { TESSERACT_DIR } from './engineDirs'
import {
  afterTotalWord,
  closeNumbers,
  fold,
  hasNoDecimals,
  cashSide,
  isNotTotalLine,
  isToPayLine,
  isTotalLine,
  NAMED_DATE,
  namedDateParts,
  plainDates,
  readLocale,
  wholeAmounts,
  withoutCardMask,
  printsWholeThousands,
  type ReceiptLocale,
} from './receiptLocale'
import { brandIn } from './merchantBrands'
import { isNewerLoaded, loadNewer, readWithNewer } from './reader'

export interface ExtractedReceipt {
  merchant?: string
  date?: string
  /**
   * The date with its day and month the other way round, when nothing on the
   * receipt settles which comes first: 03/11/2026 is March 11 in the US and
   * 3 November in most other places. See asksAboutDate in receiptLocale.ts.
   */
  otherDate?: string
  /** Something on the receipt says it is not from the US. */
  isForeign?: true
  /** Three-letter code, when the receipt settles it. A bare "$" does not. */
  currency?: string
  /** Its amounts have a bare "$": not euros or pounds, though it doesn't say whose dollars. */
  dollarSign?: true
  /** Time of day on the receipt, 24-hour "HH:MM". */
  time?: string
  total?: number
  /**
   * Set when `total` did not come from a line labelled as the total: it is
   * the amount charged to a card, or only the likeliest amount on the page.
   */
  totalIsGuess?: true
  rawText: string
}

/** A recognised line with the engine's confidence (0-100) in each word. */
export interface OcrLine {
  text: string
  words: { text: string; confidence: number }[]
}

// The OCR engine is self-hosted (see scripts/copy-tesseract-assets.mjs),
// so scanning works offline and never talks to a CDN.
const ASSET_BASE = `${import.meta.env.BASE_URL}${TESSERACT_DIR}`

let workerPromise: Promise<Worker> | null = null
let progressCallback: ((pct: number) => void) | null = null

function guessMark(total: number | undefined, labelled: boolean): { totalIsGuess?: true } {
  return total !== undefined && !labelled ? { totalIsGuess: true } : {}
}

/** The text reader could not be loaded, as opposed to a receipt it could not read. */
export class ReaderUnavailable extends Error {
  constructor() {
    super('Text reader unavailable')
    this.name = 'ReaderUnavailable'
  }
}

let readerLoaded = false

/** Whether a scan can start at once, with nothing left to load. */
export function isReaderLoaded(): boolean {
  return readerLoaded || isNewerLoaded()
}

/**
 * Load the text reader ahead of a scan: the newer one (src/reader) when it is
 * on the device and runs there, otherwise Tesseract. Rejects when neither can
 * be loaded: the first scan on a device needs a connection to fetch one.
 */
export async function loadReader(): Promise<void> {
  if (!(await loadNewer())) await getWorker()
}

/** Load Tesseract, which reads when the newer reader can't. */
export async function loadBackupReader(): Promise<void> {
  await getWorker()
}

function getWorker(): Promise<Worker> {
  if (!workerPromise) {
    workerPromise = createWorker('eng', 1, {
      workerPath: `${ASSET_BASE}/worker.min.js`,
      corePath: ASSET_BASE,
      langPath: ASSET_BASE,
      // tesseract.js keeps the unpacked model in IndexedDB under
      // `${cachePath}/eng.traineddata`. With no cachePath that key was
      // "./eng.traineddata" whatever the version, so a new model was never
      // fetched once a device had any copy. The versioned directory makes
      // each model its own entry; forgetOldModelCopies removes the old ones.
      cachePath: TESSERACT_DIR,
      logger: (m) => {
        if (m.status === 'recognizing text' && progressCallback) {
          progressCallback(Math.round(m.progress * 100))
        }
      },
    }).catch((err) => {
      workerPromise = null
      throw err
    })
    void workerPromise.then(
      () => {
        readerLoaded = true
        void forgetOldModelCopies(`${TESSERACT_DIR}/eng.traineddata`)
      },
      () => {},
    )
  }
  return workerPromise
}

/**
 * Delete every cached English model except the one in use. tesseract.js
 * stores them in the `keyval-store` database that its idb-keyval dependency
 * creates; the old "./eng.traineddata" copy of the larger model is about
 * 22 MB that nothing reads any more.
 *
 * Opening the database to look never creates it on a device that has none.
 */
export async function forgetOldModelCopies(currentKey: string): Promise<void> {
  try {
    if (typeof indexedDB === 'undefined') return
    const db = await new Promise<IDBDatabase | null>((resolve, reject) => {
      const req = indexedDB.open('keyval-store')
      // Opening a database that does not exist would create it. An upgrade
      // here means exactly that, so it is aborted and nothing is left behind.
      req.onupgradeneeded = () => req.transaction?.abort()
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => (req.error?.name === 'AbortError' ? resolve(null) : reject(req.error))
    })
    if (!db) return
    try {
      if (!db.objectStoreNames.contains('keyval')) return
      const store = db.transaction('keyval', 'readwrite').objectStore('keyval')
      const keys = await new Promise<IDBValidKey[]>((resolve, reject) => {
        const req = store.getAllKeys()
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
      })
      for (const key of keys) {
        if (typeof key === 'string' && key.endsWith('eng.traineddata') && key !== currentKey) store.delete(key)
      }
    } finally {
      db.close()
    }
  } catch {
    // Housekeeping only; scanning works either way.
  }
}

// A scanned PDF is read page by page only until a line labelled as the total
// turns up: most receipts have it on page 1, and an itinerary or folio rarely
// needs more than a few pages to reach it. A page with amounts but no total
// line does not stop the scan, since its largest amount is only a guess.
const MAX_SCANNED_PAGES = 5
// A page read with less confidence than this (0-100, averaged over its
// letters) is read again: first from a copy with dotted print joined into
// strokes, then, if that is not clearly better, from a straightened,
// enlarged and de-grained copy (ocrPrep.ts). In Chrome, on 60 degraded
// synthetic receipts that copy took merchants from 50 right to 58, dates
// from 51 to 58 and totals from 47 to 57, and on 60 more made after the
// rules were fixed from 53 to 57, 53 to 56 and 52 to 57; clean, European,
// dot-matrix and real receipts read the same as before.
//
// The second reading is used when it reads at least MORE_READ times as many
// letters with confidence SURE_WORD or more. Not the average: on a photo of
// a receipt on a textured table, joining turns the table into dark shapes
// the engine skips, so the average rises while the receipt itself reads
// worse. Measured in Chrome on 40 synthetic dot-matrix receipts and 142
// receipts with solid print: dot-matrix pages read at least 1.69 times as
// many sure letters the second time, the table photo 1.22 times, and the
// solid-print pages fewer, or the same.
const DOTTED_PRINT_CONFIDENCE = 70
const SURE_WORD = 80
const MORE_READ = 1.5

/**
 * Run on-device OCR on a receipt and heuristically extract the merchant name,
 * purchase date and total amount.
 *
 * Given several pages (a scanned PDF), page 1 is read first and later pages
 * only while no labelled total has been found, so a one-page receipt costs no
 * more than before. With none on any page read, the largest amount stands in.
 */
export async function extractReceipt(
  images: Blob | Blob[],
  onProgress?: (pct: number) => void,
): Promise<ExtractedReceipt> {
  const pages = (Array.isArray(images) ? images : [images]).slice(0, MAX_SCANNED_PAGES)
  // Found out before the first page: without either reader nothing can be read.
  const tesseract = () =>
    getWorker().catch(() => {
      throw new ReaderUnavailable()
    })
  if (!(await loadNewer())) await tesseract()
  // A wrapper of its own, so two scans passing the same function (the editor
  // always passes the same setter) are still told apart below.
  let pageIndex = 0
  // A further reading of a page keeps the bar where the first left it,
  // rather than sending it back to the start of the page.
  let furtherReading = false
  const mine = onProgress
    ? (pct: number) => {
        if (!furtherReading) onProgress(Math.round((pageIndex * 100 + pct) / pages.length))
      }
    : null
  progressCallback = mine
  type Reading = { text: string; lines: OcrLine[] }
  const read = async (image: Blob): Promise<Reading> => {
    const result = await (await tesseract()).recognize(image, {}, { text: true, blocks: true })
    return { text: result.data.text, lines: linesOf(result.data.blocks) }
  }
  const readNewer = async (image: Blob): Promise<Reading | null> => {
    const lines = await readWithNewer(image, mine ?? undefined)
    if (!lines?.length) return null
    // Full-width digits and signs, as Japanese tills print them, in the usual form.
    const plain = lines.map((line) => ({
      text: line.text.normalize('NFKC'),
      words: line.words.map((word) => ({ ...word, text: word.text.normalize('NFKC') })),
    }))
    return { text: plain.map((line) => line.text).join('\n'), lines: plain }
  }
  // An unsure page is read again from adjusted copies, in turn, until one
  // reads clearly more: see DOTTED_PRINT_CONFIDENCE. A copy that cannot be
  // made, or a reading that fails, is skipped: the first reading stands. The
  // readings not used are kept in `spare`.
  const spare: Reading[] = []
  const readAgain = async (input: Blob, first: Reading): Promise<Reading> => {
    const { joinDots, cleanUp } = await import('./ocrPrep')
    const needed = sureLetters(first.lines) * MORE_READ
    furtherReading = true
    try {
      for (const adjust of [joinDots, cleanUp]) {
        try {
          const copy = await adjust(input)
          if (!copy) continue
          const again = await read(copy)
          const sure = sureLetters(again.lines)
          if (sure > 0 && sure >= needed) return again
          spare.push(again)
        } catch {
          // Optional: the next copy, or the first reading, instead.
        }
      }
      return first
    } finally {
      furtherReading = false
    }
  }
  try {
    // The readings used, and the first reading of each page, kept apart: a
    // field the readings used leave empty is filled from the first ones,
    // which is what the scan gave before further readings existed.
    const used: Reading[] = []
    const firsts: Reading[] = []
    let parsed: Omit<ExtractedReceipt, 'rawText'> = {}
    let totalLabelled = false
    for (; pageIndex < pages.length; pageIndex++) {
      // The newer reader needs none of the help Tesseract gets: it reads white
      // on black, dotted and tilted print as they are.
      const newer = await readNewer(pages[pageIndex])
      const { invertDarkBands } = await import('./ocrPrep')
      const input = newer ? pages[pageIndex] : await invertDarkBands(pages[pageIndex])
      const first = newer ?? (await read(input))
      const unsure = !newer && readingConfidence(first.lines) < DOTTED_PRINT_CONFIDENCE
      const chosen = unsure ? await readAgain(input, first) : first
      used.push(chosen)
      firsts.push(first)
      const parse = (rs: Reading[]) => parseReceipt(rs.map((r) => r.text).join('\n'), rs.flatMap((r) => r.lines))
      const { totalIsLabelled, totalIsConfirmed, ...found } = parse(used)
      parsed = found
      let labelled = totalIsLabelled
      let confirmed = totalIsConfirmed
      if (used.some((r, i) => r !== firsts[i])) {
        const { totalIsLabelled: firstLabelled, totalIsConfirmed: firstConfirmed, ...before } = parse(firsts)
        parsed = {
          merchant: found.merchant ?? before.merchant,
          // The two orders of one date go together, from the same reading.
          ...(found.date ? { date: found.date, otherDate: found.otherDate } : { date: before.date, otherDate: before.otherDate }),
          currency: found.currency ?? before.currency,
          ...(found.dollarSign || before.dollarSign ? { dollarSign: true as const } : {}),
          ...(found.isForeign || before.isForeign ? { isForeign: true as const } : {}),
          time: found.time ?? before.time,
          total: found.total ?? before.total,
        }
        if (found.total === undefined) {
          labelled = firstLabelled
          confirmed = firstConfirmed
        }
        spare.push(first)
      }
      if (pages.length === 1 && spare.length) {
        const others = spare.map((r) => parse([r]))
        parsed.merchant ??= others.find((o) => o.merchant)?.merchant
        const dated = parsed.date ? undefined : others.find((o) => o.date)
        if (dated) parsed = { ...parsed, date: dated.date, otherDate: dated.otherDate }
        const better = confirmed ? undefined : betterTotal({ total: parsed.total, totalIsLabelled: labelled }, others)
        if (better) {
          if (parsed.total === undefined) parsed.currency ??= others.find((o) => o.total === better.total)?.currency
          parsed.total = better.total
          labelled = better.totalIsLabelled
        }
      }
      totalLabelled = labelled
      if (labelled) break
    }
    return { ...parsed, ...guessMark(parsed.total, totalLabelled), rawText: used.map((r) => r.text).join('\n') }
  } finally {
    // Only clear the callback this call installed. When two scans overlap,
    // the second has already replaced it, and clearing it here would leave
    // the second scan's progress bar frozen.
    if (progressCallback === mine) progressCallback = null
  }
}

/**
 * A total from the other readings of a page to take instead of one nothing on
 * the page bears out: one that is borne out there, or failing that, one two
 * readings agree on.
 */
export function betterTotal(used: PickedTotal, others: PickedTotal[]): PickedTotal | undefined {
  const confirmed = others.find((o) => o.totalIsConfirmed)
  if (confirmed) return confirmed
  const all = [used, ...others].filter((o) => o.total !== undefined)
  const agreed = all.find((o, i) => all.some((q, j) => j > i && q.total === o.total && (o.totalIsLabelled || q.totalIsLabelled)))
  return agreed ? { total: agreed.total, totalIsLabelled: true } : used.total === undefined ? all[0] : undefined
}

/**
 * How sure the engine was of a page, 0-100: its words' confidences averaged
 * over their letters and digits, so a long word counts for more than a stray
 * mark. A page with nothing read scores 0.
 */
export function readingConfidence(lines: OcrLine[]): number {
  let sum = 0
  let letters = 0
  for (const line of lines) {
    for (const word of line.words) {
      const n = word.text.replace(/[^\p{L}\p{N}]/gu, '').length
      sum += word.confidence * n
      letters += n
    }
  }
  return letters ? sum / letters : 0
}

/** How many letters and digits a page has in words read with confidence SURE_WORD or more. */
export function sureLetters(lines: OcrLine[]): number {
  let letters = 0
  for (const line of lines) {
    for (const word of line.words) {
      if (word.confidence >= SURE_WORD) letters += word.text.replace(/[^\p{L}\p{N}]/gu, '').length
    }
  }
  return letters
}

/** Every recognised line, in reading order, with its words' confidences. */
function linesOf(blocks: Block[] | null | undefined): OcrLine[] {
  const out: OcrLine[] = []
  for (const block of blocks ?? []) {
    for (const paragraph of block.paragraphs) {
      for (const line of paragraph.lines) {
        out.push({
          text: line.text.trim(),
          words: line.words.map((w) => ({ text: w.text, confidence: w.confidence })),
        })
      }
    }
  }
  return out
}

/**
 * Read a receipt from the text a PDF carries, or say it cannot be trusted
 * (null), in which case the rendered page is OCR'd instead.
 *
 * Refused: too little text (a scanned PDF, or one with only a stamped page
 * number), text that is mostly symbols or unmapped characters (fonts with no
 * Unicode map give text that is not what is drawn), and text with no amount
 * in it at all, where OCR of the picture may still find one.
 */
export function receiptFromText(text: string): ExtractedReceipt | null {
  const visible = text.replace(/\s+/g, '')
  const wordy = visible.match(/[\p{L}\p{N}]/gu)?.length ?? 0
  if (wordy < 20) return null
  // Characters a receipt is made of; the rest of a well-mapped invoice is a
  // few bullets, dashes and currency signs.
  const usual = visible.match(/[\p{L}\p{M}\p{N}\p{Sc}.,:;/\\\-–—&'’"“”()#%*@+=!?|_[\]·•]/gu)?.length ?? 0
  if (usual / visible.length < 0.9) return null
  // Control characters, private-use code points and U+FFFD are what a font
  // without a usable map produces.
  const broken = visible.match(/[\u0000-\u001f\u007f-\u009f\ue000-\uf8ff\ufffd]/g)?.length ?? 0
  if (broken > 0) return null
  const { totalIsLabelled, totalIsConfirmed: _confirmed, ...parsed } = parseReceipt(text)
  if (parsed.total === undefined) return null
  return { ...parsed, ...guessMark(parsed.total, totalIsLabelled), rawText: text }
}

// An amount: either digits grouped in threes ("1,234.56", "1.234,56") or a
// plain run of any length ("1234.56"), then a separator and two decimals.
//
// The integer part used to be capped at three digits with nothing anchoring
// its left edge, so an amount of 1,000 or more printed without a thousands
// separator matched from its second digit on: "1234.56" was read as 234.56
// and "Total 1000.00" as 0. The leading group pins the match to the start of
// the number. It is a consumed group, not a lookbehind, because a lookbehind
// is a syntax error on older Safari and would take the whole module with it.
//
// The trailing check also refuses a match that runs on into more digits
// after a separator, which is what a dotted date looks like: "18.07.2026"
// is not 18.07.
const MONEY_SOURCE = String.raw`(?:^|[^\d.,])((?:\d{1,3}(?:[.,]\d{3})+|\d+)[.,]\d{2})(?!\d|[.,]\d)`
const MONEY_RE = new RegExp(MONEY_SOURCE, 'g')

function hasMoney(line: string): boolean {
  return new RegExp(MONEY_SOURCE).test(line)
}

function parseMoney(raw: string): number {
  // Normalize "1.234,56" and "1,234.56" to a plain float
  const cleaned = raw.replace(/[^0-9.,]/g, '')
  const lastSep = Math.max(cleaned.lastIndexOf('.'), cleaned.lastIndexOf(','))
  const intPart = cleaned.slice(0, lastSep).replace(/[.,]/g, '')
  const decPart = cleaned.slice(lastSep + 1)
  return parseFloat(`${intPart || '0'}.${decPart}`)
}

const TOTAL_KEYWORDS = ['grand total', 'amount due', 'amt due', 'balance due', 'total due', 'total']
const SKIP_KEYWORDS = ['subtotal', 'sub-total', 'sub total', 'total savings', 'total discount', 'total tax']

// Lines the total is checked against. OCR often reads "SUBTOTAL" with a 0
// for the O and a 1 for the L.
const SUBTOTAL_LINE = /\bs(?:u?[bp8i]?|u)\s*[-.]?\s*t[o0]ta[l1i|\])]/i
// "Tax", "Taxes", "Tax8.25%" as OCR runs it together, but not "Taxable".
const TAX_LINE = /\btax(?:es)?(?![a-z])/i
// "TOTAL" as OCR misreads it: T0TAL, TOTAI, TOTA1, TOTAS, "Tota]", "ToTA", and
// "otal:" with its first letter cut off.
const TOTAL_MISREAD = /\bt[o0]ta(?:[l1is|]\b|[|\])](?=\W|$)|\b(?=\W+\$?\d))|^\W*otal\b/i
// "Total Qty: 3 12.00", "Total items: 4", the total before tax, and the tax
// inside it: "Total Included GST @6%: 1.55", "GST @6% included in total 1.54".
const COUNT_TOTAL = /\btotal\s+(?:qty|quantity|items?(?:\(s\))?\s*:|no\b|gst\b)|\btotal\b.*\bexc[lt]|\btotal\s+included\s+(?:gst|sst|vat|tax)\b|\b(?:gst|sst|vat|tax)\b.*\bincluded\s+in\s+total\b/i
// Where the total is rounded to the coins there are: "Total after rounding".
const ROUNDED_TOTAL = /\btotal\b.*\b(?:payable|after\s+(?:rounding|adj))/i
const TAX_TOTAL = /\bt[o0]ta\S?\s+tax/i
// The amount sent to the card: "USD$ 26.66", "Payment amount 32.57".
const CARD_LINE = /\b(?:visa|master\s*card|amex|discover|debit|credit|card|payment amount)\b|\*{3,}|\bus[dp]\s?\$/i
// A grocery receipt's "BALANCE 32.57" is its total; a gift card's or a
// loyalty account's balance is not.
const BALANCE_LINE = /\bbalance\s+\$?\s?\d+[.,]\d{2}\W*$/i
const OTHER_BALANCE = /\b(?:points?|card|gift|previous|prior|new|account|remaining|available|rewards?|credit|beginning|ending)\b/i
// Suggested tips, each with what the total would be: "20%: (Tip $2.89 Total $17.34)".
const TIP_OFFER = /\d\s?%.*\b(?:tip|gratuity)\b|\b(?:tip|gratuity)\b.*\d\s?%/i
// A heading over what was saved, with a "Total" of its own under it.
const SAVINGS_HEADING = /^\W*(?:your|total|card|club|member)?\s*savings\W*$/i
const SAVINGS_LINES = 5
// Money handed over or handed back, and a tip written in: never the total
// on their own, so not the fallback either.
const NOT_TOTAL_LINE = /\b(?:cash|change|tender(?:ed)?|tip|gratuity)\b/i

/** The amounts on a line, leaving out percentages ("Tax 8.25%"). */
function amountsOf(line: string): number[] {
  return [...line.replace(/\d+[.,]\d+\s*%/g, ' ').matchAll(MONEY_RE)].map((m) => parseMoney(m[1]))
}

const cents = (n: number) => Math.round(n * 100)

/**
 * The amounts a labelled line may have been printed with, as read first.
 * OCR loses decimal points ("TOTAL 20238" for 202.38) and reads a "$" as a
 * digit ("49.91" for $9.91, "85893" for $58.93). Only the first reading is
 * trusted alone; the others are used when they agree with another line.
 */
function readingsOf(line: string): number[] {
  const out: number[] = []
  const withoutFirstDigit = (c: number) => {
    const digits = String(c)
    if (digits.length >= 4) out.push(Number(digits.slice(1)) / 100)
  }
  for (const a of amountsOf(line)) {
    out.push(a)
    withoutFirstDigit(cents(a))
  }
  if (out.length === 0) {
    // A run of digits at the end of the line, with the point lost.
    const m = line.replace(/\d+[.,]\d+\s*%/g, ' ').match(/(?:^|[^\d.,])\$?(\d{3,7})\s*\S?\s*$/)
    if (m) {
      out.push(Number(m[1]) / 100)
      withoutFirstDigit(Number(m[1]))
    }
  }
  // Zero stays: a tax of 0.00 still checks a total. Totals leave it out.
  return out.filter((n) => n >= 0)
}

export interface PickedTotal {
  total?: number
  totalIsLabelled: boolean
  /** Another line bears it out: subtotal plus tax, or the card payment. */
  totalIsConfirmed?: true
}

/**
 * The total, and whether it came from a line labelled as one (a guess
 * otherwise: see extractReceipt, which reads on to the next page of a scan
 * for a labelled one).
 *
 * In order: a total as read that agrees with subtotal plus tax or with the
 * card payment; a total line read another way (point lost, "$" read as a
 * digit) that agrees; the largest total as read; the card payment; subtotal
 * plus tax; a total line with its point lost; the largest amount on a line
 * that is not cash, change or a tip.
 */
function pickTotal(lines: string[], locale: ReceiptLocale): PickedTotal {
  const folio = settledFolio(lines)
  if (folio !== undefined) return { total: folio, totalIsLabelled: true, totalIsConfirmed: true }
  // Each with the index of its line, to tell a total printed after a tip
  // from the one before it.
  const totals: { value: number; at: number }[] = []
  const totalReadings: { readings: number[]; at: number }[] = []
  const subtotals: number[] = []
  const taxParts: { value: number; line: string }[] = []
  let taxTotal: number | undefined
  const paid: number[] = []
  let fallbackMax = 0
  // "¥88" in yuan as well, and "NT$270" or "HK$36", when the receipt prints no
  // amount with a decimal point.
  const wholeYuan = ['CNY', 'TWD', 'HKD'].includes(locale.currency ?? '') && !lines.some((l) => /\d\.\d{2}(?!\d)/.test(l))
  if (hasNoDecimals(locale.currency) || wholeYuan || (!locale.us && printsWholeThousands(lines))) return pickWholeTotal(lines)
  let savingsUntil = -1
  let rounded: number | undefined
  // On a foreign receipt: what was handed over, the change, the totals marked
  // as left to pay, and every other amount.
  let over: number | undefined
  let back: number | undefined
  let givesChange = false
  let toPay: number | undefined
  const printedAmounts: number[] = []
  lines.forEach((printed, at) => {
    if (TIP_OFFER.test(printed) && /total/i.test(printed)) return
    if (COUNT_TOTAL.test(printed)) return
    if (SAVINGS_HEADING.test(printed)) savingsUntil = at + SAVINGS_LINES
    const foreignTotal = locale.foreign && isTotalLine(printed)
    const line = locale.foreign ? closeNumbers(printed, foreignTotal) : printed
    if (locale.foreign) {
      const read = amountsOf(line)
      const side = foreignTotal ? undefined : cashSide(line)
      if (side === 'back') givesChange = true
      if (side === 'over' && read.length) over ??= read[read.length - 1]
      else if (side === 'back' && read.length) back ??= read[read.length - 1]
      else printedAmounts.push(...read)
      if (foreignTotal && isToPayLine(line)) toPay = read.filter((x) => x > 0).pop() ?? toPay
    }
    if (locale.foreign && !foreignTotal && !SUBTOTAL_LINE.test(line) && !TAX_LINE.test(line) && isNotTotalLine(line)) return
    const lower = line.toLowerCase()
    const amounts = amountsOf(line)
    const lineMax = amounts.length ? Math.max(...amounts) : 0
    if (lineMax > fallbackMax && lineMax < 100000 && !NOT_TOTAL_LINE.test(line)) fallbackMax = lineMax
    // Subtotal and tax lines count by their main reading only. With the
    // other readings on both sides, sums agree with a misread total by
    // accident: 106.95 read without its "first digit" plus 8.82 is 15.77,
    // which is what a total of 115.77 that lost a digit and its point reads as.
    if (SUBTOTAL_LINE.test(line)) {
      const r = readingsOf(line)
      if (r.length) subtotals.push(r[0])
      return
    }
    if (SKIP_KEYWORDS.some((k) => lower.includes(k)) || TAX_TOTAL.test(line)) {
      if (TAX_TOTAL.test(line)) {
        const r = readingsOf(line)
        if (r.length) taxTotal = r[0]
      }
      return
    }
    const isTotal = foreignTotal || TOTAL_KEYWORDS.some((k) => lower.includes(k)) || TOTAL_MISREAD.test(line) || (BALANCE_LINE.test(line) && !OTHER_BALANCE.test(line))
    if (isTotal && at <= savingsUntil && (totals.length || paid.length)) return
    if (!isTotal && TAX_LINE.test(line)) {
      const r = readingsOf(line)
      if (r.length) taxParts.push({ value: r[0], line: line.replace(/\s+/g, ' ').trim().toLowerCase() })
      return
    }
    if (!isTotal && CARD_LINE.test(line)) {
      // The amount charged, read with its point: a card number's last four
      // digits never are.
      const a = amounts.filter((x) => x > 0)
      if (a.length) paid.push(a[a.length - 1])
      return
    }
    if (!isTotal) return
    // A keyword line reading 0.00 ("Balance due 0.00" on a paid receipt) is
    // not the total of anything.
    const asRead = amounts.filter((x) => x > 0)
    if (asRead.length && ROUNDED_TOTAL.test(line)) rounded = Math.max(...asRead)
    if (asRead.length) totals.push({ value: Math.max(...asRead), at })
    const r = readingsOf(line).filter((x) => x > 0)
    if (r.length) totalReadings.push({ readings: r, at })
  })

  const near = (a: number, b: number) => Math.abs(cents(a) - cents(b)) <= 1
  // The tax is a "Total Tax" line when there is one, otherwise all the tax
  // lines added up ("State Tax", "Local Tax"). A tax line printed twice, word
  // for word (in the body and again in the summary), is also checked once:
  // adding both copies would double it. Other lines, even of equal amounts
  // ("State Tax 4.00", "Local Tax 4.00"), are only ever checked together, or
  // subtotal plus one of them could agree with a misread total.
  const tax = taxTotal ?? (taxParts.length ? taxParts.reduce((sum, t) => (cents(sum) + cents(t.value)) / 100, 0) : undefined)
  // A "$" read as an 8 makes a tax of $1.18 one of 81.18.
  const plausible = (t: number, s: number) => {
    const digits = String(cents(t))
    return t > s / 2 && digits.length >= 4 && digits[0] === '8' ? Number(digits.slice(1)) / 100 : t
  }
  const sums = tax === undefined ? [] : subtotals.map((s) => (cents(s) + cents(plausible(tax, s))) / 100)
  const repeated = taxParts.filter((t, i) => taxParts.findIndex((u) => u.line === t.line) !== i).map((t) => t.value)
  // Cash less change is the total, whatever a misread total line says.
  const settled = over !== undefined && back !== undefined && over > back ? (cents(over) - cents(back)) / 100 : undefined
  // Paid with several cards: the shares add up to the total.
  const shares = paid.length > 1 ? [paid.reduce((sum, p) => sum + cents(p), 0) / 100] : []
  const checks = [...(settled === undefined ? [] : [settled]), ...shares, ...sums, ...subtotals.flatMap((s) => repeated.map((t) => (cents(s) + cents(t)) / 100)), ...paid]
  const agrees = (n: number) => checks.some((c) => near(n, c))
  if (!locale.us) rounded ??= roundedToCoins(lines, totals.map((t) => t.value))
  if (rounded !== undefined && totals.some((t) => t.value !== rounded && Math.abs(t.value - rounded!) < 0.06)) {
    return { total: rounded, totalIsLabelled: true, totalIsConfirmed: true }
  }
  // A larger total printed after the one that agrees is the total once a tip
  // or a fee was added ("Total 32.40", "Tip 6.00", "Grand Total 38.40").
  const final = (value: number, at: number): PickedTotal => {
    const later = totals.filter((t) => t.at > at && cents(t.value) > cents(value)).map((t) => t.value)
    return { total: later.length ? Math.max(...later) : value, totalIsLabelled: true, totalIsConfirmed: true }
  }

  for (const t of totals) if (agrees(t.value)) return final(t.value, t.at)
  for (const t of totalReadings) for (const r of t.readings) if (agrees(r)) return final(r, t.at)
  if (settled !== undefined && printedAmounts.some((a) => near(a, settled))) {
    return { total: settled, totalIsLabelled: true, totalIsConfirmed: true }
  }
  if (toPay !== undefined) return { total: toPay, totalIsLabelled: true }
  // Nothing agrees with the total as read, but the card slip gives one amount
  // twice ("Debit card 26.66", "USD$ 26.66"): the total was misread. Not when
  // the total is that amount several times over, give or take the odd cent: a
  // bill split evenly prints each share.
  const isShareOf = (p: number, n: number) => {
    const people = Math.round(n / p)
    return people > 1 && Math.abs(cents(n) - people * cents(p)) <= people
  }
  const twice =
    totals.length === 0
      ? undefined
      : paid.find((p, i) => paid.some((q, j) => j > i && cents(q) === cents(p)) && !totals.some((t) => isShareOf(p, t.value)))
  if (twice !== undefined) return { total: twice, totalIsLabelled: true, totalIsConfirmed: true }
  if (totals.length) return { total: Math.max(...totals.map((t) => t.value)), totalIsLabelled: true }
  if (paid.length) return { total: Math.max(...paid), totalIsLabelled: false }
  if (settled !== undefined) return { total: settled, totalIsLabelled: false }
  // A total line with its point lost, before subtotal plus tax: the total is
  // usually printed bolder than the lines above it, and reads better.
  // Only one of four digits or more ("TOTAL 7825"): three are as often the
  // tail of noise read as digits ("TOTAL ... i900").
  const pointLost = totalReadings.find((t) => cents(t.readings[0]) >= 1000)
  if (pointLost) return { total: pointLost.readings[0], totalIsLabelled: false }
  if (sums.length) {
    // No total line at all. The largest amount is the total when its label
    // was unreadable, and may exceed subtotal plus tax by a fee or a tip;
    // below the sum, it is the subtotal, and far above it, a misreading.
    const sum = sums[0]
    if (fallbackMax >= sum && fallbackMax <= sum * 1.25) return { total: fallbackMax, totalIsLabelled: false }
    return { total: sum, totalIsLabelled: false }
  }
  // Paid in cash with no change: the exact amount.
  if (over !== undefined && !givesChange) return { total: Math.max(over, fallbackMax), totalIsLabelled: false }
  return { total: fallbackMax > 0 ? fallbackMax : undefined, totalIsLabelled: false }
}

// "+ Tip: $7.00", a line with nothing else on it, and the line to add it up on.
const WRITTEN_TIP = /^\W*(?:tip|gratuity)\b[\s:.]*\$?\s?(\d+[.,]\d{2})\W*$/i
const WRITTEN_TOTAL = /^\W*(?:grand\s+)?total\b/i

/**
 * On a signed slip, the amount and the tip written under it, when the total
 * written under both can't be read or was left blank ("Amount $45.00",
 * "+ Tip: $7.00", "= Total: $5ZLO"). Handwriting reads worse than print.
 */
function withWrittenTip(lines: string[], picked: PickedTotal): PickedTotal {
  const { total } = picked
  if (total === undefined) return picked
  for (const [i, line] of lines.entries()) {
    const tip = parseMoney(line.match(WRITTEN_TIP)?.[1] ?? '0')
    if (!(tip > 0 && tip <= total)) continue
    const under = lines.slice(i + 1, i + 3).find((l) => WRITTEN_TOTAL.test(l))
    // The amount stands right above the tip. Otherwise the tip may be in the
    // total already ("Subtotal 38.00", "Tip 7.00", "Total 45.00").
    const above = lines.slice(Math.max(0, i - 2), i).some((l) => !SUBTOTAL_LINE.test(l) && amountsOf(l).some((a) => cents(a) === cents(total)))
    if (!under || !above || amountsOf(under).some((a) => a >= total)) continue
    return { total: (cents(total) + cents(tip)) / 100, totalIsLabelled: true }
  }
  return picked
}

/**
 * What was paid on a hotel bill that was settled in full: it ends on a balance
 * of 0.00 and has no total line, and its payments, in parentheses, add up to
 * the bill. A long stay is charged more than once.
 */
function settledFolio(lines: string[]): number | undefined {
  if (!lines.some((l) => /\bbalance\b\W*0[.,]00\W*$/i.test(l)) || lines.some((l) => /\btotal\b/i.test(l))) return undefined
  let sum = 0
  for (const line of lines) {
    const m = line.match(/\(\s*(\$?)\s*(\d[\d,]*\.\d{2})\s*\)\s*$/)
    if (!m) continue
    // On a page where amounts have a "$", an 8 in its place is one.
    const misread = !m[1] && m[2].length > 4 && m[2][0] === '8' && lines.filter((l) => /\$\d/.test(l)).length >= 3
    sum += cents(parseMoney(misread ? m[2].slice(1) : m[2]))
  }
  return sum > 0 ? sum / 100 : undefined
}

/**
 * What was paid where there are no one-cent coins: the amount in steps of 5
 * cents, at most 2 cents from a total that isn't, on or just under the line
 * that says it was rounded ("Total 28.02", "Rounding -0.02", "Total 28.00").
 */
function roundedToCoins(lines: string[], totals: number[]): number | undefined {
  const exact = totals.map(cents).filter((t) => t % 5 !== 0)
  for (const [i, line] of lines.entries()) {
    if (!/\bround(?:ing|ed)\b/i.test(line)) continue
    const paid = lines.slice(i, i + 4).flatMap(amountsOf).map(cents)
    const found = paid.find((p) => p % 5 === 0 && exact.some((t) => Math.abs(t - p) <= 2))
    if (found !== undefined) return found / 100
  }
  return undefined
}

/** Whether an amount is Japan's tax of 8 or 10% on another, or a mix of the two. */
const isTaxOn = (tax: number, n: number) => tax > n * 0.07 && tax < n * 0.105
const timesIn = (amounts: number[], n: number) => amounts.filter((x) => x === n).length

/**
 * The total among unlabelled amounts that end in a payment in cash, going by
 * the sum alone: total, cash, change ("¥2,320", "¥10,500", "¥8,180"). The
 * Japanese words beside them are not read. Subtotal, total and tax add up the
 * same way, so an amount that is 8 or 10% of the other is tax, not change.
 */
function beforeCash(amounts: number[]): number | undefined {
  const cash = Math.max(0, ...amounts)
  const at = amounts.indexOf(cash)
  let total: number | undefined
  for (const a of amounts.slice(0, Math.max(at, 0))) {
    const change = cash - a
    // Cash is printed once, or less often than the total. An amount printed
    // more often is itself the total, of the parts taxed at each rate.
    if (timesIn(amounts, cash) > 1 && timesIn(amounts, cash) >= timesIn(amounts, a)) continue
    if (change <= 0 || a <= 0 || isTaxOn(change, a) || isTaxOn(a, change)) continue
    if (amounts.indexOf(change, at + 1) > 0 && a > (total ?? 0)) total = a
  }
  return total
}

/**
 * The total when the largest amount is what is left on a prepaid card: printed
 * once, and more than all the amounts before it add up to. The total is then
 * the largest one printed twice.
 */
function beforeBalance(amounts: number[]): number | undefined {
  const most = Math.max(0, ...amounts)
  if (timesIn(amounts, most) !== 1) return undefined
  const before = amounts.slice(0, amounts.indexOf(most))
  if (before.reduce((sum, a) => sum + a, 0) >= most) return undefined
  const twice = Math.max(0, ...before.filter((a, i) => before.indexOf(a) !== i))
  return twice > 0 ? twice : undefined
}

/**
 * The total of a receipt in a currency with no decimals, such as the yen. The
 * rules above restore decimal points OCR lost, which here would turn ¥1980
 * into 19.80.
 */
function pickWholeTotal(lines: string[]): { total?: number; totalIsLabelled: boolean } {
  const largest = (from: string[]) => Math.max(0, ...from.flatMap(wholeAmounts))
  const labelled = largest(lines.filter((l) => isTotalLine(l) && !COUNT_TOTAL.test(l)).map(afterTotalWord))
  if (labelled > 0) return { total: labelled, totalIsLabelled: true }
  // Only amounts with the currency beside them: without decimals, a phone
  // number or a year looks like any other amount.
  const printed = lines
    .filter((l) => !isNotTotalLine(l))
    // OCR puts a gap after the comma: "¥2, 285".
    .map((l) => withoutCardMask(l).replace(/(\d[.,])\s(?=\d{3}(?!\d))/g, '$1'))
    .flatMap((l) => l.match(/[¥￥₩₫]\s?\d[\d.,]*|\bRp\.?\s?\d[\d.,]*|\d[\d., ]*\s?(?:Ft|円|원)/gi) ?? [])
  const amounts = printed.flatMap(wholeAmounts)
  const guess = beforeCash(amounts) ?? beforeBalance(amounts)
  if (guess !== undefined) return { total: guess, totalIsLabelled: false }
  const marked = largest(printed)
  if (marked > 0) return { total: marked, totalIsLabelled: false }
  const grouped = largest(lines.filter((l) => !isNotTotalLine(l)).flatMap((l) => l.match(/\d{1,3}(?:[.,]\d{3})+(?!\d|[.,]\d)/g) ?? []))
  return { total: grouped > 0 ? grouped : undefined, totalIsLabelled: false }
}

// Every numeric pattern below is fenced on both sides: it may not start
// right after a digit or a separator, and may not run on into another one.
// Without that, a dotted phone number such as "01.23.45.67.89" was read as a
// date from its first three groups, and a reference like "04-12-0033" as
// 12 April 2033. The left fence is a consumed group rather than a lookbehind,
// which older Safari cannot parse (see MONEY_SOURCE above).
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const DATE_PATTERNS: { re: RegExp; parse: (m: RegExpMatchArray, dayFirst?: boolean) => Date | null }[] = [
  {
    // 2026-07-18 or 2026/07/18
    re: /(?:^|[^\d./-])(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?![\d]|[-/.]\d)/g,
    parse: (m) => buildDate(+m[1], +m[2], +m[3]),
  },
  {
    // 07/18/2026, 18/07/2026, 07-18-26
    // Also with the time run on behind it: 07/18/2026-13:19.
    re: /(?:^|[^\d./-])(\d{1,2})[-/.](\d{1,2})[-/.](\d{2}|\d{4})(?![\d]|[-/.]\d(?!\d?:\d\d))/g,
    parse: (m, dayFirst) => {
      let year = +m[3]
      if (year < 100) year += 2000
      const a = +m[1]
      const b = +m[2]
      if (dayFirst && b <= 12) return buildDate(year, b, a)
      // Prefer US month-first; fall back to day-first when impossible
      if (a <= 12) return buildDate(year, a, b)
      if (b <= 12) return buildDate(year, b, a)
      return null
    },
  },
  {
    // Jul 18, 2026 / 18 July 2026 / Mar 2nd, 2026
    // A whole month word, not three letters inside another word: "Walmart
    // 2041" and "Supermarket 2026" used to read as March of those years.
    re: /(?:^|[^a-z0-9])(?:(\d{1,2})\s+)?(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?![a-z])\.?,?\s+(?:(\d{1,2})(?:st|nd|rd|th)?)?[.,]?\s*(\d{4})(?!\d)/gi,
    parse: (m) => {
      const month = MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1
      // The day after the month when there is one: the number before it is then
      // something else's, like the cents in "$25.00 December 31, 2026".
      const day = +(m[3] ?? m[1] ?? 1)
      return buildDate(+m[4], month, day)
    },
  },
  {
    // 03 Mar 26 05:16, 03 Mar 26 at the end of a line. Without a time behind
    // it, "3 Mar 26" elsewhere may be a quantity.
    re: /(?:^|[^a-z0-9])(\d{1,2})[\s-](jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[\s-](\d{2})(?=\s*$|\s+\d{1,2}:\d{2})/gi,
    parse: (m) => buildDate(2000 + +m[3], MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1, +m[1]),
  },
  {
    // Mar 18, 26 05:16 and MAR 18/26 5:16 PM: a year of two digits only with a
    // time behind it, for the same reason.
    re: /(?:^|[^a-z0-9])(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)\.?\s?(\d{1,2})[,./]\s?(\d{2})(?=\s+\d{1,2}:\d{2})/gi,
    parse: (m) => buildDate(2000 + +m[3], MONTHS.indexOf(m[1].slice(0, 3).toLowerCase()) + 1, +m[2]),
  },
  {
    // Mar18'26, 18 Mar'26: a till's short form. The apostrophe also reads as a
    // degree sign.
    re: /(?:^|[^a-z0-9])(?:(\d{1,2})[\s-]?)?(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)\.?\s?(\d{1,2})?\s?['’‘`´°]\s?(\d{2})(?!\d)/gi,
    parse: (m) => {
      const month = MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1
      const day = m[3] ?? m[1]
      return day ? buildDate(2000 + +m[4], month, +day) : null
    },
  },
]

function buildDate(year: number, month: number, day: number): Date | null {
  if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null
  const d = new Date(year, month - 1, day)
  // new Date() rolls an impossible day into the next month (31 April is
  // 1 May) instead of failing, so check that what came back is what was
  // asked for.
  if (isNaN(d.getTime()) || d.getMonth() !== month - 1 || d.getDate() !== day) return null
  // A receipt is not dated in the future. A day of slack covers time zones.
  if (d.getTime() > Date.now() + 24 * 60 * 60 * 1000) return null
  return d
}

function toIsoDate(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

/**
 * Pick the merchant, date and total out of a receipt's text. `ocrLines`, when
 * OCR produced the text, carries each word's confidence, which tells a name
 * apart from the noise a photo's background turns into.
 */
export function parseReceiptText(text: string, ocrLines?: OcrLine[]): Omit<ExtractedReceipt, 'rawText'> {
  const { totalIsLabelled: _labelled, totalIsConfirmed: _confirmed, ...parsed } = parseReceipt(text, ocrLines)
  return parsed
}

type Parsed = Omit<ExtractedReceipt, 'rawText'> & Omit<PickedTotal, 'total'>

/**
 * parseReceiptText, also saying whether the total came from a line labelled
 * as one ("Total", "Amount due") or is only the largest amount seen. The
 * second is a guess, and on page 1 of a scan a fare or a subtotal can be
 * larger than anything else there while the real total is on page 2.
 */
function parseReceipt(
  text: string,
  ocrLines?: OcrLine[],
): Parsed {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  // --- Total ---
  const locale = readLocale(lines)
  const { total, totalIsLabelled, totalIsConfirmed } = withWrittenTip(lines, pickTotal(lines, locale))

  // --- Date: the earliest one on the receipt ---
  // A hotel folio or rental invoice prints the day it was printed at the top
  // and the stay or rental below; the earliest date is the day the expense
  // began, and on a receipt with one date it is that date. A date more than
  // DATE_WINDOW_DAYS before the latest is more likely a misread year (2020
  // for 2026) than a real one, so it is left out.
  const dated = lines.map(plainDates)
  const { date, otherDate } = pickDateMended(dated, locale)

  const merchant = pickMerchant(lines, ocrLines)
  const time = pickTime(dated)

  return {
    merchant,
    date,
    ...(otherDate ? { otherDate } : {}),
    time,
    total,
    // Not without an amount. The scraps read off a sideways photo can hold a
    // "¥", and the amount typed in by hand was then saved as yen.
    ...(locale.currency && total !== undefined ? { currency: locale.currency } : {}),
    ...(locale.dollarSign && total !== undefined ? { dollarSign: true as const } : {}),
    ...(locale.foreign || locale.dayFirst ? { isForeign: true as const } : {}),
    totalIsLabelled,
    ...(totalIsConfirmed ? { totalIsConfirmed } : {}),
  }
}

/** Every date on the receipt, reading 03/11 as the 3rd of November when `dayFirst`. */
function datesIn(lines: string[], dayFirst: boolean): Date[] {
  const dates: Date[] = []
  for (const raw of lines) {
    // OCR often drops the space after a month name: "Mar14,2026".
    // Dates with the month by name first, and out of the line before the rest:
    // "2. November 2026" would otherwise also read as "November 2026", the 1st.
    const line = fold(raw.replace(MONTH_GLUED, '$& ')).replace(NAMED_DATE, (...m) => {
      const { year, month, day } = namedDateParts(m)
      const d = buildDate(year, month, day)
      if (d) dates.push(d)
      return d ? ' ' : m[0]
    })
    for (const { re, parse } of DATE_PATTERNS) {
      for (const m of line.matchAll(re)) {
        const d = parse(m, dayFirst)
        if (d) dates.push(d)
      }
    }
  }
  return dates
}

function earliestOf(dates: Date[]): string | undefined {
  if (!dates.length) return undefined
  const latest = Math.max(...dates.map((d) => d.getTime()))
  const inWindow = dates.filter((d) => latest - d.getTime() <= DATE_WINDOW_DAYS * 86_400_000)
  return toIsoDate(inWindow.reduce((a, b) => (b < a ? b : a)))
}

/**
 * The receipt's date, and the same with day and month the other way round
 * when nothing on it settles which comes first.
 */
function pickDate(lines: string[], locale: ReceiptLocale): { date?: string; otherDate?: string } {
  if (locale.us) return { date: earliestOf(datesIn(lines, false)) }
  // Another date on the receipt that only works one way round settles it:
  // with 28/10/2026 on it, 03/11/2026 is the 3rd of November.
  const orders = new Set<boolean>()
  for (const line of lines) {
    for (const m of line.matchAll(DATE_PATTERNS[1].re)) {
      const [a, b] = [+m[1], +m[2]]
      if ((a > 12) !== (b > 12) && a <= 31 && b <= 31) orders.add(a > 12)
    }
  }
  const settled = orders.size === 1 ? orders.has(true) : undefined
  const dayFirst = settled ?? locale.dayFirst
  const date = earliestOf(datesIn(lines, dayFirst))
  if (settled !== undefined) return { date }
  const other = earliestOf(datesIn(lines, !dayFirst))
  // A date still to come is not read (see buildDate), so on a foreign receipt
  // the order that gives a date is the one it was written in.
  if (!date) return locale.foreign ? { date: other } : {}
  return { date, otherDate: other !== date ? other : undefined }
}

// A year whose last digit read as a letter: "10/16/202E".
const YEAR_MISREAD = /(^|[^\d./-])(\d{1,2}[-/.]\d{1,2}[-/.]20\d)[A-Z](?![A-Za-z\d])/g

/**
 * pickDate, and when that finds nothing, a date with the last digit of its
 * year misread: the latest year that is not in the future, this one or the
 * one before.
 */
function pickDateMended(lines: string[], locale: ReceiptLocale): { date?: string; otherDate?: string } {
  const found = pickDate(lines, locale)
  if (found.date || !lines.some((l) => l.search(YEAR_MISREAD) >= 0)) return found
  const thisYear = new Date().getFullYear()
  for (const year of [thisYear, thisYear - 1]) {
    const mended = pickDate(
      lines.map((l) => l.replace(YEAR_MISREAD, (whole, before: string, start: string) => (String(year).startsWith(start.slice(-3)) ? `${before}${start}${year % 10}` : whole))),
      locale,
    )
    if (mended.date) return mended
  }
  return found
}

// Opening hours: "(10:00-19:00)", both on the hour or the half.
const OPENING_HOURS = /\d{1,2}:[03]0\s?[-–~〜～]\s?\d{1,2}:[03]0(?!\d)/g

// A time of day: "14:22", "2:22 PM", "02:22:10pm", "7:05 p.m.". Fenced like
// the dates above, so the "12:30" inside "Ref 0412:3051" or a dotted phone
// number is not read as one. A colon is required: "12.30" is an amount.
const TIME_RE = /(?:^|[^\d:.])(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*([ap])\.?\s?m\.?)?(?![\d:]|[a-z])/gi

/**
 * The time the receipt was printed, as 24-hour "HH:MM". A time on the same
 * line as a date is preferred, since that is where a till prints the sale's
 * own time; otherwise the first time on the receipt. A line with a time
 * range ("Check-in 3:00 PM") is no worse than any other: it is still a time
 * of that day.
 */
function pickTime(lines: string[]): string | undefined {
  let first: string | undefined
  for (const raw of lines) {
    const line = raw.replace(MONTH_GLUED, '$& ').replace(OPENING_HOURS, ' ')
    let found: string | undefined
    for (const m of line.matchAll(TIME_RE)) {
      let hour = +m[1]
      const minute = +m[2]
      const half = m[4]?.toLowerCase()
      if (minute > 59) continue
      if (half) {
        if (hour < 1 || hour > 12) continue
        if (half === 'p' && hour !== 12) hour += 12
        if (half === 'a' && hour === 12) hour = 0
      } else if (hour > 23) {
        continue
      }
      found = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
      break
    }
    if (!found) continue
    const hasDate = DATE_PATTERNS.some(({ re, parse }) => [...line.matchAll(re)].some((d) => parse(d) !== null))
    if (hasDate) return found
    first ??= found
  }
  return first
}

const DATE_WINDOW_DAYS = 92
// A month name run straight into the day after it.
const MONTH_GLUED = /\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?(?=\d)/gi

// Phrases that name the merchant outright. Searched for on every line, ahead
// of the header lines: "Here's your receipt for Taco Palace (12 Elm St)",
// "From: Coastal Air Receipts <...>", "Thank you for choosing Coastal Air."
const NAMED_FORMS = [
  // A delivery app's order screen gives the store's address first, and its
  // name under this line.
  /\byour\s+order\s+is\s+complete\b[^\p{L}]*(?:enjoy)?\W*(.*)$/iu,
  // "Order for Jane Doe" names the customer, so an order or purchase counts
  // only when it is "from" someone.
  /\b(?:receipt\s+(?:for|from)(?!\s+(?:returns?|refunds?|exchanges?|warranty|proof|any|all|future)\b)|(?:order|purchase)\s+from)\s+(?!(?:your|our|the|this|a|confirmation|order|purchase|booking|reservation)\b)(.+)/i,
  /^from:\s*(.+)/i,
  /\bthank(?:s|\s+you)\s+for\s+(?:choosing|shopping\s+(?:at|with)|dining\s+(?:at|with)|visiting|flying(?:\s+with)?|staying\s+(?:at|with)|renting(?:\s+(?:from|with))?)\b\s*(?!(?:us|with\s+us|today)\b)(.*)$/i,
  /^\W*welcome\s+to\s+(.+)/i,
]
// Words a sender's display name ends in that are not part of the name.
const SENDER_SUFFIX = /\s+(?:receipts?|notifications?|no-?reply|orders?|team|support|info|e?mail)$/i

// Words that make a line about the document or the till, not the shop.
const GENERIC_WORDS = new Set(
  ('receipt receipts customer merchant copy order orders summary invoice tax sales sale transaction record ' +
    'duplicate reprint welcome thank thanks you your our us we itinerary confirmation confirmed pickup ' +
    'delivery take out dine in to go drive up the and for of with eticket e-ticket statement check table ' +
    'server guest cashier register terminal store ticket details date time paid payment approved sequence ' +
    'contactless chip swipe tap mastercard visa amex discover debit credit card mode issuer entry method ' +
    'voucher name address number arrival departure visit seat selections complete void purchase pay please ' +
    'reward points balance dinein cashiers grocery produce unl reg unleaded unl-reg ' +
    'facture recu reçu rechnung quittung kassenbon beleg factura simplificada recibo scontrino ricevuta ' +
    'fattura fatura kassabon').split(' '),
)
// A line opening with one of these is a till or ticket field ("Check #25 Pat").
// "領収書", "レシート", "売上票": what the paper is, as a heading over or under
// the name, also as misread ("领收疑").
const DOCUMENT_HEADING = /^(?:\p{Script=Han}{1,3}[証證证書书疑票善]|お客[様樣]控え?|レシート|ご利用明細書?.*)$/u
const EAST_ASIAN = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u
const FIELD_START =
  /^(?:check|table|order|guest|server|ticket|receipt|invoice|trans(?:action)?|tran|store|terminal|register|cashier|employee|ref(?:erence)?|auth(?:orization)?|card|acct|account|seq(?:uence)?|pump|gallons|mid|tid|aid|guests|seat|member|chk|customer|rental agreement|name and address|guest room|arrival|your guest)\b/i
// Words a field label is made of, dropped from in front of a colon:
// "ACME CAR RENTAL CORPORATION Rental Agreement No: 1234567".
const LABEL_WORDS = new Set(
  ('account acct no no. number agreement rental date order invoice receipt room phone tel fax server table ' +
    'check terminal store ref reference transaction customer confirmation id guest cashier register employee ' +
    'ordered time web document email to from station pump member loyalty rewards program reg trans').split(' '),
)
const STREET =
  /\b(?:st|street|ave|avenue|blvd|boulevard|rd|road|dr|drive|ct|court|hwy|highway|ln|lane|way|pkwy|parkway|ste|suite|pl|place|plaza|sq|square|cir|circle|trl|trail|terrace)\b/i
// "ST 12345", also as OCR misreads it ("ST B2345"): five characters that are
// digits or letters OCR swaps for them, at least three of them digits.
const STATE_ZIP = /\b[A-Z]{2}\s+(?=(?:[OBSIlZ]*\d){3})[\dOBSIlZ]{5}(?:-\d{4})?\b/
// A city line by its shape alone, for when OCR has mangled the state and
// ZIP past STATE_ZIP ("Granites Walla, &T 24425"): it ends in a comma, a
// short code and a token of mostly digits.
// A state and ZIP whatever case OCR gave them ("Portland oR 97230"), for a
// line that could be taken for a name. A real state only, so that "Pier 39 in
// 12345" is the most that is lost.
const ANY_CASE_STATE_ZIP =
  /[\s,.](?:AL|AK|AZ|AR|CA|CO|CT|DE|DC|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)[,.]?\s+\d{5}\b/i
// The end of an address that ran on to a second line: "85004, USA".
const ADDRESS_END = /^\W*(?:\d{5}(?:-\d{4})?\W*(?:usa|united states)?|usa|united states(?: of america)?)\W*$/i
// Slogans, surveys and offers printed above or around the name.
const SLOGAN =
  /\b(?:how (?:was|did|are)|see back|chance to|for your chance|to win|tell us|we want to|hear (?:from )?you|feedback|survey|save money|live better|your next|off your|all day|open 24|now hiring|follow us|it pays to|save this|keep this|please|come again|see you|points|rewards)\b/i
const CITY_TAIL = /,\s*\S{1,3}\s+(?=[^\s.,]*\d[^\s.,]*\d[^\s.,]*\d)[^\s.,]{4,7}\s*$/
// "Millbrook | #4410": the town and store number a chain prints under its
// name, not the name.
const STORE_LINE = /\|\s*\S*\d/
const PHONE = /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}\b/
const WEB = /www\.|https?:|\.(?:com|net|org)\b|@/i
const PO_BOX = /\bp\.?\s*o\.?\s*box\b/i
const TIME = /\b\d{1,2}:?\d{2}(?::\d{2})?\s*(?:am|pm)\b|\b\d{1,2}:\d{2}(?::\d{2})?\b/gi
const WEEKDAY = /\b(?:mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)(?:day|nesday|sday|urday)?\b\.?/gi

// The header is read until the first line with a price on it: past that are
// the items, and an item ("Orange Juice") is not the shop.
const HEADER_LINES = 10
// Word confidence below which a word at the edge of a line is taken for
// background noise ("ae Millbrook Corner Diner j").
const EDGE_NOISE = 40
// Mean confidence a header line needs, once its noisy edges are gone.
const NAME_CONFIDENCE = 65
// A single word of letters only is held to less: noise comes out as several
// short fragments ("Vrn Ka Tt OQX"), while a printed logo name in an
// unusual typeface is often one word read right but with little confidence.
const ONE_WORD_CONFIDENCE = 40
const SURE_NAME = 85

function pickMerchant(lines: string[], ocrLines?: OcrLine[]): string | undefined {
  // Without word confidences (a PDF's text, or an engine that gave none),
  // every word counts as certain.
  const all = ocrLines?.length ? ocrLines : lines.map((l) => ({ text: l, words: l.split(/\s+/).map((w) => ({ text: w, confidence: 100 })) }))
  for (const [i, line] of all.entries()) {
    for (const form of NAMED_FORMS) {
      const m = withoutEdgeNoise(line.words).map((w) => w.text).join(' ').match(form)
      if (!m) continue
      // "Thank you for visiting" with the name on the next line.
      const rest = (m[1].trim() || withoutEdgeNoise(all[i + 1]?.words ?? []).map((w) => w.text).join(' ')).replace(/^with\s+/i, '')
      const chain = brandIn(rest, true)
      if (chain) return chain
      let name = rest.split(/\s*[(<[@,!|]|\.(?:\s|$)|\s+-\s+/)[0].replace(/["“”]/g, '').trim()
      name = name.replace(SENDER_SUFFIX, '')
      if (isNameLike(name) && !SLOGAN.test(name)) return tidyMerchant(name)
    }
  }

  // Towns from "City, ST 12345" lines: a header line naming only the town
  // ("Millbrook" over "Millbrook, ST 12345") is the store's location, not its name.
  const places = new Set<string>()
  for (const line of lines) {
    const zip = line.match(STATE_ZIP) ?? line.match(CITY_TAIL) ?? line.match(ANY_CASE_STATE_ZIP)
    if (!zip || zip.index === undefined) continue
    for (const w of line.slice(0, zip.index).toLowerCase().split(/[^\p{L}]+/u)) if (w) places.add(w)
  }

  // The header ends at the first price.
  const priced = all.slice(0, HEADER_LINES).findIndex((l) => hasMoney(l.text))
  const header = all.slice(0, priced < 0 ? HEADER_LINES : priced)
  let printed: string | undefined
  let sure = false
  for (const line of header) {
    const name = headerName(line, places)
    const chain = brandIn(line.text, true)
    // As printed when it reads right, with whatever else is in the name.
    if (chain) {
      if (sure) break
      return name?.toLowerCase().startsWith(chain.toLowerCase()) ? name : chain
    }
    if (name && !printed) {
      printed = name
      // A name read well stands over a chain under it: a station of its own
      // name that sells Chevron.
      const words = withoutEdgeNoise(line.words)
      sure = name.length >= 5 && words.every((w) => w.confidence >= SURE_NAME)
    }
  }
  if (printed && sure) return printed
  // A chain names itself again further down: "Rate your Taco Bell visit".
  for (const line of all) {
    const chain = brandIn(line.text, false)
    if (chain) return chain
  }
  if (printed) return printed

  // No name in the header: an online order or an app screenshot often gives
  // it in the footer, on the line above the street address.
  for (let i = 1; i < all.length; i++) {
    if (!/^\d+\s/.test(all[i].text) || !STREET.test(all[i].text)) continue
    const name = headerName(all[i - 1], places)
    if (name) return name
  }
  return undefined
}

/** A line's words without the background read as text at either end of it. */
function withoutEdgeNoise(line: OcrLine['words']): OcrLine['words'] {
  const noise = (w: { text: string; confidence: number }) =>
    w.confidence < EDGE_NOISE ||
    (w.text.length <= 2 && w.confidence < 60) ||
    !/[\p{L}\p{N}&]/u.test(w.text)
  let words = line.filter((w) => w.text.trim())
  while (words.length && noise(words[0])) words = words.slice(1)
  while (words.length && noise(words[words.length - 1])) words = words.slice(0, -1)
  return words
}

function headerName(line: OcrLine, places: Set<string>): string | undefined {
  let words = withoutEdgeNoise(line.words)
  if (!words.length) return undefined
  const confidence = words.reduce((sum, w) => sum + w.confidence, 0) / words.length
  const oneWord = words.length === 1 && /^\p{L}{4,}$/u.test(words[0].text)
  if (confidence < (oneWord ? ONE_WORD_CONFIDENCE : NAME_CONFIDENCE)) return undefined
  // "ur", "wis", "Shes": a scrap of the background. A name this short is
  // printed large, and reads well when it reads at all.
  const letters = words.map((w) => w.text).join('').replace(/[^\p{L}\p{N}]/gu, '')
  if (DOCUMENT_HEADING.test(letters) || /\d\s?年\s?\d{1,2}\s?月/.test(line.text)) return undefined
  // Two characters are a full name in Japanese and Chinese.
  const short = EAST_ASIAN.test(letters) ? 1 : 4
  if (letters.length <= short && (confidence < SURE_NAME || !/^\P{Ll}/u.test(letters))) return undefined

  // A lone digit in front of a longer name is a logo or a fold read as text:
  // "4 Lakeside Inn & Suites".
  if (words.length >= 3 && /^\d$/.test(words[0].text) && /^\p{Lu}/u.test(words[1].text)) words = words.slice(1)
  let s = words.map((w) => w.text).join(' ')
  // The same name printed twice on one line: "Taco Palace Co. Taco Palace Co."
  const half = s.length / 2
  if (Number.isInteger(half - 0.5) && s.slice(0, half - 0.5) === s.slice(half + 0.5)) s = s.slice(0, half - 0.5)
  // Looked for in the line as read as well as once trimmed: trimming can
  // take "| #4410" or ", ST 12345" off the end, or the house number off the
  // front of "12 Oak St", as noise.
  for (const text of [s, line.text]) {
    if (WEB.test(text) || PHONE.test(text) || STATE_ZIP.test(text) || CITY_TAIL.test(text) || PO_BOX.test(text) || STORE_LINE.test(text) || ANY_CASE_STATE_ZIP.test(text) || ADDRESS_END.test(text) || SLOGAN.test(text)) {
      return undefined
    }
    // "100 Main Avenue, Ste A", "25 Elm Court"
    if (/^\W*\d/.test(text) && STREET.test(text)) return undefined
  }
  for (const { re } of DATE_PATTERNS) s = s.replace(re, ' ')
  s = s.replace(TIME, ' ').replace(WEEKDAY, ' ')
  const colon = s.indexOf(':')
  if (colon >= 0) {
    const before = s.slice(0, colon).trim().split(/\s+/)
    while (before.length && LABEL_WORDS.has(before[before.length - 1].toLowerCase().replace(/[^a-z.]/g, ''))) {
      before.pop()
    }
    s = before.join(' ')
  }
  // A pharmacy, 薬局, as misread; 千葉局 is a post office.
  s = s.replace(/([^千])葉局/g, '$1薬局')
  s = s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}.)'’]+$/gu, '').replace(/\s+/g, ' ').trim()
  if (FIELD_START.test(s) || !isNameLike(s)) return undefined
  // A store number beside the town ("Millbrook 8521") does not make it a name.
  const named = s
    .toLowerCase()
    .split(' ')
    .filter((w) => !/[\d#$§]/.test(w))
    .map((w) => w.replace(/[^\p{L}]/gu, ''))
    .filter((w) => w && !GENERIC_WORDS.has(w))
  if (named.every((w) => places.has(w))) return undefined
  return tidyMerchant(s)
}

/** Short enough, with letters, and not only words about the document. */
function isNameLike(s: string): boolean {
  if (s.length > 40 || s.replace(/[^\p{L}\p{M}]/gu, '').length < 2) return false
  return s
    .toLowerCase()
    .split(/\s+/)
    .some((w) => /\p{L}/u.test(w) && !/\d/.test(w) && !GENERIC_WORDS.has(w.replace(/[^\p{L}-]/gu, '')))
}

/** The merchant in a name someone gives themselves, such as an email's sender: "Coastal Air Receipts". */
export function merchantFromName(name: string): string | undefined {
  const chain = brandIn(name, true)
  if (chain) return chain
  let s = name.split(/\s+via\s+|\s*[(<[@|#]|\s+-\s+/i)[0].replace(/["“”]/g, '').trim()
  for (let last = ''; last !== s; ) {
    last = s
    s = s.replace(SENDER_SUFFIX, '')
  }
  return isNameLike(s) ? tidyMerchant(s) : undefined
}

function tidyMerchant(line: string): string {
  // Keep letters in any script and the curly apostrophe: "Café" used to come
  // out as "Caf".
  // \p{M}: the combining marks many scripts write vowels with. Without them
  // "किराना" came out as "करन".
  const cleaned = line.replace(/[^\p{L}\p{M}\p{N}\s&'’.-]/gu, '').replace(/\s+/g, ' ').trim()
  // Title-case ALL CAPS names
  if (cleaned === cleaned.toUpperCase()) {
    return cleaned
      .toLowerCase()
      .split(' ')
      // Initials and short brands stay as printed: "H&M" and "BP", not "H&m".
      .map((w, i) => {
        const original = cleaned.split(' ')[i] ?? w
        if (original.length <= 2 || original.includes('&')) return original
        return w ? w[0].toUpperCase() + w.slice(1) : w
      })
      .join(' ')
  }
  return cleaned
}
