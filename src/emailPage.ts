import { encodeJpeg } from './image'
import { isRightToLeft, wrapLine } from './pdfText'
import type { EmailLine } from './emailText'

/**
 * An email drawn as receipt pages. A browser can't turn a web page into a
 * picture in a way that works in Safari, and the sender's own layout needs
 * pictures from the internet, which this app doesn't load. So the text is set
 * plainly, with its columns kept.
 *
 * In English, like the report it ends up in.
 */
const WIDTH = 1300
// The height photos and PDF pages are kept within (image.ts).
const HEIGHT = 1800
const MARGIN = 80
const SIZE = 27
const LARGE = 40
const SMALL = 22
const MOST_PAGES = 10
const FONT = `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`

const NOTE = 'Text of an email, set out by Fareleaf. Its pictures are left out.'
const CUT = 'The rest of this email is left out.'

interface Drawn {
  height: number
  paint: (ctx: CanvasRenderingContext2D, y: number) => void
}

export interface EmailHeading {
  from?: string
  sent?: string
  subject?: string
  attached?: string
}

export async function drawEmail(heading: EmailHeading, lines: EmailLine[]): Promise<Blob[]> {
  const measure = document.createElement('canvas').getContext('2d')
  if (!measure) throw new Error('No 2D canvas available')

  const text = (words: string, size: number, color: string, bold = false): Drawn[] => {
    const font = `${bold ? 'bold ' : ''}${size}px ${FONT}`
    measure.font = font
    const rtl = isRightToLeft(words)
    return wrapLine(words, WIDTH - 2 * MARGIN, (s) => measure.measureText(s).width).map((line) => ({
      height: Math.round(size * 1.45),
      paint: (ctx, y) => {
        ctx.font = font
        ctx.fillStyle = color
        ctx.direction = rtl ? 'rtl' : 'ltr'
        ctx.textAlign = rtl ? 'right' : 'left'
        ctx.fillText(line, rtl ? WIDTH - MARGIN : MARGIN, y + size)
      },
    }))
  }
  const gap = (height: number): Drawn => ({ height, paint: () => {} })
  const rule: Drawn = {
    height: 30,
    paint: (ctx, y) => {
      ctx.fillStyle = '#cccccc'
      ctx.fillRect(MARGIN, y + 14, WIDTH - 2 * MARGIN, 2)
    },
  }

  /** Columns on one line: the last against the far edge, the others sharing the rest. */
  const columns = (line: EmailLine): Drawn[] => {
    const size = line.large ? LARGE : SIZE
    const font = `${line.bold ? 'bold ' : ''}${size}px ${FONT}`
    measure.font = font
    const space = 24
    const widths = line.cells.map((c) => measure.measureText(c).width)
    const last = widths[widths.length - 1]
    const others = line.cells.length - 1
    const share = (WIDTH - 2 * MARGIN - last) / others
    // Too wide to sit side by side: one under another.
    if (widths.slice(0, -1).some((w) => w + space > share)) return line.cells.flatMap((c) => text(c, size, '#111111', line.bold))
    const rtl = isRightToLeft(line.cells[0])
    return [
      {
        height: Math.round(size * 1.45),
        paint: (ctx, y) => {
          ctx.font = font
          ctx.fillStyle = '#111111'
          ctx.direction = rtl ? 'rtl' : 'ltr'
          line.cells.forEach((cell, i) => {
            const fromStart = i === others ? WIDTH - MARGIN : MARGIN + i * share
            ctx.textAlign = (i === others) === rtl ? 'left' : 'right'
            ctx.fillText(cell, rtl ? WIDTH - fromStart : fromStart, y + size)
          })
        },
      },
    ]
  }

  const all: Drawn[] = [
    ...text(NOTE, SMALL, '#666666'),
    gap(14),
    ...(heading.from ? text(`From: ${heading.from}`, SMALL, '#333333') : []),
    ...(heading.sent ? text(`Sent: ${heading.sent}`, SMALL, '#333333') : []),
    ...(heading.subject ? text(`Subject: ${heading.subject}`, SMALL, '#333333', true) : []),
    ...(heading.attached ? text(`Attached: ${heading.attached}`, SMALL, '#333333') : []),
    rule,
  ]
  for (const line of lines) {
    all.push(...(line.cells.length > 1 ? columns(line) : text(line.cells[0], line.large ? LARGE : SIZE, '#111111', line.bold)), gap(8))
  }

  const pages: Drawn[][] = [[]]
  let used = 0
  const room = HEIGHT - 2 * MARGIN
  for (const piece of all) {
    if (used + piece.height > room) {
      if (pages.length === MOST_PAGES) {
        const cut = text(CUT, SMALL, '#666666')
        const page = pages[MOST_PAGES - 1]
        while (used + cut[0].height > room) used -= page.pop()!.height
        page.push(...cut)
        break
      }
      pages.push([])
      used = 0
    }
    pages[pages.length - 1].push(piece)
    used += piece.height
  }

  const blobs: Blob[] = []
  for (const page of pages) {
    const canvas = document.createElement('canvas')
    canvas.width = WIDTH
    // A short one is a short page, not a mostly empty one.
    canvas.height = pages.length > 1 ? HEIGHT : Math.min(HEIGHT, 2 * MARGIN + page.reduce((h, p) => h + p.height, 0))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('No 2D canvas available')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    let y = MARGIN
    for (const piece of page) {
      piece.paint(ctx, y)
      y += piece.height
    }
    blobs.push(await encodeJpeg(canvas, 0.85))
  }
  return blobs
}
