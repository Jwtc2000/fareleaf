import { loadBitmap } from './image'

/** A person's own logo, printed on PDFs in place of Fareleaf's. Kept in the profile. */
export interface OwnLogo {
  /** A small PNG, as a data URL. */
  image: string
  width: number
  height: number
  /** A pale logo with nothing behind it, made for dark backgrounds. */
  light?: true
}

/** Sharp at the size it is printed, and no larger. */
const MAX_W = 720
const MAX_H = 240
/** Room in the browser's small storage, which the rest of the profile shares. */
export const MAX_LOGO_LENGTH = 400_000
const PNG_URL = /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/

/** What can be used of a stored or restored logo; undefined when that is nothing. */
export function cleanOwnLogo(v: unknown): OwnLogo | undefined {
  if (!v || typeof v !== 'object') return undefined
  const { image, width, height, light } = v as Record<string, unknown>
  const size = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= MAX_W
  if (typeof image !== 'string' || image.length > MAX_LOGO_LENGTH || !PNG_URL.test(image)) return undefined
  if (!size(width) || !size(height)) return undefined
  return { image, width, height, ...(light === true ? { light: true } : {}) }
}

type Pixels = Pick<ImageData, 'data' | 'width' | 'height'>

/** The part of a picture that isn't empty or white border, or null when all of it is. */
export function inkBox({ data, width, height }: Pixels): { x: number; y: number; w: number; h: number } | null {
  const solid = !seeThrough({ data, width, height })
  let [left, top, right, bottom] = [width, height, -1, -1]
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      // White is only a border when it is solid: a white logo on nothing is the logo.
      if (data[i + 3] < 16) continue
      if (solid && data[i] > 244 && data[i + 1] > 244 && data[i + 2] > 244) continue
      if (x < left) left = x
      if (x > right) right = x
      if (y < top) top = y
      if (y > bottom) bottom = y
    }
  }
  return right < 0 ? null : { x: left, y: top, w: right - left + 1, h: bottom - top + 1 }
}

/** Whether the picture has nothing behind it, going by its corners. */
function seeThrough({ data, width, height }: Pixels): boolean {
  return [0, width - 1, (height - 1) * width, height * width - 1].some((i) => data[i * 4 + 3] < 16)
}

/** Whether what there is of the picture is too pale for white paper. */
export function isLight({ data }: Pixels): boolean {
  let [sum, weight] = [0, 0]
  for (let i = 0; i < data.length; i += 4) {
    sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) * data[i + 3]
    weight += data[i + 3]
  }
  return weight > 0 && sum / weight > 185
}

/** Read a picture someone picked into a logo small enough to keep. Throws when it can't be read or is empty. */
export async function readOwnLogo(file: Blob): Promise<OwnLogo> {
  const bitmap = await loadBitmap(file)
  const drawing = file.type === 'image/svg+xml'
  // An SVG need not say how large it is.
  const from = { w: bitmap.width || MAX_W, h: bitmap.height || MAX_H }
  const fit = Math.min(MAX_W / from.w, MAX_H / from.h)
  // Measured with room to spare, so that what is left after the border is cut still prints sharply.
  const first = Math.min(drawing ? Infinity : 1, fit * 2)
  const canvas = document.createElement('canvas')
  const paint = (width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
    canvas.width = Math.max(1, Math.round(width))
    canvas.height = Math.max(1, Math.round(height))
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) throw new Error('No 2D canvas available')
    ctx.imageSmoothingQuality = 'high'
    draw(ctx)
    return ctx.getImageData(0, 0, canvas.width, canvas.height)
  }
  try {
    const whole = { w: from.w * first, h: from.h * first }
    const pixels = paint(whole.w, whole.h, (ctx) => ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height))
    const box = inkBox(pixels)
    if (!box) throw new Error('The picture is empty')
    const back = { x: from.w / pixels.width, y: from.h / pixels.height }
    let scale = Math.min(1, MAX_W / box.w, MAX_H / box.h)
    for (let tries = 0; tries < 8; tries++, scale *= 0.75) {
      const cut = paint(box.w * scale, box.h * scale, (ctx) =>
        ctx.drawImage(bitmap, -box.x * scale, -box.y * scale, from.w * (scale / back.x), from.h * (scale / back.y)),
      )
      const image = canvas.toDataURL('image/png')
      const logo = cleanOwnLogo({ image, width: canvas.width, height: canvas.height, light: seeThrough(pixels) && isLight(cut) })
      if (logo) return logo
    }
    throw new Error('The picture could not be made small enough')
  } finally {
    if ('close' in bitmap) bitmap.close()
    canvas.width = 0
    canvas.height = 0
  }
}

/**
 * Where a logo goes at the top right of the page, whose text ends at `right`.
 * It gets a panel behind it when it would not show: white on a scene, or, for a
 * pale logo on white paper, in the theme's colour.
 */
export function placeOwnLogo(logo: OwnLogo, right: number, onScene: boolean, zoom = 1) {
  const panel = onScene !== (logo.light === true)
  const pad = panel ? 6 * zoom : 0
  const scale = Math.min((128 * zoom - 2 * pad) / logo.width, (36 * zoom - 2 * pad) / logo.height)
  const w = logo.width * scale
  const h = logo.height * scale
  const middle = onScene ? 28 : 35
  const x = right - pad - w
  const y = Math.max(pad + 4, middle - h / 2)
  return { x, y, w, h, panel: panel ? { x: x - pad, y: y - pad, w: w + 2 * pad, h: h + 2 * pad, white: onScene } : null }
}
