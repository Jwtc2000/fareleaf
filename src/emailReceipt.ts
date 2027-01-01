import { isEmailFile, isOutlookFile, isTextFile, parseEmail, type Email, type EmailAttachment } from './email'
import { linesOfHtml, linesOfText, textOfLines, type EmailLine } from './emailText'
import { drawEmail } from './emailPage'
import { merchantFromName, parseReceiptText, receiptFromText, type ExtractedReceipt } from './ocr'
import { isPdfFile } from './pdfDetect'
import { brandIn } from './merchantBrands'
import { daysBetween, todayIso } from './types'
import { t } from './i18n'

/**
 * Receipts that came by email: a saved email, or the text of one, pasted.
 *
 * When the email itself says what was paid, it is the receipt, and a PDF
 * attached to it goes on the same expense: most often the same receipt again.
 * When it doesn't, what is attached are the receipts, one expense each.
 */

/** What the file pickers offer. ".msg" so that the app can say what to do with one. */
export const RECEIPT_FILES = 'image/*,application/pdf,message/rfc822,.eml,.msg,.html,.htm'

/** Something about an email that the person can put right; its message is for the screen. */
export class EmailProblem extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'EmailProblem'
  }
}

/** Anything read here rather than as a photo or a PDF. */
export const isEmailReceipt = (file: File) => isEmailFile(file) || isOutlookFile(file) || isTextFile(file)

// An attached picture smaller than this is a logo or a signature.
const SMALLEST_PHOTO = 20_000
const MOST_INSIDE = 3
// An email is a few kilobytes, and its attachments rarely pass 25 MB.
const LARGEST = 60_000_000

interface Contents {
  email?: Email
  lines: EmailLine[]
  found: ExtractedReceipt | null
  /** The email's own text has an amount on a line labelled as the total. */
  hasTotal: boolean
}

function contentsOf(text: string, isHtml: boolean, email?: Email): Contents {
  const lines = isHtml ? linesOfHtml(text) : linesOfText(text)
  const found = receiptFromText(textOfLines(lines))
  return { email, lines, found, hasTotal: !!found && !found.totalIsGuess }
}

async function read(file: File): Promise<Contents> {
  if (isOutlookFile(file)) {
    throw new EmailProblem(t("Fareleaf can't open this kind of Outlook file. Open the email, copy all of its text, and paste it instead."))
  }
  if (file.size > LARGEST) throw new EmailProblem(t("Couldn't read that email. Copy its text and paste it instead."))
  if (!isEmailFile(file)) return contentsOf(await file.text(), file.type.startsWith('text/html') || /\.html?$/i.test(file.name))
  let email: Email
  try {
    email = parseEmail(new Uint8Array(await file.arrayBuffer()))
  } catch {
    throw new EmailProblem(t("Couldn't read that email. Copy its text and paste it instead."))
  }
  const html = email.html ? contentsOf(email.html, true, email) : undefined
  // Some put "view this in your browser" in one and the receipt in the other.
  const plain = email.text && !html?.found ? contentsOf(email.text, false, email) : undefined
  return (plain?.found ? plain : html?.lines.length ? html : plain) ?? { email, lines: [], found: null, hasTotal: false }
}

const isPhoto = (a: EmailAttachment) => a.type.startsWith('image/') && a.type !== 'image/gif' && a.type !== 'image/svg+xml'

const asFile = (a: EmailAttachment) => new File([a.data], a.name || t('Receipt'), { type: a.type })

/** The PDFs, photos and emails attached to an email; not its logos. */
function attachedTo(email: Email | undefined): { pdfs: File[]; photos: File[]; emails: File[] } {
  const all = email?.attachments ?? []
  return {
    pdfs: all.filter((a) => a.type === 'application/pdf').map(asFile),
    photos: all.filter((a) => isPhoto(a) && !a.inLayout && a.data.length >= SMALLEST_PHOTO).map(asFile),
    emails: all.filter((a) => a.type === 'message/rfc822').map(asFile),
  }
}

/** The receipts in a file: itself, or what is attached to it when the email itself is not one. */
async function receiptsIn(file: File, level = 0): Promise<File[]> {
  if (!isEmailFile(file)) return [file]
  const { email, hasTotal } = await read(file)
  if (hasTotal) return [file]
  const { pdfs, photos, emails } = attachedTo(email)
  const inside = [...pdfs, ...photos]
  if (level < MOST_INSIDE) for (const e of emails) inside.push(...(await receiptsIn(e, level + 1)))
  return inside.length > 0 ? inside : [file]
}

/** Every receipt in the files picked, dropped or pasted, in place of the emails that only carry them. */
export async function receiptFiles(files: File[]): Promise<File[]> {
  const out: File[] = []
  for (const file of files) {
    // One that can't be opened says so in its turn, as a bad photo does.
    out.push(...(await receiptsIn(file).catch(() => [file])))
  }
  return out
}

// "Fwd: Your receipt": whoever sent it on is not the shop. In the languages of
// the receipts the app reads.
const FORWARDED = /^\s*(?:fwd?|wg|tr|rv|enc|i|doorst|re|aw)\s*:/i
// Someone's own address, not a shop's.
const PERSONAL = /@(?:gmail|googlemail|outlook|hotmail|live|msn|yahoo|ymail|icloud|me|mac|aol|proton|protonmail|gmx)\./i
// "Your receipt from Acme, Inc. #1234-5678", "Your order with Taco Palace".
const IN_SUBJECT = /\b(?:receipt|order|purchase|payment|invoice|stay|trip|ride|booking|reservation)\b(?:\s+#?\S*\d\S*)?\s+(?:from|at|with|to)\s+(.+)$/i
// "Receipt from December 20" names a day.
const A_DAY = /^(?:(?:mon|tues|wednes|thurs|fri|satur|sun)day|today|yesterday|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d|\d)/i

function merchantOf(email: Email): string | undefined {
  if (FORWARDED.test(email.subject)) return undefined
  // "Your receipt from Acme." ends a sentence; "Acme Inc." an abbreviation.
  const named = IN_SUBJECT.exec(email.subject)?.[1].replace(/(\S{4})\.\s*$/, '$1')
  if (named && !A_DAY.test(named) && !/^(?:you|your|our|us|the|this|a)\b/i.test(named)) {
    const merchant = merchantFromName(named)
    if (merchant) return merchant
  }
  if (PERSONAL.test(email.from)) return undefined
  const address = /^(.*?)\s*<[^>]*>\s*$/.exec(email.from)
  return address?.[1] ? merchantFromName(address[1]) : undefined
}

// An email opens by greeting its reader, where a printed receipt has the
// shop's name: "Thanks for riding, Jordan".
const GREETING =
  /^(?:thanks|thank you|hi|hello|hey|dear|good (?:morning|afternoon|evening)|welcome|we hope|here(?:'|’)?s|here is|guten (?:tag|morgen|abend)|hallo|liebe[r]?|sehr geehrte|vielen dank|bonjour|bonsoir|cher|chère|merci|hola|buenos d[ií]as|estimad[oa]|gracias|ciao|buongiorno|gentile|grazie|ol[aá]|prezad[oa]|car[oa]|obrigad[oa]|beste|geachte|bedankt)(?![\p{L}])/iu

// Nor is a link above the email itself.
const LINK = /^(?:printer[ -]friendly|view (?:(?:this|the) )?(?:e-?mail |message |receipt )?(?:in|online|as)|open in|having trouble|trouble viewing|can(?:'|’)?t see)\b/i
const notAName = (line: string) => GREETING.test(line) || LINK.test(line)

/** A chain named in an email that opens with neither its name nor another. */
function chainIn(lines: string[], clear: boolean): string | undefined {
  const seen = new Set<string>()
  for (const line of lines) {
    const chain = brandIn(line, !clear)
    if (!chain) continue
    // "Uber" can be a word. At the start of two lines it is the sender's name.
    if (clear || seen.has(chain)) return chain
    seen.add(chain)
  }
  return undefined
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const MONTH = `(${MONTHS.join('|')})[a-z]*`
// "Sun Dec 13 02:45 PM": the weekday says which year.
const NO_YEAR = new RegExp(`\\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*,?\\s+${MONTH}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!,?\\s+\\d{4}\\b)`, 'i')
// "29Dec26": the day an airline ticket was issued.
const TICKETED = new RegExp(`\\b(\\d{2})(${MONTHS.join('|')})(\\d{2})\\b`, 'i')
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

/** A date written as receipts on paper rarely are, for an email that says no other. */
function unusualDate(text: string, today = todayIso()): string | undefined {
  const iso = (year: number, month: string, day: string) =>
    `${year}-${String(MONTHS.indexOf(month.toLowerCase()) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`
  const weekdayOf = (date: string) => {
    const d = new Date(`${date}T12:00:00Z`)
    // February 30 would run on into March.
    return !isNaN(d.getTime()) && d.toISOString().startsWith(date) ? WEEKDAYS[d.getUTCDay()] : undefined
  }
  const issued = TICKETED.exec(text)
  if (issued) {
    const date = iso(2000 + +issued[3], issued[2], issued[1])
    if (weekdayOf(date) && date <= today) return date
  }
  const m = NO_YEAR.exec(text)
  if (!m) return undefined
  // This year or last: further back, the same weekday comes round by chance.
  const year = +today.slice(0, 4)
  return [year, year - 1].map((y) => iso(y, m[2], m[3])).find((date) => date <= today && weekdayOf(date) === m[1].toLowerCase())
}

const ADDRESS = /\b[A-Z]{2}\s+\d{5}(?:-\d{4})?\b/

function detailsOf({ email, lines, found }: Contents): ExtractedReceipt {
  const text = textOfLines(lines)
  const details: ExtractedReceipt = found ? { ...found } : { ...parseReceiptText(text), rawText: text }
  // The address at the foot has the company's name on the same line, where a
  // printed receipt has its town, which is not taken for a name.
  const body = lines.filter(({ cells }) => !ADDRESS.test(cells.join(' ')))
  details.merchant = parseReceiptText(textOfLines(body)).merchant ?? details.merchant
  if (details.merchant && notAName(details.merchant)) {
    const all = body.map(({ cells }) => cells.join(' '))
    // Nor is a name likely in a table: "Invoice date" beside the date.
    const rest = body.filter(({ cells }) => cells.length === 1 && !notAName(cells[0]))
    details.merchant = chainIn(all, true) ?? parseReceiptText(textOfLines(rest)).merchant ?? chainIn(all, false)
  }
  if (!email) {
    details.date ??= unusualDate(text)
    return details
  }
  const merchant = merchantOf(email)
  if (merchant) details.merchant = merchant
  if (email.date && !FORWARDED.test(email.subject)) {
    if (!details.date) details.date = email.date
    else if (details.otherDate) {
      // 03/11 on an email sent on November 4 is the 3rd of November.
      const away = (day: string) => Math.abs(daysBetween(day, email.date!))
      const [read, other] = [away(details.date), away(details.otherDate)]
      if (Math.min(read, other) <= 3 && Math.max(read, other) > 20) {
        if (other < read) details.date = details.otherDate
        delete details.otherDate
      }
    }
  }
  details.date ??= unusualDate(text)
  return details
}

export interface OpenedEmail {
  pages: Blob[]
  fromText: ExtractedReceipt
}

// A ticket can come with pages of conditions, which would fill the report.
const MOST_PDF_PAGES = 12

/** Draw an email as receipt pages and read its details. Given one that only carries a receipt, returns that file. */
export async function openEmail(
  file: File,
  openPdf: (pdf: File) => Promise<Blob[]>,
): Promise<OpenedEmail | File> {
  const contents = await read(file)
  const { email, lines, hasTotal } = contents
  if (!hasTotal && email) {
    const inside = await receiptsIn(file)
    if (inside.length > 1) {
      throw new EmailProblem(t('This email has {n} receipts in it. Go back and use Add many to add them all.', { n: inside.length }))
    }
    if (inside[0] !== file) return inside[0]
  }
  if (lines.length === 0) throw new EmailProblem(t("There's no text in that email. If the receipt is attached to it, save the attachment and add that."))
  const pdfPages: Blob[] = []
  const attached: string[] = []
  for (const pdf of attachedTo(email).pdfs) {
    // The email says what was paid, so it is a receipt without its PDF. Its
    // page says when one was left out.
    const pages = await openPdf(pdf).catch((): Blob[] => [])
    const fits = pages.length > 0 && pdfPages.length + pages.length <= MOST_PDF_PAGES
    if (fits) pdfPages.push(...pages)
    attached.push(fits ? pdf.name : `${pdf.name} (not included)`)
  }
  const heading = email ? { from: email.from, sent: email.sent, subject: email.subject, attached: attached.join(', ') } : {}
  return { pages: [...(await drawEmail(heading, lines)), ...pdfPages], fromText: detailsOf(contents) }
}

/** Whether reading this file needs the text reader made for photos. */
export const needsReader = (file: File) => !isPdfFile(file) && !isEmailReceipt(file)

// ---- What is pasted or dropped ----

/** Pasted or dropped text as a file to add, or null when there is no amount in it. */
export function textAsReceipt(html: string, text: string): File | null {
  for (const [content, type, lines] of [
    [html, 'text/html', linesOfHtml],
    [text, 'text/plain', linesOfText],
  ] as const) {
    if (content && receiptFromText(textOfLines(lines(content)))) {
      return new File([content], t('Pasted email'), { type })
    }
  }
  return null
}
