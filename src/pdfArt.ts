import type { jsPDF } from 'jspdf'
import type { Rgb } from './colors'
import { tracePath } from './pdfLogo'

/**
 * The scenes of the nature themes: one across the top of the first page, things
 * adrift in the side margins, and a strip of land or water at the foot of every
 * page. Receipts, figures and the table are never drawn over: the scene at the
 * top has its own room, and the rest keeps to the margins and is pale where the
 * page's footer is written on it.
 *
 * Everything is a list of paths in points, so that the menu can show the same
 * drawing as an SVG, and the same page comes out the same every time.
 */
export type SceneId = 'forest' | 'ocean' | 'autumn' | 'blossom' | 'lavender'

export interface Shape {
  /** Made of absolute M, L, C and Z commands, as tracePath reads them. */
  path: string
  fill?: Rgb
  stroke?: Rgb
  width?: number
}

/**
 * How tall the scene at the top of the first page is. It ends above the box
 * with the total, where that is without a scene, so a scene takes no room.
 */
export const BANNER_H = 106
/** Scenes are drawn this tall, and then made smaller to fit. */
export const DRAWN_H = 146
/** What is written in the scene, and the logo in it. */
export const ON_SCENE: Rgb = [255, 255, 255]

const WHITE: Rgb = [255, 255, 255]
const hex = (code: string): Rgb => [0, 2, 4].map((i) => parseInt(code.slice(i, i + 2), 16)) as Rgb
export const mix = (a: Rgb, b: Rgb, share: number): Rgb => a.map((v, i) => Math.round(v + (b[i] - v) * share)) as Rgb

interface Scene {
  /** The sky from its top to where the land starts: dark enough for white text all the way. */
  sky: [Rgb, Rgb]
  /** The sun or the moon. */
  disc: Rgb
  /** Land or water, from the farthest to the nearest. */
  ground: [Rgb, Rgb, Rgb]
  /** What flies or falls, over the scene. */
  bright: Rgb[]
  /** The same in the margins, over white paper. */
  adrift: Rgb[]
}

export const SCENES: Record<SceneId, Scene> = {
  forest: {
    sky: [hex('0c3b2e'), hex('2a6b4f')],
    disc: hex('f3e3a3'),
    ground: [hex('3f8363'), hex('1f5a41'), hex('0f3d2c')],
    bright: [hex('a8d86e'), hex('d9e86a'), hex('7cc47f'), hex('f0c95a')],
    adrift: [hex('7fb56a'), hex('b9cc5c'), hex('4f9468'), hex('dcb750')],
  },
  ocean: {
    sky: [hex('0a2c4d'), hex('1f6a8c')],
    disc: hex('ffe3b0'),
    ground: [hex('3a93ad'), hex('1c6a8f'), hex('0e4568')],
    bright: [hex('ffffff'), hex('cdeef5'), hex('ffd58a'), hex('9fdbe6')],
    adrift: [hex('5fb3c8'), hex('f0a765'), hex('3b88ab'), hex('8ccfda')],
  },
  autumn: {
    sky: [hex('5a1f14'), hex('a8481a')],
    disc: hex('ffd98a'),
    ground: [hex('c8692a'), hex('8c3d16'), hex('552310')],
    bright: [hex('ffb43c'), hex('ff8a3a'), hex('f4d35e'), hex('e8603a')],
    adrift: [hex('e0922f'), hex('cf6a2c'), hex('dcb23f'), hex('b9482a')],
  },
  blossom: {
    sky: [hex('5d2350'), hex('a8507c')],
    disc: hex('ffe9dc'),
    ground: [hex('c97fa4'), hex('9a4f7f'), hex('6a2f5d')],
    bright: [hex('ffd3e4'), hex('ffb3d0'), hex('ffffff'), hex('ff94bd')],
    adrift: [hex('f2a5c4'), hex('ee8cb3'), hex('f7c3d8'), hex('d977a1')],
  },
  lavender: {
    sky: [hex('33265f'), hex('7a5da6')],
    disc: hex('ffdfa6'),
    ground: [hex('9a84c6'), hex('6c539f'), hex('43327a')],
    bright: [hex('ffe08a'), hex('ffffff'), hex('e3c8ff'), hex('ffb9d2')],
    adrift: [hex('a88fd6'), hex('e9b64f'), hex('8a70c0'), hex('d99ac4')],
  },
}

/** The strip at the foot of a page, pale enough for the footer's small type. */
export function footColors(id: SceneId): [Rgb, Rgb] {
  const [far, near] = SCENES[id].ground
  return [mix(far, WHITE, 0.85), mix(near, WHITE, 0.82)]
}

// ---------- Drawing ----------

const n = (v: number) => String(Math.round(v * 100) / 100)

/** A path of absolute commands, turned by `turn` degrees, scaled and moved. */
function put(path: string, x: number, y: number, size: number, turn = 0, stretch = 1): string {
  const cos = Math.cos((turn * Math.PI) / 180)
  const sin = Math.sin((turn * Math.PI) / 180)
  return path.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, a: string, b: string) => {
    const px = Number(a) * size * stretch
    const py = Number(b) * size
    return `${n(x + px * cos - py * sin)} ${n(y + px * sin + py * cos)}`
  })
}

/** The same numbers every time, between 0 and 1. */
function dice(seed: number): () => number {
  let s = seed * 7919 + 17
  return () => {
    s = (s * 48271) % 2147483647
    return s / 2147483647
  }
}

/** Land under a smooth line through these points, down to `bottom`. */
function ridge(points: [number, number][], bottom: number): string {
  let path = `M${n(points[0][0])} ${n(bottom)}L${n(points[0][0])} ${n(points[0][1])}`
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    const mid = n((x0 + x1) / 2)
    path += `C${mid} ${n(y0)} ${mid} ${n(y1)} ${n(x1)} ${n(y1)}`
  }
  return `${path}L${n(points[points.length - 1][0])} ${n(bottom)}Z`
}

/** A sea whose waves lean and curl over, down to `bottom`. */
function waves(w: number, y: number, height: number, length: number, shift: number, bottom: number): string {
  let path = `M${n(-length)} ${n(bottom)}L${n(-length - shift)} ${n(y)}`
  for (let x = -length - shift; x < w + length; x += length) {
    path +=
      `C${n(x + length * 0.35)} ${n(y)} ${n(x + length * 0.5)} ${n(y - height)} ${n(x + length * 0.78)} ${n(y - height)}` +
      `C${n(x + length * 0.96)} ${n(y - height)} ${n(x + length * 1.02)} ${n(y - height * 0.5)} ${n(x + length * 0.9)} ${n(y - height * 0.42)}` +
      `C${n(x + length * 0.84)} ${n(y - height * 0.1)} ${n(x + length * 0.92)} ${n(y)} ${n(x + length)} ${n(y)}`
  }
  return `${path}L${n(w + length * 2)} ${n(bottom)}Z`
}

// Each about one unit across, around 0,0.
const DISC = 'M0.5 0C0.5 0.276 0.276 0.5 0 0.5C-0.276 0.5 -0.5 0.276 -0.5 0C-0.5 -0.276 -0.276 -0.5 0 -0.5C0.276 -0.5 0.5 -0.276 0.5 0Z'
const LEAF = 'M-0.5 0C-0.3 -0.34 0.16 -0.34 0.5 0.02C0.14 0.3 -0.26 0.3 -0.5 0Z'
const LEAF_VEIN = 'M-0.7 0.06C-0.4 -0.02 0 -0.02 0.34 0.01'
const PETAL = 'M0 0.5C-0.4 0.2 -0.44 -0.3 -0.16 -0.5L0 -0.36L0.16 -0.5C0.44 -0.3 0.4 0.2 0 0.5Z'
const GULL = 'M-0.5 -0.08C-0.36 -0.3 -0.12 -0.24 0 0.05C0.12 -0.24 0.36 -0.3 0.5 -0.08'
const WIND = 'M0 0C0.3 -0.12 0.55 -0.02 0.8 -0.02C1 -0.02 1.06 -0.2 0.94 -0.24C0.84 -0.27 0.8 -0.16 0.88 -0.13'
const FISH = 'M-0.5 0C-0.24 -0.26 0.12 -0.24 0.3 -0.03L0.52 -0.2C0.48 -0.06 0.48 0.06 0.52 0.2L0.3 0.03C0.12 0.24 -0.24 0.26 -0.5 0Z'
const WINGS = 'M0 0.02C-0.06 -0.4 -0.5 -0.48 -0.5 -0.2C-0.5 0 -0.2 0.06 0 0.04C-0.3 0.06 -0.4 0.3 -0.24 0.38C-0.1 0.44 0 0.2 0 0.06C0 0.2 0.1 0.44 0.24 0.38C0.4 0.3 0.3 0.06 0 0.04C0.2 0.06 0.5 0 0.5 -0.2C0.5 -0.48 0.06 -0.4 0 0.02Z'
const SAIL = 'M-0.04 -0.9L-0.04 -0.1L-0.5 -0.1C-0.34 -0.3 -0.14 -0.6 -0.04 -0.9Z'
const JIB = 'M0.04 -0.8C0.24 -0.56 0.38 -0.32 0.42 -0.1L0.04 -0.1Z'
const HULL = 'M-0.56 0L0.56 0C0.46 0.16 0.36 0.22 0.26 0.22L-0.34 0.22C-0.46 0.2 -0.52 0.1 -0.56 0Z'

const both = (half: [number, number][]) =>
  `M${[...half, ...half.map(([x, y]): [number, number] => [-x, y]).reverse()].map(([x, y]) => `${x} ${y}`).join('L')}Z`
/** A maple leaf, its stem down. */
const MAPLE = both([[0, -0.52], [0.09, -0.32], [0.2, -0.37], [0.16, -0.1], [0.31, -0.25], [0.35, -0.16], [0.51, -0.18], [0.45, -0.04], [0.52, 0.03], [0.25, 0.2], [0.28, 0.28], [0.02, 0.25], [0.02, 0.52]])
/** A pine standing on 0,0, one unit tall. */
const PINE = both([[0, -1], [0.13, -0.7], [0.07, -0.72], [0.2, -0.42], [0.1, -0.44], [0.27, -0.08], [0.03, -0.1], [0.03, 0.05]])

function leaf(x: number, y: number, size: number, turn: number, color: Rgb, vein: Rgb): Shape[] {
  return [
    { path: put(LEAF, x, y, size, turn), fill: color },
    { path: put(LEAF_VEIN, x, y, size, turn), stroke: vein, width: Math.max(0.5, size * 0.05) },
  ]
}

function flower(x: number, y: number, size: number, turn: number, color: Rgb, heart: Rgb): Shape[] {
  const petals = [0, 72, 144, 216, 288].map((a) => {
    const at = ((a + turn) * Math.PI) / 180
    return put(PETAL, x + Math.sin(at) * size * 0.27, y - Math.cos(at) * size * 0.27, size * 0.5, a + turn, 1.15)
  })
  return [
    { path: petals.join(''), fill: color },
    { path: put(DISC, x, y, size * 0.2), fill: heart },
  ]
}

/** A stalk of lavender standing on x,y and leaning by `lean` points at its top. */
function stalk(x: number, y: number, tall: number, lean: number, stem: Rgb, bloom: Rgb): Shape[] {
  const florets: string[] = []
  for (let i = 0; i < 7; i++) {
    const up = 0.5 + i * 0.075
    const cx = x + lean * up * up
    const cy = y - tall * up
    const size = tall * (0.15 - i * 0.011)
    florets.push(put(LEAF, cx - size * 0.4, cy, size, 215), put(LEAF, cx + size * 0.4, cy, size, -35))
  }
  return [
    { path: `M${n(x)} ${n(y)}C${n(x)} ${n(y - tall * 0.4)} ${n(x + lean * 0.4)} ${n(y - tall * 0.7)} ${n(x + lean)} ${n(y - tall)}`, stroke: stem, width: Math.max(0.7, tall * 0.02) },
    { path: florets.join(''), fill: bloom },
  ]
}

/** What one scene sends through the air, or through the water. */
function drifter(id: SceneId, x: number, y: number, size: number, turn: number, color: Rgb, under: Rgb): Shape[] {
  switch (id) {
    case 'forest':
      return leaf(x, y, size * 1.15, turn, color, mix(color, under, 0.45))
    case 'autumn':
      return [{ path: put(MAPLE, x, y, size * 1.2, turn), fill: color }]
    case 'blossom':
      return [{ path: put(PETAL, x, y, size * 0.8, turn), fill: color }]
    case 'ocean':
      return [{ path: put(DISC, x, y, size * 0.6), stroke: color, width: Math.max(0.6, size * 0.07) }]
    case 'lavender':
      return [{ path: put(WINGS, x, y, size * 1.25, (turn % 50) - 25), fill: color }]
  }
}

/** The scene at the top of the first page, `w` points wide and BANNER_H tall. */
export function bannerArt(id: SceneId, w: number): Shape[] {
  // Roots and the sun reach below the scene. Paper covers them.
  const scale = BANNER_H / DRAWN_H
  const fitted = sceneArt(id, w / scale).map(({ path, width, ...colors }) => ({
    ...colors,
    path: put(path, 0, 0, scale),
    ...(width ? { width: width * scale } : {}),
  }))
  return [...fitted, { path: `M0 ${BANNER_H}L${n(w)} ${BANNER_H}L${n(w)} ${BANNER_H + 20}L0 ${BANNER_H + 20}Z`, fill: WHITE }]
}

/**
 * The scene for the foot of a cover in the app, with a report's name and total
 * above it: nothing flies over where they are written.
 */
export function coverArt(id: SceneId, w: number): Shape[] {
  return sceneArt(id, w, true)
}

/** What flies in a scene, scattered over a space of any size, clear of the middle. */
export function driftArt(id: SceneId, w: number, h: number): Shape[] {
  const { sky, bright } = SCENES[id]
  const roll = dice(id.length * 17 + 5)
  const at: [number, number, number][] = [
    [0.1, 0.15, 24], [0.24, 0.07, 17], [0.63, 0.05, 15], [0.83, 0.1, 25], [0.92, 0.26, 19], [0.06, 0.33, 19], [0.9, 0.44, 16], [0.11, 0.5, 17],
  ]
  return at.flatMap(([x, y, size], i) => drifter(id, w * x, h * y, size, roll() * 360, bright[i % bright.length], sky[0]))
}

function sceneArt(id: SceneId, w: number, cover = false): Shape[] {
  const { sky, disc, ground, bright } = SCENES[id]
  const roll = dice(id.length * 31 + id.charCodeAt(0))
  const shapes: Shape[] = []
  const H = DRAWN_H
  // Each band runs on to the bottom, under the next, so no seam shows between them.
  const BANDS = 24
  for (let i = 0; i < BANDS; i++) {
    const top = (i * H) / BANDS
    shapes.push({ path: `M0 ${n(top)}L${n(w)} ${n(top)}L${n(w)} ${H}L0 ${H}Z`, fill: mix(sky[0], sky[1], i / (BANDS - 1)) })
  }
  const sunX = w * 0.665
  const halo = (size: number, share: number) =>
    shapes.push({ path: put(DISC, sunX, 92, size), fill: mix(sky[1], disc, share) })
  halo(128, 0.1)
  halo(96, 0.24)
  halo(66, 1)
  const breeze = (x: number, y: number, size: number, turn = 0) =>
    shapes.push({ path: put(WIND, x, y, size, turn), stroke: mix(sky[1], WHITE, 0.45), width: 1.1 })

  if (id === 'ocean') {
    shapes.push({ path: waves(w, 116, 11, 74, 20, H), fill: ground[0] })
    const bx = w * 0.86
    shapes.push(
      { path: put(SAIL, bx, 106, 44, -5), fill: WHITE },
      { path: put(JIB, bx, 106, 44, -5), fill: bright[2] },
      { path: put(HULL, bx, 106, 44, -5), fill: ground[2] },
    )
    shapes.push({ path: waves(w, 130, 17, 104, 66, H), fill: ground[1] })
    shapes.push({ path: waves(w, 145, 20, 138, 10, H), fill: ground[2] })
    for (const [x, y, s] of [[0.6, 34, 26], [0.67, 20, 17], [0.545, 20, 13], [0.95, 72, 17]]) {
      shapes.push({ path: put(GULL, w * x, y, s, -6), stroke: WHITE, width: s * 0.075 })
    }
    // Spray off the crests.
    for (let i = 0; i < 26; i++) {
      shapes.push({ path: put(DISC, roll() * w, 102 + roll() * 30, 1.2 + roll() * 2.6), fill: bright[1] })
    }
    return shapes
  }

  shapes.push({
    path: ridge([[0, 122], [w * 0.16, 110], [w * 0.34, 124], [w * 0.56, 98], [w * 0.74, 112], [w * 0.9, 90], [w, 102]], H),
    fill: ground[0],
  })
  if (id === 'forest') {
    for (let i = 0; i < 26; i++) {
      const x = (i + roll() * 0.8) * (w / 25)
      const tall = 16 + roll() * 12 + Math.max(0, x / w - 0.5) * 34
      shapes.push({ path: put(PINE, x, 132, tall), fill: ground[1] })
    }
  }
  shapes.push({
    path: ridge([[0, 130], [w * 0.22, 126], [w * 0.46, 134], [w * 0.7, 120], [w * 0.86, 128], [w, 114]], H),
    fill: ground[1],
  })
  if (id === 'forest') {
    for (const [x, tall] of [[0.015, 30], [0.05, 22], [0.84, 42], [0.885, 62], [0.935, 50], [0.985, 74]]) {
      shapes.push({ path: put(PINE, w * x, H, tall), fill: ground[2] })
    }
  }
  if (id === 'lavender') {
    for (let i = 0; i < 46; i++) {
      const x = (i + roll() * 0.7) * (w / 45)
      const side = Math.max(0, x / w - 0.42)
      const tall = 15 + roll() * 9 + side * 62
      shapes.push(...stalk(x, H + 2, tall, 3 + roll() * tall * 0.16, ground[2], mix(i % 3 ? ground[0] : bright[2], i % 2 ? ground[1] : WHITE, 0.25)))
    }
  }
  shapes.push({
    path: ridge([[0, 141], [w * 0.3, 138], [w * 0.55, 143], [w * 0.8, 137], [w, 140]], H),
    fill: ground[2],
  })

  if (id === 'blossom' || id === 'autumn') {
    // A branch in from the right, under the logo.
    const bark = mix(ground[2], [0, 0, 0], 0.25)
    const end = w * 0.6
    shapes.push(
      { path: `M${n(w + 4)} 128C${n(w * 0.9)} 92 ${n(w * 0.8)} 92 ${n(w * 0.72)} 80C${n(w * 0.68)} 74 ${n(w * 0.64)} 74 ${n(end)} 77C${n(w * 0.64)} 76 ${n(w * 0.67)} 78 ${n(w * 0.71)} 84C${n(w * 0.79)} 97 ${n(w * 0.9)} 102 ${n(w + 4)} 142Z`, fill: bark },
      { path: `M${n(w * 0.84)} 94C${n(w * 0.82)} 82 ${n(w * 0.8)} 72 ${n(w * 0.77)} 66`, stroke: bark, width: 2.2 },
      { path: `M${n(w * 0.78)} 90C${n(w * 0.75)} 98 ${n(w * 0.71)} 100 ${n(w * 0.67)} 101`, stroke: bark, width: 1.8 },
      { path: `M${n(w * 0.92)} 105C${n(w * 0.93)} 88 ${n(w * 0.95)} 78 ${n(w * 0.975)} 70`, stroke: bark, width: 2.2 },
    )
    const on: [number, number, number][] = [
      [0.6, 77, 15], [0.635, 73, 19], [0.675, 82, 16], [0.67, 101, 17], [0.71, 98, 13], [0.715, 75, 21], [0.77, 66, 19],
      [0.79, 78, 14], [0.755, 90, 18], [0.815, 92, 21], [0.855, 86, 16], [0.875, 104, 20], [0.925, 92, 18], [0.975, 71, 20],
      [0.945, 112, 17], [0.99, 100, 15], [0.9, 118, 13],
    ]
    for (const [x, y, size] of on) {
      const color = bright[Math.floor(roll() * bright.length)]
      if (id === 'blossom') shapes.push(...flower(w * x, y, size * 1.15, roll() * 72, color, hex('f6c04d')))
      else shapes.push({ path: put(MAPLE, w * x, y + size * 0.3, size * 1.15, 150 + roll() * 70), fill: color })
    }
  }

  if (!cover) {
    breeze(w * 0.3, 30, 92, -4)
    breeze(w * 0.5, 48, 74, -2)
    breeze(w * 0.52, 20, 60, 3)
  }
  // On the wind: larger near the right, smaller as they go. None over the words on the left.
  const flying: [number, number, number][] = [
    [0.05, 16, 9], [0.14, 9, 6], [0.22, 14, 10], [0.3, 28, 9], [0.36, 36, 11], [0.4, 15, 13], [0.46, 36, 15], [0.6, 70, 12],
    [0.55, 14, 11], [0.55, 46, 19], [0.6, 30, 13], [0.63, 58, 15], [0.66, 14, 16], [0.7, 40, 20], [0.58, 90, 11], [0.56, 106, 13],
    [0.43, 108, 9], [0.27, 122, 8], [0.16, 124, 7],
  ]
  for (const [i, [x, y, size]] of flying.entries()) {
    // Fewer butterflies than leaves.
    if (id === 'lavender' && i % 2) continue
    if (cover && x < 0.56 && y < 90) continue
    shapes.push(...drifter(id, w * x, y, size, roll() * 360, bright[i % bright.length], sky[0]))
  }
  return shapes
}

/** What is at the foot of every page and adrift in its margins. `page` counts from 1. */
export function pageArt(id: SceneId, page: number, w: number, h: number): Shape[] {
  const { adrift } = SCENES[id]
  const [far, near] = footColors(id)
  const roll = dice(page * 13 + id.length)
  const shapes: Shape[] = []
  const flip = page % 2 === 0
  const at = (x: number) => (flip ? 1 - x : x) * w
  const line = (points: [number, number][]) => {
    const placed = points.map(([x, y]): [number, number] => [at(x), h - y])
    return ridge(flip ? placed.reverse() : placed, h)
  }
  if (id === 'ocean') {
    shapes.push({ path: waves(w, h - 26, 12, 88, page * 17, h), fill: far }, { path: waves(w, h - 9, 12, 122, page * 29, h), fill: near })
  } else {
    shapes.push({ path: line([[0, 30], [0.2, 40], [0.42, 24], [0.68, 36], [0.86, 24], [1, 42]]), fill: far })
    if (id === 'forest') {
      for (let i = 0; i < 9; i++) shapes.push({ path: put(PINE, at(i < 4 ? i * 0.022 : 1 - (i - 4) * 0.02), h - 8, 24 + roll() * 20), fill: near })
    }
    shapes.push({ path: line([[0, 14], [0.26, 8], [0.5, 15], [0.76, 7], [1, 16]]), fill: near })
  }
  // Down the margins, which are 48 points wide, and clear of the page's edge.
  for (let i = 0; i < 9; i++) {
    const right = i % 3 !== 2
    const x = right ? w - 9 - roll() * 24 : 9 + roll() * 24
    const y = 128 + ((h - 202) * (i + roll() * 0.7)) / 9
    const color = mix(adrift[i % adrift.length], WHITE, 0.12 + roll() * 0.3)
    const size = 8 + roll() * 9
    if (id === 'ocean' && i % 3 === 0) shapes.push({ path: put(FISH, x, y, size * 1.25, roll() * 20 - 10, right ? 1 : -1), fill: color })
    else shapes.push(...drifter(id, x, y, size, roll() * 360, color, near))
  }
  // Some have landed.
  if (id !== 'ocean') {
    for (const x of [0.03, 0.34, 0.47, 0.6, 0.965]) shapes.push(...drifter(id, at(x), h - 9 - roll() * 4, 9 + roll() * 4, roll() * 360, adrift[Math.floor(roll() * adrift.length)], near))
  }
  return shapes
}

/** Draw a scene on the current page, turned around when `flipped` for a page that starts on the right. */
export function drawShapes(doc: jsPDF, shapes: Shape[], flipped: boolean): void {
  const width = doc.internal.pageSize.getWidth()
  const map = (x: number, y: number): [number, number] => [flipped ? width - x : x, y]
  doc.setLineCap('round')
  for (const { path, fill, stroke, width: line } of shapes) {
    if (fill) {
      doc.setFillColor(...fill)
      tracePath(doc, path, map)
      doc.fill()
    }
    if (stroke) {
      doc.setDrawColor(...stroke)
      doc.setLineWidth(line ?? 1)
      tracePath(doc, path, map)
      doc.stroke()
    }
  }
  doc.setLineCap('butt')
}
