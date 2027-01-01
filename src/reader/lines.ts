/**
 * The steps of reading a photo that are plain arithmetic: finding the strips
 * of text in the detector's map, cutting each one out level, turning the
 * recogniser's scores into letters, and putting the strips back into the rows
 * they were printed in. The two networks run in worker.ts.
 */

/** A picture as a canvas gives it: four bytes a pixel. */
export interface Picture {
  data: Uint8ClampedArray
  width: number
  height: number
}

/** A strip of text: its middle, its direction, and its size along and across that direction. */
export interface Strip {
  x: number
  y: number
  /** Unit vector along the line of text, left to right. */
  ux: number
  uy: number
  width: number
  height: number
}

/** A strip and what it says, with the recogniser's confidence from 0 to 1. */
export interface ReadStrip extends Strip {
  text: string
  score: number
}

/** The detector works on sides that are a multiple of this. */
const DETECT_STEP = 32

/** The size the detector sees a picture at: no side over `maxSide`, in whole steps. */
export function detectSize(width: number, height: number, maxSide: number): { width: number; height: number } {
  const scale = Math.min(1, maxSide / Math.max(width, height))
  const fit = (side: number) => Math.max(DETECT_STEP, Math.round((side * scale) / DETECT_STEP) * DETECT_STEP)
  return { width: fit(width), height: fit(height) }
}

/** One sample of a channel between four pixels; outside the picture, its nearest edge. */
function sample({ data, width, height }: Picture, x: number, y: number, channel: number): number {
  const cx = Math.min(width - 1, Math.max(0, x))
  const cy = Math.min(height - 1, Math.max(0, y))
  const x0 = Math.floor(cx)
  const y0 = Math.floor(cy)
  const right = x0 + 1 < width ? 4 : 0
  const down = y0 + 1 < height ? width * 4 : 0
  const fx = cx - x0
  const fy = cy - y0
  const i = (y0 * width + x0) * 4 + channel
  const top = data[i] + (data[i + right] - data[i]) * fx
  const bottom = data[i + down] + (data[i + down + right] - data[i + down]) * fx
  return top + (bottom - top) * fy
}

// What the detector was trained on: blue, green, red, less these means and
// over these spreads.
const MEAN = [0.485, 0.456, 0.406]
const SPREAD = [0.229, 0.224, 0.225]

/** The picture as the detector takes it: three planes, blue first. */
export function detectInput(picture: Picture, width: number, height: number): Float32Array {
  const out = new Float32Array(3 * width * height)
  const sx = picture.width / width
  const sy = picture.height / height
  for (let plane = 0; plane < 3; plane++) {
    let o = plane * width * height
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const value = sample(picture, (x + 0.5) * sx - 0.5, (y + 0.5) * sy - 0.5, 2 - plane) / 255
        out[o++] = (value - MEAN[plane]) / SPREAD[plane]
      }
    }
  }
  return out
}

// The detector's own settings (its inference.yml): a pixel is text above TEXT,
// a strip is kept when its pixels average SURE, and the map marks the core of
// each strip, which is grown by GROW times its area over its outline.
const TEXT = 0.2
const SURE = 0.45
const GROW = 1.4
const MIN_SIDE = 3

interface Point {
  x: number
  y: number
}

/** The corners of the smallest outline around points already sorted by x, then y. */
function hull(points: Point[]): Point[] {
  const half = (list: Point[]) => {
    const out: Point[] = []
    for (const p of list) {
      while (out.length > 1) {
        const a = out[out.length - 2]
        const b = out[out.length - 1]
        if ((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x) > 0) break
        out.pop()
      }
      out.push(p)
    }
    out.pop()
    return out
  }
  return [...half(points), ...half([...points].reverse())]
}

/** The smallest rectangle, at any angle, around an outline. Its `width` runs the way text most likely does. */
export function tightRectangle(outline: Point[]): Strip {
  let best: Strip | null = null
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i]
    const b = outline[(i + 1) % outline.length]
    const length = Math.hypot(b.x - a.x, b.y - a.y)
    if (!length) continue
    const ux = (b.x - a.x) / length
    const uy = (b.y - a.y) / length
    let [minU, maxU, minV, maxV] = [Infinity, -Infinity, Infinity, -Infinity]
    for (const p of outline) {
      const u = p.x * ux + p.y * uy
      const v = p.y * ux - p.x * uy
      minU = Math.min(minU, u)
      maxU = Math.max(maxU, u)
      minV = Math.min(minV, v)
      maxV = Math.max(maxV, v)
    }
    const width = maxU - minU
    const height = maxV - minV
    if (best && width * height >= best.width * best.height) continue
    const u = (minU + maxU) / 2
    const v = (minV + maxV) / 2
    best = { x: u * ux - v * uy, y: u * uy + v * ux, ux, uy, width, height }
  }
  const only = outline[0] ?? { x: 0, y: 0 }
  return upright(best ?? { ...only, ux: 1, uy: 0, width: 0, height: 0 })
}

/** The same rectangle with its direction nearest to left-to-right; a strip much taller than wide reads upwards or down. */
function upright(strip: Strip): Strip {
  let { ux, uy, width, height } = strip
  if (Math.abs(uy) > Math.abs(ux)) {
    ;[ux, uy] = [-uy, ux]
    ;[width, height] = [height, width]
  }
  if (ux < 0) {
    ux = -ux
    uy = -uy
  }
  return { ...strip, ux, uy, width, height }
}

/** The strips of text in the detector's map, in the picture's own pixels. */
export function findStrips(map: Float32Array, width: number, height: number, picture: { width: number; height: number }): Strip[] {
  const seen = new Uint8Array(width * height)
  const sx = picture.width / width
  const sy = picture.height / height
  const strips: Strip[] = []
  const stack: number[] = []
  for (let start = 0; start < map.length; start++) {
    if (seen[start] || map[start] <= TEXT) continue
    seen[start] = 1
    stack.push(start)
    let sum = 0
    let count = 0
    // The leftmost and rightmost pixel of each row are all an outline needs.
    const rows = new Map<number, [number, number]>()
    while (stack.length) {
      const i = stack.pop()!
      sum += map[i]
      count++
      const x = i % width
      const y = (i - x) / width
      const row = rows.get(y)
      if (!row) rows.set(y, [x, x])
      else if (x < row[0]) row[0] = x
      else if (x > row[1]) row[1] = x
      for (let dy = -1; dy <= 1; dy++) {
        if (y + dy < 0 || y + dy >= height) continue
        for (let dx = -1; dx <= 1; dx++) {
          if (x + dx < 0 || x + dx >= width) continue
          const j = i + dy * width + dx
          if (seen[j] || map[j] <= TEXT) continue
          seen[j] = 1
          stack.push(j)
        }
      }
    }
    if (sum / count < SURE) continue
    const points: Point[] = []
    for (const [y, [left, right]] of rows) {
      // Pixels are squares: their far corners count too. Scaled first, since
      // the map may be squeezed more one way than the other.
      for (const x of [left, right + 1]) points.push({ x: x * sx, y: y * sy }, { x: x * sx, y: (y + 1) * sy })
    }
    points.sort((a, b) => a.x - b.x || a.y - b.y)
    const core = tightRectangle(hull(points))
    if (Math.min(core.width / sx, core.height / sy) < MIN_SIDE) continue
    const grow = (core.width * core.height * GROW) / (2 * (core.width + core.height))
    strips.push({ ...core, width: core.width + 2 * grow, height: core.height + 2 * grow })
  }
  return strips
}

/** The recogniser reads strips of this height. */
export const READ_HEIGHT = 48
const MIN_READ_WIDTH = 48
const MAX_READ_WIDTH = 3200

/** A strip cut out of the picture, level and at the recogniser's height: three planes, blue first. */
export function readInput(picture: Picture, strip: Strip): { data: Float32Array; width: number } {
  let { ux, uy, width, height } = strip
  // Print running up or down the page: turn it to run left to right.
  if (height > width * 1.5) {
    ;[ux, uy] = [-uy, ux]
    ;[width, height] = [height, width]
  }
  const out = Math.min(MAX_READ_WIDTH, Math.max(MIN_READ_WIDTH, Math.ceil((READ_HEIGHT * width) / height)))
  // A strip narrower than the least width keeps its shape and gets blank on the right.
  const inked = Math.min(out, Math.max(1, Math.round((READ_HEIGHT * width) / height)))
  const data = new Float32Array(3 * READ_HEIGHT * out)
  const stepU = width / inked
  const stepV = height / READ_HEIGHT
  // A strip much larger than it is read at is averaged, not skipped through.
  const taps = Math.min(4, Math.max(1, Math.round(stepV)))
  for (let y = 0; y < READ_HEIGHT; y++) {
    for (let x = 0; x < inked; x++) {
      for (let plane = 0; plane < 3; plane++) {
        let sum = 0
        for (let a = 0; a < taps; a++) {
          for (let b = 0; b < taps; b++) {
            const u = (x + (a + 0.5) / taps) * stepU - width / 2
            const v = (y + (b + 0.5) / taps) * stepV - height / 2
            sum += sample(picture, strip.x + u * ux - v * uy - 0.5, strip.y + u * uy + v * ux - 0.5, 2 - plane)
          }
        }
        data[(plane * READ_HEIGHT + y) * out + x] = sum / (taps * taps) / 127.5 - 1
      }
    }
  }
  return { data, width: out }
}

/**
 * The letters in the recogniser's scores: one row of scores for each step
 * along the strip, the likeliest letter of each, with repeats and the blank
 * between letters (the first score) dropped. The last score is the space.
 */
export function lettersIn(scores: Float32Array, steps: number, letters: string[]): { text: string; score: number } {
  const classes = scores.length / steps
  let text = ''
  let sum = 0
  let count = 0
  let last = 0
  for (let step = 0; step < steps; step++) {
    let best = 0
    let top = -Infinity
    for (let c = 0, i = step * classes; c < classes; c++, i++) {
      if (scores[i] > top) {
        top = scores[i]
        best = c
      }
    }
    if (best && best !== last) {
      text += letters[best - 1] ?? ' '
      sum += top
      count++
    }
    last = best
  }
  return { text: text.trim(), score: count ? sum / count : 0 }
}

/** The strips as the rows they were printed in, each left to right, allowing for a tilted photo. */
export function inRows(strips: ReadStrip[]): ReadStrip[][] {
  // Long strips say how far the page leans; short ones are too rough.
  const leans = strips.filter((s) => s.width > 3 * s.height).map((s) => s.uy / s.ux).sort((a, b) => a - b)
  const lean = leans.length ? leans[leans.length >> 1] : 0
  const level = (s: Strip) => s.y - lean * s.x
  const rows: { y: number; height: number; strips: ReadStrip[] }[] = []
  for (const strip of [...strips].sort((a, b) => level(a) - level(b))) {
    const row = rows[rows.length - 1]
    if (row && level(strip) - row.y < 0.5 * Math.min(strip.height, row.height)) row.strips.push(strip)
    else rows.push({ y: level(strip), height: strip.height, strips: [strip] })
  }
  return rows.map((row) => row.strips.sort((a, b) => a.x - a.width / 2 - (b.x - b.width / 2)))
}
