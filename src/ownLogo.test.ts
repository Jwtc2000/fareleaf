import { describe, expect, it } from 'vitest'
import { cleanOwnLogo, inkBox, isLight, MAX_LOGO_LENGTH, placeOwnLogo } from './ownLogo'

/** A picture from rows of letters: '.' nothing, 'w' white, 'k' black. */
function picture(...rows: string[]) {
  const colors: Record<string, number[]> = { '.': [0, 0, 0, 0], w: [255, 255, 255, 255], k: [0, 0, 0, 255] }
  return { width: rows[0].length, height: rows.length, data: new Uint8ClampedArray(rows.join('').split('').flatMap((c) => colors[c])) }
}
const image = 'data:image/png;base64,iVBORw0KGgo='

describe('a logo of one\'s own', () => {
  it('loses its empty border, and a white one', () => {
    expect(inkBox(picture('.....', '..kk.', '.....'))).toEqual({ x: 2, y: 1, w: 2, h: 1 })
    expect(inkBox(picture('wwwww', 'wkwkw', 'wwwww'))).toEqual({ x: 1, y: 1, w: 3, h: 1 })
  })

  it('keeps white that has nothing behind it', () => {
    expect(inkBox(picture('....', '.ww.', '....'))).toEqual({ x: 1, y: 1, w: 2, h: 1 })
    expect(isLight(picture('.ww.'))).toBe(true)
    expect(isLight(picture('.kw.'))).toBe(false)
  })

  it('is nothing when the picture is empty', () => {
    expect(inkBox(picture('..', '..'))).toBeNull()
    expect(inkBox(picture('ww', 'ww'))).toBeNull()
  })

  it('is used only when it is a small PNG', () => {
    expect(cleanOwnLogo({ image, width: 90, height: 30, more: 1 })).toEqual({ image, width: 90, height: 30 })
    expect(cleanOwnLogo({ image, width: 90, height: 30, light: true })).toEqual({ image, width: 90, height: 30, light: true })
    for (const bad of [
      undefined,
      'logo',
      { image: 'https://example.com/logo.png', width: 90, height: 30 },
      { image: 'data:image/svg+xml;base64,PHN2Zz4=', width: 90, height: 30 },
      { image, width: 0, height: 30 },
      { image, width: 90, height: 1e9 },
      { image: `data:image/png;base64,${'A'.repeat(MAX_LOGO_LENGTH)}`, width: 90, height: 30 },
    ]) expect(cleanOwnLogo(bad)).toBeUndefined()
  })

  it('fits beside the heading whatever its shape, with a panel only where it would not show', () => {
    for (const [width, height] of [[720, 60], [240, 240], [30, 240], [1, 1]]) {
      for (const onScene of [true, false]) {
        for (const light of [true, undefined] as const) {
          const { x, y, w, h, panel } = placeOwnLogo({ image, width, height, light }, 564, onScene)
          const all = panel ?? { x, y, w, h }
          expect(all.x + all.w).toBeCloseTo(564)
          expect(all.w).toBeLessThanOrEqual(128.001)
          expect(all.y).toBeGreaterThanOrEqual(4)
          expect(all.y + all.h).toBeLessThanOrEqual(56)
          expect(w / h).toBeCloseTo(width / height)
          expect(panel !== null).toBe(onScene !== (light === true))
        }
      }
    }
  })
})
