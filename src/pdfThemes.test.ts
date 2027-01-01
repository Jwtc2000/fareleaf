import { describe, expect, it } from 'vitest'
import { dayColor, type Rgb } from './colors'
import { bannerArt, footColors, mix, ON_SCENE, pageArt, SCENES, type SceneId } from './pdfArt'
import { PDF_THEME_IDS, PDF_THEMES, themeDayColor } from './pdfThemes'

const luminance = (color: Rgb) => {
  const [r, g, b] = color.map((c) => (c / 255 <= 0.03928 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: Rgb, b: Rgb) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}
const WHITE: Rgb = [255, 255, 255]

describe.each(PDF_THEME_IDS)('the %s PDF theme', (id) => {
  const theme = PDF_THEMES[id]

  it('can be read wherever its colours meet', () => {
    for (const color of [theme.main, theme.accent, theme.text, theme.muted]) {
      expect(contrast(color, WHITE)).toBeGreaterThanOrEqual(4.5)
    }
    expect(contrast(theme.main, theme.pale)).toBeGreaterThanOrEqual(4.5)
    for (const color of [theme.main, theme.text, theme.muted]) {
      expect(contrast(color, theme.panel)).toBeGreaterThanOrEqual(4.5)
    }
    for (const day of theme.days) expect(contrast(day, WHITE)).toBeGreaterThanOrEqual(6)
  })

  it('gives neighbouring days different colours', () => {
    for (let day = 1; day <= 12; day++) expect(themeDayColor(theme, day)).not.toEqual(themeDayColor(theme, day + 1))
  })
})

it('keeps the days of the first theme the same as in the app', () => {
  for (let day = -3; day <= 9; day++) expect(themeDayColor(PDF_THEMES.fareleaf, day)).toEqual(dayColor(day))
})

describe.each(Object.keys(SCENES) as SceneId[])('the %s scene', (id) => {
  const points = (path: string) => [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])])

  it('keeps what is written on it readable', () => {
    const { sky } = SCENES[id]
    // The date, the lowest line in the scene, ends 77 points down of 106.
    for (const share of [0, 0.5, 0.73]) expect(contrast(mix(sky[0], sky[1], share), ON_SCENE)).toBeGreaterThanOrEqual(4.5)
    for (const color of footColors(id)) expect(contrast(color, PDF_THEMES[id].muted)).toBeGreaterThanOrEqual(4.5)
  })

  it('stays in the margins and at the foot of a page', () => {
    for (const [w, h] of [[612, 792], [595.28, 841.89]]) {
      for (let page = 1; page <= 40; page++) {
        for (const { path, width = 0 } of pageArt(id, page, w, h)) {
          const clear = points(path).every(([x, y]) => x + width < 48 || x - width > w - 48 || y - width > h - 52)
          expect(clear).toBe(true)
        }
      }
    }
  })

  it('is the same every time, in path commands the PDF can draw', () => {
    expect(bannerArt(id, 612)).toEqual(bannerArt(id, 612))
    for (const { path } of [...bannerArt(id, 612), ...pageArt(id, 2, 612, 792)]) {
      expect(path).toMatch(/^M[-\d. MLCZ]+$/)
    }
  })
})
