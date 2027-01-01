/**
 * What a receipt's words and symbols say about where it is from: its currency,
 * whether it writes the day or the month first, and which of its lines is the
 * total. Read from the text alone; the English model reads the letters of
 * other Latin-script languages well enough, apart from some accents.
 *
 * A receipt that shows it is from the US (a state and ZIP, a sales tax line)
 * is `us`, and none of the foreign rules touch it.
 */
export interface ReceiptLocale {
  us: boolean
  /** Its words or currency say it is not a US receipt. */
  foreign: boolean
  /** Three-letter code, when the receipt settles it. A bare "$" does not. */
  currency?: string
  /** Its amounts have a bare "$", and nothing says whose dollars or pesos. */
  dollarSign?: true
  /** Its dates are day first, going by its currency, words or dots. */
  dayFirst: boolean
}

/** Lower case, with accents taken off: OCR keeps some and drops others. */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/ß/g, 'ss')
}

const US_STATES =
  'AL|AK|AZ|AR|CA|CO|CT|DE|DC|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY'
// "Austin, TX 78701". The comma or a word before the state keeps a German
// "DE 80331" at the start of a line out.
const US_ADDRESS = new RegExp(String.raw`[A-Za-z.][,.]?\s+(?:${US_STATES})[,.]?\s+\d{5}(?:-\d{4})?(?!\d)`)
const US_TAX = /\b(?:sales|state|county|city|local)\s+tax\b/i

// Words found on receipts of these countries and not on a US one. Thanks
// ("gracias", "grazie", "merci") and dish names are left out: US restaurants
// print those too.
const FOREIGN_WORDS =
  /\b(?:tva|ttc|facture|recu|especes|carte bancaire|sous-total|a payer|montant|iva|nif|cif|rfc|fecha|importe|efectivo|propina|factura|mwst|ust|datum|summe|gesamt\w*|betrag|zwischensumme|rechnung\w*|quittung|bargeld|ruckgeld|trinkgeld|zu zahlen|totale|imponibile|contant[ei]|scontrino|ricevuta|documento commerciale|importo|contribuinte|fatura|numerario|troco|multibanco|btw|totaal|subtotaal|wisselgeld|vat|gst|hst|tps|tvq|qst|abn|moms|cvr)\b/
// The same, where the country (and so the order of its dates) is Canada's:
// both orders are in use there.
const CANADA = /\b(?:hst|qst|tps|tvq)\b/

const CODES =
  'EUR|GBP|CHF|JPY|CNY|KRW|CAD|AUD|NZD|MXN|BRL|INR|SGD|HKD|TWD|THB|MYR|IDR|PHP|VND|AED|SAR|ILS|TRY|ZAR|EGP|MAD|SEK|NOK|DKK|ISK|PLN|CZK|HUF|RON|BGN|COP|CLP|PEN|ARS|CRC|USD'
// A code counts beside a number only: "EUR 12,50", "12,50 EUR".
const CODE_BY_AMOUNT = new RegExp(String.raw`\b(${CODES})\s?\d|\d\s?(${CODES})\b`, 'g')
// On a total line anywhere will do: "TOTAL (EUR)  18,62".
const ANY_CODE = new RegExp(String.raw`\b(${CODES})\b`, 'g')
// Letters in front of a "$" count only when they stand alone: OCR runs words
// together, and "VISA$12.00" is not in Australian dollars.
const DOLLARS: Record<string, string> = {
  US: 'USD',
  CA: 'CAD',
  C: 'CAD',
  MX: 'MXN',
  MEX: 'MXN',
  HK: 'HKD',
  NZ: 'NZD',
  NT: 'TWD',
  AU: 'AUD',
  A: 'AUD',
  R: 'BRL',
}
const DOLLAR = new RegExp(String.raw`(^|[^A-Za-z])(${Object.keys(DOLLARS).join('|')})\$`, 'gm')
const SYMBOLS: [RegExp, string][] = [
  [/€/g, 'EUR'],
  [/£/g, 'GBP'],
  [/[¥￥]/g, 'JPY'],
  [/\d\s?円/g, 'JPY'],
  [/₩|\d\s?원/g, 'KRW'],
  [/₹/g, 'INR'],
  [/฿/g, 'THB'],
  [/₫/g, 'VND'],
  [/₪/g, 'ILS'],
  [/₺/g, 'TRY'],
  [/\d\s?zł/gi, 'PLN'],
  [/\d\s?Kč/gi, 'CZK'],
  [/\d\s?Ft\b/g, 'HUF'],
  [/\bRp\b\.?(?=\s?\d)/gi, 'IDR'],
  // With its two decimals: "RM 304" is a room number.
  [/\bRM\s?(?=\d[\d,]*\.\d{2}(?!\d))/g, 'MYR'],
]

/** Written without a decimal part. */
const WHOLE_UNITS = new Set(['JPY', 'KRW', 'HUF', 'CLP', 'VND', 'ISK', 'IDR'])
export function hasNoDecimals(currency: string | undefined): boolean {
  return currency !== undefined && WHOLE_UNITS.has(currency)
}

// Where dates are written year first, month first, or both ways.
const NOT_DAY_FIRST = new Set(['USD', 'CAD', 'JPY', 'CNY', 'KRW', 'TWD', 'HUF', 'PHP', 'ZAR'])

// Currencies written with a bare "$" at home.
const DOLLAR_SIGN = new Set(['USD', 'CAD', 'AUD', 'NZD', 'SGD', 'HKD', 'TWD', 'MXN', 'ARS', 'CLP', 'COP'])
export function hasDollarSign(currency: string): boolean {
  return DOLLAR_SIGN.has(currency)
}

// The hidden part of a card number, with its last four digits. OCR reads the
// asterisks of "****4417" as currency signs among other things: "¥¥¥¥4417",
// "*¥¥%¥4417", "sx¥k4417". Three characters or more, starting a word, so that
// "¥1980", "Amex¥1980" and "x¥1980" stay amounts.
const CARD_MASK = /(^|[^\p{L}\p{N}*¥￥£€₩%#•·])[*¥￥£€₩%#•·xXkKsS]{3,}\s?\d{4}(?!\d|[.,]\d)/gu
export function withoutCardMask(line: string): string {
  return line.replace(CARD_MASK, '$1 ')
}

// "28,000" or "28.000".
const GROUPED = /(?:^|[^\d.,])\d{1,3}(?:[.,]\d{3})+(?!\d|[.,]\d)/g
const WITH_CENTS = /\d[.,]\d{2}(?![\d%]|[.,]\d|\s*%)/
/**
 * Whether the amounts are printed in thousands and without cents, as in
 * Indonesia, where many receipts name no currency: at least three of them, and
 * more than twice as many as have two decimals (a quantity of "2.00", a
 * misread "30,00"). Dollars and cents rule it out: a fuel receipt has gallons
 * and prices to three decimals. So does a total with cents, when no total is
 * in thousands: litres and euros a litre have three decimals as well.
 */
export function printsWholeThousands(lines: string[]): boolean {
  const text = lines.join('\n')
  const totals = lines.filter(isTotalLine).join('\n')
  if (WITH_CENTS.test(totals) && !totals.match(GROUPED)) return false
  const grouped = text.match(GROUPED)?.length ?? 0
  const withCents = text.match(/\d[.,]\d{2}(?![\d%]|[.,]\d|\s*%)/g)?.length ?? 0
  return grouped >= 3 && grouped > withCents * 2 && !/\$\s?\d[\d,]*\.\d{2}(?!\d)/.test(text)
}

/** Which currencies are marked in a piece of text, and how many times. */
function currencyMarks(text: string, anyCode = false): Map<string, number> {
  const marks = new Map<string, number>()
  const add = (code: string) => marks.set(code, (marks.get(code) ?? 0) + 1)
  let rest = text.replace(DOLLAR, (_, before: string, letters: string) => {
    add(DOLLARS[letters])
    return `${before} `
  })
  for (const [re, code] of SYMBOLS) {
    rest = rest.replace(re, (found) => {
      add(code)
      // The digit some of these are matched by stays, for the codes below.
      return /^\d/.test(found) ? found[0] + ' ' : ' '
    })
  }
  rest = rest.replace(/\beuros?\b/gi, 'EUR')
  for (const m of rest.matchAll(anyCode ? ANY_CODE : CODE_BY_AMOUNT)) add(m[1] ?? m[2])
  const dollars = rest.match(/\$/g)?.length ?? 0
  if (dollars) marks.set('$', dollars)
  return marks
}

/** A three-letter code, or "$" when that is all the receipt says. */
function readCurrency(lines: string[], us: boolean, words: string): string | undefined {
  const all = currencyMarks(lines.join('\n'))
  // A receipt that also prints the amount in the cardholder's own currency
  // has two. The one on the total line is the receipt's, when it has only one.
  const totals = currencyMarks(lines.filter((l) => /\d/.test(l) && isTotalLine(l)).join('\n'), true)
  const from = totals.size === 1 ? totals : all
  let best: string | undefined
  let count = 0
  let tied = false
  for (const [code, n] of from) {
    if (n === count) tied = true
    if (n > count) [best, count, tied] = [code, n, false]
  }
  // Receipts in China often print no sign at all, but how it was paid.
  if (!best && /人民币|微信|支付宝/.test(lines.join('\n'))) return 'CNY'
  if (!best || tied) return undefined
  // Its other amounts have to agree: one "€" among several "$" is a misread "$".
  if (from !== all && [...all].some(([code, n]) => code !== best && n > (all.get(best!) ?? 0))) return undefined
  if (best === '$') {
    if (us) return 'USD'
    if (CANADA.test(words)) return 'CAD'
    if (/\babn\b/.test(words)) return 'AUD'
    if (/\brfc\b|\bcdmx\b|\bmexico\b/.test(words) && /\biva\b/.test(words)) return 'MXN'
    return '$'
  }
  // The yen has no decimals and the yuan, with the same sign, does. Or it has
  // characters only China writes this way, and no Japanese letters.
  const text = lines.join('\n')
  if (best === 'JPY' && (/[¥￥]\s?[\d,]+\.\d{2}(?!\d)/.test(text) || (/[计总单银发]/.test(text) && !/[\u3040-\u30ff]/.test(text)))) return 'CNY'
  // A total printed with cents (137.50) is not in a currency that has none:
  // the sign was misread. ",00" is left alone, as some print it anyway.
  if (hasNoDecimals(best) && lines.some((l) => isTotalLine(l) && /\d[.,](?!00)\d{2}(?![\d%]|[.,]\d|\s*%)/.test(l))) {
    return undefined
  }
  return best
}

export function readLocale(printed: string[]): ReceiptLocale {
  const lines = printed.map(withoutCardMask)
  const text = lines.join('\n')
  if (US_ADDRESS.test(text) || US_TAX.test(text)) {
    return { us: true, foreign: false, currency: readCurrency(lines, true, ''), dayFirst: false }
  }
  const words = fold(text)
  const mark = readCurrency(lines, false, words)
  const currency = mark === '$' ? undefined : mark
  const wordy = FOREIGN_WORDS.test(words)
  const foreign = wordy || lines.some(isEastAsianTotal) || (currency !== undefined && currency !== 'USD')
  let dayFirst = false
  if (currency !== undefined) dayFirst = foreign && !NOT_DAY_FIRST.has(currency)
  else if (wordy) dayFirst = !CANADA.test(words)
  // "07.11.2026" is written day first, but a US receipt may have dots too, so
  // this alone does not bring in the foreign words for a total.
  else dayFirst = !/\$|\btax\b/i.test(text) && /(?:^|[^\d.])\d{1,2}\.\d{1,2}\.\d{4}(?![\d.])/.test(text)
  return { us: false, foreign, currency, ...(mark === '$' ? { dollarSign: true as const } : {}), dayFirst }
}

// ---- Lines, on a receipt that is not from the US ----

const TOTAL_WORDS =
  /\b(?:total|totale|totaal|amount due|balance due|ttc|a payer|montant|importe|summe|gesamt(?:betrag|summe|preis)?|(?:rechnungs|end|zahl)?betrag|zu zahlen|te betalen|da pagare|a pagar|importo|suma|razem|att betala|at betale)\b/
// Part of the total, or the total before tax.
const PART_WORDS =
  /\b(?:sub-?\s?total\w*|sous[- ]?total|zwischensumme|subtotaal|total parcial|totale parziale|netto\w*|total net(?! a payer)|hors taxes?|ht|h\.t|base|imponibile|steuer\w*|remise|descuento|rabatt|sconto|desconto|korting|incidencias?|poupancas?|ahorros?)\b/
const TAX_WORDS = /\b(?:tva|iva|mwst|ust|btw|vat|moms|tps|tvq|gst|hst|qst|impuestos?|taxes?)\b/
const TAX_INCLUDED = /\b(?:ttc|incl\w*|inkl\w*|inbegrepen|comprise?|compres[ao]|toutes)\b/
// Handed over, handed back, or left as a tip.
const CASH_WORDS =
  /\b(?:especes|rendu|recu|remis|monnaie|pourboire|efectivo|entregado|recibido|cambio|vuelto|propina|bar|bargeld|gegeben|erhalten|ruckgeld|wechselgeld|zuruck|trinkgeld|contant[ei]|resto|mancia|numerario|dinheiro|entregue|troco|gorjeta|contant|wisselgeld|fooi|cash|change|tendered|tip|gratuity)\b/

// The same in Japanese, Chinese and Korean, which put no spaces between words
// and sometimes put them between letters ("合 計"). The reader may take 計
// apart into 言十. What stands before the word says what it is the total of:
// "10%対象合計" and "消費税合計" are not the receipt's.
const EAST_ASIAN_TOTAL = /^(.*?)(?:合(?:[計计]|言十)|[总總][计計]|[应應][付收]|[实實]付|支払(?:金額?|額)|[決决][済清济]金[額额]|합계|총액|결제금액)(?!点数|點數|個数|数量|數量|件数|수량)/
const EAST_ASIAN_PART = /小(?:[計计]|言十)|[税稅](?![込入])|対象|割引|値引|ポイント|残高|預|釣|소계|부가세|할인|받은/
const EAST_ASIAN_NOT_TOTAL = /小(?:[計计]|言十)|[税稅](?![込入])|対象|割引|値引|ポイント|残[高額]|預|釣|找零|找赎|实收|實收|收款|소계|부가세|할인|거스름|받은/
// Not folded: that takes the marks off Japanese letters and Korean ones apart.
const unspaced = (line: string) => line.normalize('NFKC').replace(/\s/g, '')

/** What stands after the word for the total, where its amount is printed. */
export function afterTotalWord(line: string): string {
  const s = line.normalize('NFKC')
  const m = s.match(/^.*(?:合\s*(?:[計计]|言\s*十)|[总總]\s*[计計]|합\s*계|총\s*액)(.*\d.*)$/)
  return m ? m[1] : line
}

function isEastAsianTotal(line: string): boolean {
  const m = unspaced(line).match(EAST_ASIAN_TOTAL)
  return !!m && !EAST_ASIAN_PART.test(m[1])
}

// What was paid over, before the change: "TOTAL PAGO 20,00". OCR reads the G as an L.
const TOTAL_PAID = /\btotal[ei]?\s+pa[gl](?:[o0]|ado|ato)\b/
// Each names one side of a payment in cash.
const HANDED_OVER = /\b(?:especes|efectivo|entregado|recibido|bar|bargeld|gegeben|erhalten|contant[ei]?|numerario|dinheiro|entregue|recu|cash|tendered)\b/
const HANDED_BACK = /\b(?:rendu|monnaie|cambio|vuelto|ruckgeld|wechselgeld|zuruck|resto|troco|wisselgeld|change)\b/
// The total less any discount, when a receipt prints both.
const TO_PAY = /\b(?:a payer|a pagar|zu zahlen|te betalen|da pagare|att betala|at betale)\b/

/** Which side of a payment in cash a line is, if either. */
export function cashSide(line: string): 'over' | 'back' | undefined {
  const s = fold(line)
  if (HANDED_BACK.test(s)) return 'back'
  return HANDED_OVER.test(s) || TOTAL_PAID.test(s) ? 'over' : undefined
}

/** A total line that says it is what is left to pay. */
export function isToPayLine(line: string): boolean {
  // 实付: paid once the discounts were off.
  return (TO_PAY.test(fold(line)) || /[实實]付/.test(unspaced(line))) && isTotalLine(line)
}

/** A line labelled as the total, in one of the languages above. */
export function isTotalLine(line: string): boolean {
  if (isEastAsianTotal(line)) return true
  const s = fold(line)
  if (!TOTAL_WORDS.test(s) || PART_WORDS.test(s) || TOTAL_PAID.test(s)) return false
  if (TAX_WORDS.test(s) && !TAX_INCLUDED.test(s)) return false
  // "Montant reçu" is what was handed over; "Total en efectivo" is the total.
  if (CASH_WORDS.test(s) && !/\btotal/.test(s)) return false
  return true
}

/** A line whose amount is never the total, not even as a guess. */
export function isNotTotalLine(line: string): boolean {
  const s = fold(line)
  return CASH_WORDS.test(s) || PART_WORDS.test(s) || TAX_WORDS.test(s) || TOTAL_PAID.test(s) || EAST_ASIAN_NOT_TOTAL.test(unspaced(line))
}

/**
 * A line with its numbers put the way the amount rules read them: "1 234,56",
 * "1'234.50" and "50, 00" (a gap OCR adds) without the break. The space is
 * closed on a total line only: elsewhere "2 135,00" is two of something.
 */
export function closeNumbers(line: string, isTotal: boolean): string {
  let s = line.replace(/(\d)['’](?=\d{3}(?!\d))/g, '$1').replace(/(\d[.,])\s(?=\d{2}(?!\d))/g, '$1')
  if (isTotal) s = s.replace(/(^|[^\d.,])(\d{1,3})[ \u00a0\u202f](?=\d{3}[.,]\d{2}(?!\d))/g, '$1$2')
  return s
}

/** The amounts on a line of a receipt in a currency with no decimals: "¥1,980", "12 500 Ft". */
export function wholeAmounts(line: string): number[] {
  // Some tills print the cents all the same: "Rp 165000.00".
  const s = line.replace(/\d+(?:[.,]\d+)?\s*%/g, ' ').replace(/(\d)[.,]00(?!\d|[.,]\d)/g, '$1')
  return [...s.matchAll(/(?:^|[^\d.,])(\d{1,3}(?:[., ]\s?\d{3})+|\d+)(?![\d]|[.,]\d)/g)].map((m) =>
    Number(m[1].replace(/\D/g, '')),
  )
}

// ---- Dates ----

/** A year of two digits, or counted from the start of Japan's Reiwa era (2019 is its first). */
function fullYear(year: string, era: boolean): number {
  if (year === '元') return 2019
  const n = Number(year)
  if (era || n < 20) return n < 100 ? 2018 + n : n
  return n < 100 ? 2000 + n : n
}

/**
 * A line with its dates and times written the way the rules for them read:
 * "2026年7月18日 14時22分" and "2026년 7월 18일" as 2026-7-18 14:22, and a date
 * the time was run on behind ("18/07/202614:22:08") with the space put back.
 */
export function plainDates(line: string): string {
  return line
    .replace(/(令和|R)?\s?(\d{1,4}|元)\s?[年년]\s?(\d{1,2})\s?[月월]\s?(\d{1,2})\s?[日일]?/g, (_, era: string | undefined, y: string, m: string, d: string) => ` ${fullYear(y, !!era)}-${m}-${d} `)
    .replace(/(\d{1,2})\s?[時时시]\s?(\d{1,2})\s?[分분]/g, (_, h: string, m: string) => ` ${h}:${m.padStart(2, '0')} `)
    // A time right behind the day of the week, its colon read as a point: "(日)10.45".
    .replace(/(-\d{1,2} ?\([日月火水木金土±]\)\s?\d{1,2})\.(\d{2})(?![\d.])/g, '$1:$2 ')
    .replace(/(^|[^\d./-])(20\d\d[-/.]\d{1,2}[-/.]\d{2})(?=\d{2}:\d{2}|\d{6}(?!\d))/g, '$1$2 ')
    .replace(/([-/.]20\d\d)(?=\d{1,2}:\d{2})/g, '$1 ')
    .replace(/(^|[^\d./-])(\d{1,2}[-/.]\d{1,2}[-/.]\d{2})(?=\d{2}:\d{2})/g, '$1$2 ')
}

// ---- Month names ----

const MONTH_NAMES = [
  'january|jan|janvier|janv|enero|ene|januar|jaenner|gennaio|gen|janeiro|januari',
  'february|feb|fevrier|fevr|fev|febrero|februar|febbraio|fevereiro|februari',
  'march|mar|mars|marzo|marz|maerz|mrz|marco|maart|mrt',
  'april|apr|avril|avr|abril|abr|aprile',
  'may|mai|mayo|maggio|mag|maio|mei',
  'june|jun|juin|junio|juni|giugno|giu|junho',
  'july|jul|juillet|juil|julio|juli|luglio|lug|julho',
  'august|aug|aout|agosto|ago|augustus',
  'september|sept|sep|septembre|septiembre|setiembre|settembre|setembro|set',
  'october|oct|octobre|octubre|oktober|okt|ottobre|ott|outubro|out',
  'november|nov|novembre|noviembre|novembro',
  'december|dec|decembre|diciembre|dic|dezember|dez|dicembre|dezembro',
]
const MONTH_OF = new Map(MONTH_NAMES.flatMap((names, i) => names.split('|').map((n) => [n, i + 1] as const)))
const ANY_MONTH = [...MONTH_OF.keys()].sort((a, b) => b.length - a.length).join('|')

/**
 * A day, a month by name in any of the languages above, and a year:
 * "2 novembre 2026", "1er août 2026", "5 de noviembre de 2026", "14. Okt.
 * 2026", "14-NOV-26". Matched against folded text; a two-digit year only
 * between separators, where it cannot be a quantity.
 */
export const NAMED_DATE = new RegExp(
  String.raw`(?:^|[^a-z0-9])(\d{1,2})(?:er|º|°|\.)?(?:\s*(?:de\s+)?(${ANY_MONTH})\.?,?\s*(?:del?\s+)?(\d{4})|([-/.])(${ANY_MONTH})\4(\d{4}|\d{2}))(?!\d)`,
  'g',
)

export function namedDateParts(m: ArrayLike<string>): { year: number; month: number; day: number } {
  const year = Number(m[3] ?? m[6])
  return { year: year < 100 ? year + 2000 : year, month: MONTH_OF.get(m[2] ?? m[5])!, day: Number(m[1]) }
}

/**
 * Whether to ask which of its two dates a receipt means. Not on every receipt
 * with a day of 12 or less: a US receipt that doesn't say where it is from
 * would then ask two days in five. Only when it looks foreign, or when it is
 * being added in another currency than US dollars.
 */
export function asksAboutDate(found: { otherDate?: string; isForeign?: boolean }, currency: string): boolean {
  const code = currency.trim().toUpperCase()
  return !!found.otherDate && (!!found.isForeign || (code !== '' && code !== 'USD'))
}
