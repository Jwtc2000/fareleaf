import { describe, expect, it } from 'vitest'
import { dayColor, type Rgb } from './colors'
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
