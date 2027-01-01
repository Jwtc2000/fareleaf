/**
 * An email's text as lines, each split into the columns it is laid out in, so
 * that "Total" and its amount stay on one line for the page that is drawn
 * (emailPage.ts) and for the code that looks for the total.
 */
export interface EmailLine {
  /** Left to right as read; the last is drawn against the far edge. */
  cells: string[]
  bold?: boolean
  large?: boolean
}

const BLOCKS = new Set(
  ('address article aside blockquote body center dd div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 ' +
    'header hr li main nav ol p pre section table tbody tfoot thead ul caption').split(' '),
)
const SKIPPED = new Set(
  'script style head title template noscript object iframe svg math button select textarea input audio video canvas'.split(' '),
)
// "$23.45", "23,45 €", "USD 23.45", "-$5.00".
const ONLY_AMOUNT = /^[-–−(]?\s*(?:\p{Sc}|[A-Z]{1,3}\s?\p{Sc}|[A-Z]{3})?\s*\d[\d.,\s]*\s*(?:\p{Sc}|[A-Z]{3})?\)?$/u

const LARGE_PX = 24
// More columns than this is a layout, not a line of a receipt.
const MOST_CELLS = 6
const MOST_LINES = 3000

/** What a sender hides is a preview for the inbox list, or a tracker. */
function isHidden(el: Element): boolean {
  if (el.hasAttribute('hidden')) return true
  const style = (el.getAttribute('style') ?? '').toLowerCase().replace(/\s+/g, '')
  return /(?:^|;)(?:display:none|visibility:hidden|opacity:0(?:;|$|!)|font-size:0(?:px)?(?:;|$|!)|max-height:0(?:px)?(?:;|$|!))/.test(style)
}

function looksBold(el: Element, tag: string): boolean | undefined {
  if (/^(?:b|strong|th|h[1-6])$/.test(tag)) return true
  const weight = /font-weight\s*:\s*(\w+)/i.exec(el.getAttribute('style') ?? '')?.[1].toLowerCase()
  return weight === undefined ? undefined : weight === 'bold' || weight === 'bolder' || Number(weight) >= 600
}

function looksLarge(el: Element, tag: string): boolean | undefined {
  if (tag === 'h1') return true
  const size = /font-size\s*:\s*([\d.]+)px/i.exec(el.getAttribute('style') ?? '')?.[1]
  return size === undefined ? undefined : Number(size) >= LARGE_PX
}

interface Look {
  bold: boolean
  large: boolean
}

// Invisible characters that senders pad the inbox preview with, or break words at.
const INVISIBLE = /[\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g
const tidy = (s: string) => s.replace(INVISIBLE, '').replace(/\s+/g, ' ').trim()

class Collector {
  lines: EmailLine[] = []
  private text = ''
  private bold = true
  private large = true

  add(text: string, look: Look) {
    this.text += text
    if (!tidy(text)) return
    // A line is drawn bold or large only when all of it is.
    this.bold &&= look.bold
    this.large &&= look.large
  }

  end() {
    const text = tidy(this.text)
    if (text) this.lines.push({ cells: [text], ...(this.bold ? { bold: true } : {}), ...(this.large ? { large: true } : {}) })
    this.text = ''
    this.bold = this.large = true
  }
}

function walk(node: Node, out: Collector, look: Look, pre: boolean) {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      const text = child.nodeValue ?? ''
      if (!pre) out.add(text, look)
      else {
        text.split(/\r?\n/).forEach((line, i) => {
          if (i > 0) out.end()
          out.add(line, look)
        })
      }
      continue
    }
    if (child.nodeType !== Node.ELEMENT_NODE) continue
    const el = child as Element
    const tag = el.localName
    if (SKIPPED.has(tag) || isHidden(el)) continue
    if (tag === 'br') {
      out.end()
      continue
    }
    if (tag === 'img') {
      // Often the only place the sender's name is written.
      const alt = tidy(el.getAttribute('alt') ?? '').replace(/(?:^|\s+)logo$/i, '')
      if (alt && alt.length <= 40) out.add(` ${alt} `, look)
      continue
    }
    const inside: Look = { bold: looksBold(el, tag) ?? look.bold, large: looksLarge(el, tag) ?? look.large }
    const isPre = pre || tag === 'pre' || /white-space\s*:\s*pre/i.test(el.getAttribute('style') ?? '')
    if (tag === 'tr') {
      out.end()
      out.lines.push(...rowLines(el, inside, isPre))
      continue
    }
    const block = BLOCKS.has(tag)
    if (block) out.end()
    walk(el, out, inside, isPre)
    if (block) out.end()
  }
}

/** A table row: one line for each line its columns have side by side, or the columns one after another. */
function rowLines(row: Element, look: Look, pre: boolean): EmailLine[] {
  const columns = Array.from(row.children)
    .filter((cell) => !isHidden(cell))
    .map((cell) => {
      const out = new Collector()
      walk(cell, out, { bold: looksBold(cell, cell.localName) ?? look.bold, large: looksLarge(cell, cell.localName) ?? look.large }, pre)
      out.end()
      return out.lines
    })
    .filter((lines) => lines.length > 0)
  // "Pro plan" over "Qty 1", with one amount beside the two.
  const [about, amount] = columns
  if (columns.length === 2 && about.length > 1 && amount.length === 1 && amount[0].cells.length === 1 && ONLY_AMOUNT.test(amount[0].cells[0])) {
    return [{ cells: [...about[0].cells, ...amount[0].cells] }, ...about.slice(1)]
  }
  const height = columns[0]?.length ?? 0
  const width = columns.reduce((n, lines) => n + Math.max(...lines.map((l) => l.cells.length)), 0)
  if (columns.length < 2 || width > MOST_CELLS || columns.some((lines) => lines.length !== height)) return columns.flat()
  return columns[0].map((_, i) => {
    const across = columns.map((lines) => lines[i])
    return {
      cells: across.flatMap((l) => l.cells),
      ...(across.every((l) => l.bold) ? { bold: true } : {}),
      ...(across.every((l) => l.large) ? { large: true } : {}),
    }
  })
}

/** The lines of an email written as a web page. Nothing in it runs or loads: the document is never shown. */
export function linesOfHtml(html: string): EmailLine[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const out = new Collector()
  walk(doc.body, out, { bold: false, large: false }, false)
  out.end()
  return out.lines.slice(0, MOST_LINES)
}

/** The lines of an email in plain text. Wide gaps and tabs are columns. */
export function linesOfText(text: string): EmailLine[] {
  const lines: EmailLine[] = []
  for (const line of text.split(/\r\n?|\n/)) {
    const cells = line.trim().split(/\t+| {3,}|\u00a0{3,}/).map(tidy).filter(Boolean)
    // A line of dashes or stars is a rule, and says nothing.
    if (cells.length === 0 || /^[-_=*~\s]+$/.test(cells.join(''))) continue
    lines.push({ cells: cells.length > MOST_CELLS ? [cells.join(' ')] : cells })
    if (lines.length === MOST_LINES) break
  }
  return lines
}

/**
 * The lines as plain text, for the code that looks for the total. An email in
 * plain text, or laid out in boxes, often has a label on one line and its
 * amount on the next; those are put together.
 */
export function textOfLines(lines: EmailLine[]): string {
  const out: string[] = []
  let label = false
  for (const { cells } of lines) {
    const line = cells.join(' ')
    const amount = cells.length === 1 && ONLY_AMOUNT.test(line) && /\d/.test(line)
    if (amount && label) out[out.length - 1] += ` ${line}`
    else out.push(line)
    label = !amount && cells.length === 1 && line.length <= 40 && !/\d/.test(line)
  }
  return out.join('\n')
}
