import type { jsPDF } from 'jspdf'

/**
 * Turn the page around for a language that runs from right to left: from here
 * on, what is placed some way from the left edge goes that far from the right
 * one, and text lines up on the other side. Only where things go changes, so
 * letters and photos are not mirrored themselves.
 *
 * It covers the calls pdf.ts makes. Another kind of shape needs adding here.
 */
export function mirrorPage(doc: jsPDF): void {
  const width = doc.internal.pageSize.getWidth()
  const target = doc as unknown as Record<string, (...args: never[]) => unknown>
  const native = (name: string) => target[name].bind(doc) as (...args: unknown[]) => unknown

  const text = native('text')
  target.text = (content: string | string[], x: number, y: number, options: { align?: string } = {}) => {
    const align = { left: 'right', right: 'left' }[options.align ?? 'left'] ?? options.align
    return text(content, width - x, y, { ...options, align })
  }
  for (const shape of ['rect', 'roundedRect']) {
    const draw = native(shape)
    target[shape] = (x: number, y: number, w: number, ...rest: unknown[]) => draw(width - x - w, y, w, ...rest)
  }
  const line = native('line')
  target.line = (x1: number, y1: number, x2: number, y2: number) => line(width - x1, y1, width - x2, y2)
  const circle = native('circle')
  target.circle = (x: number, ...rest: unknown[]) => circle(width - x, ...rest)
  const addImage = native('addImage')
  target.addImage = (data: unknown, format: string, x: number, y: number, w: number, ...rest: unknown[]) =>
    addImage(data, format, width - x - w, y, w, ...rest)
}
