import { describe, expect, it } from 'vitest'
import { PDF_THEME_IDS } from '../pdfThemes'
import { coverColor } from './Cover'

const light = (c: number) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4)

describe('the top of the trip summary', () => {
  it.each(PDF_THEME_IDS)('keeps white words easy to read in %s', (id) => {
    const [r, g, b] = coverColor(id).match(/\d+/g)!.map((n) => light(Number(n)))
    expect(1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05)).toBeGreaterThan(7)
  })
})
