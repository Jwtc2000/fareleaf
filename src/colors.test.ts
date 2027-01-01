import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  dayColor,
  contrastText,
  rgbToCss,
  BRAND_GREEN,
} from './colors'

describe('dayColor', () => {
  it('starts on the brand green, gives six days six colours, then cycles', () => {
    expect(dayColor(1)).toEqual(BRAND_GREEN)
    expect(new Set([1, 2, 3, 4, 5, 6].map((d) => dayColor(d).join())).size).toBe(6)
    for (let day = -5; day <= 6; day++) expect(dayColor(day)).toEqual(dayColor(day + 6))
  })
})

describe('contrastText', () => {
  it('picks white text for a dark background', () => {
    expect(contrastText([0, 0, 0])).toEqual([255, 255, 255])
  })

  it('picks black text for a light background', () => {
    expect(contrastText([255, 255, 255])).toEqual([0, 0, 0])
  })

  it('gives every color in the day cycle at least 4.5:1 contrast with its chosen text color', () => {
    function relativeLuminance([r, g, b]: [number, number, number]): number {
      const ch = (c: number) => {
        const s = c / 255
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)
    }
    function contrastRatio(a: number, b: number): number {
      const hi = Math.max(a, b)
      const lo = Math.min(a, b)
      return (hi + 0.05) / (lo + 0.05)
    }
    for (let day = 1; day <= 6; day++) {
      const bg = dayColor(day)
      const fg = contrastText(bg)
      const ratio = contrastRatio(relativeLuminance(bg), relativeLuminance(fg))
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('rgbToCss', () => {
  it('formats an RGB tuple as a CSS rgb() string', () => {
    expect(rgbToCss([102, 0, 153])).toBe('rgb(102, 0, 153)')
  })
})

/**
 * The palette is written out by hand in several files the bundler never looks
 * at together: src/styles.css, a <style> block in each legal page, the icon,
 * the logo and two theme-color settings. src/colors.ts is what they are all
 * checked against, so one cannot drift from the rest unnoticed.
 */
describe('one palette everywhere', () => {
  const readRepo = (path: string) =>
    readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf-8')
  const GREEN = `#${BRAND_GREEN.map((c) => c.toString(16).padStart(2, '0')).join('')}`
  const LEGAL = ['docs/privacy.html', 'docs/terms.html', 'docs/consumer-health-data.html']

  /** What is declared between the braces after the first `selector`. */
  function blockOf(path: string, selector: string): string {
    const css = readRepo(path)
    const at = css.indexOf(`${selector} {`)
    expect(at, `${path} has no ${selector}`).toBeGreaterThanOrEqual(0)
    return css.slice(css.indexOf('{', at) + 1, css.indexOf('}', at))
  }

  function tokens(path: string, selector = ':root'): Record<string, string> {
    const block = blockOf(path, selector)
    return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2].toLowerCase()]))
  }

  it.each(['index.html', 'vite.config.ts', 'public/icons/icon.svg', 'src/components/LogoTitle.tsx', ...LEGAL])(
    '%s uses the brand green',
    (path) => {
      expect(readRepo(path)).toContain(GREEN)
    },
  )

  it.each(LEGAL)('%s declares the same colours as the app', (path) => {
    const app = tokens('src/styles.css')
    const page = tokens(path)
    expect(page['green-dark']).toBe(GREEN)
    for (const [name, value] of Object.entries(page)) expect(value, `--${name}`).toBe(app[name])
  })

  it.each(['src/styles.css', 'index.html', 'vite.config.ts', 'public/icons/icon.svg', ...LEGAL])(
    '%s has none of the old teal and violet',
    (path) => {
      expect(readRepo(path)).not.toMatch(/#0f766e|#115e59|#6d28d9|#7c3aed|#5b21b6/i)
    },
  )

  const DARK = ":root[data-theme='dark']"

  it('the dark colours are the same for a dark device and for someone who picked Dark', () => {
    const lines = (selector: string) => blockOf('src/styles.css', selector).trim().split(/\n\s*/)
    expect(lines(":root:not([data-theme='light'])")).toEqual(lines(DARK))
  })

  it('the dark colours replace every colour but what is drawn on the header', () => {
    const light = Object.keys(tokens('src/styles.css'))
    const dark = Object.keys(tokens('src/styles.css', DARK))
    expect(light.filter((name) => !dark.includes(name))).toEqual(['on-header'])
  })

  it.each([':root', DARK])('every text and background pairing is readable in %s (WCAG AA)', (selector) => {
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      const c = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b)
    }
    const contrast = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
      return (hi + 0.05) / (lo + 0.05)
    }
    const t: Record<string, string> = { ...tokens('src/styles.css'), ...tokens('src/styles.css', selector), white: '#ffffff' }
    if (selector === ':root') expect(t.header).toBe(GREEN)
    // The light colours keep a fainter edge on the fields of a form.
    else expect(contrast(t['input-border'], t.card)).toBeGreaterThanOrEqual(3)
    const text: [string, string][] = [
      ['white', 'button'],
      ['white', 'header'],
      ['white', 'toast'],
      ['green-dark', 'second'],
      ['header-button-text', 'header-button'],
      ['header', 'white'], // the welcome page's button
      ['muted', 'green-light'],
      ['over-text', 'over'],
      ['over-text', 'card'],
      ['over-text', 'bg'],
      ['good-text', 'good'],
      ['warn-text', 'warn'],
      ['danger-text', 'card'],
      ['green-dark', 'card'],
      ['text', 'card'],
      ['text', 'green-light'],
      ['text', 'border'], // the "Filed" chip
      ['green', 'card'],
      ['green', 'bg'],
      ['green-dark', 'green-light'],
      ['green-dark', 'bg'],
      ['accent', 'card'],
      ['accent', 'bg'],
      ['accent-text', 'accent-light'],
      ['text', 'bg'],
      ['muted', 'card'],
      ['muted', 'bg'],
    ]
    for (const [fg, bg] of text) expect(contrast(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
    // A delete button's icon, and the edge of a form field: 3:1.
    expect(contrast(t.danger, t['danger-hover'])).toBeGreaterThanOrEqual(3)
    expect(contrast(t['field-border'], t.card)).toBeGreaterThanOrEqual(3)
    expect(contrast(t['field-border'], t.bg)).toBeGreaterThanOrEqual(3)
  })
})
