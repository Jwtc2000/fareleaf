// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { chosenTheme, setTheme } from './theme'

const atStart = readFileSync('public/theme.js', 'utf-8')
const root = document.documentElement

/** Open the page again: the mark is gone, and public/theme.js runs. */
function reopen(): void {
  delete root.dataset.theme
  window.eval(atStart)
}

const bars = () => [...document.querySelectorAll('meta[name="theme-color"]')].map((m) => m.getAttribute('content'))

beforeEach(() => {
  const html = readFileSync('index.html', 'utf-8')
  document.head.innerHTML = (html.match(/<meta name="theme-color"[^>]*>/g) ?? []).join('')
  reopen()
})

afterEach(() => {
  localStorage.clear()
  delete root.dataset.theme
})

describe('theme', () => {
  it.each(['light', 'dark'] as const)('%s is on the page again before the app starts', (theme) => {
    setTheme(theme)
    expect(root.dataset.theme).toBe(theme)
    reopen()
    expect(root.dataset.theme).toBe(theme)
    expect(chosenTheme()).toBe(theme)
  })

  it('goes by the device with nothing picked, or a value it does not know', () => {
    reopen()
    expect(root.dataset.theme).toBeUndefined()
    localStorage.setItem('br.theme', 'sepia')
    reopen()
    expect(root.dataset.theme).toBeUndefined()
    expect(chosenTheme()).toBeNull()
  })

  it("colours the phone's status bar like the header", () => {
    const css = readFileSync('src/styles.css', 'utf-8')
    const [light, dark] = [...css.matchAll(/--header: (#\w+);/g)].map((m) => m[1])
    expect(bars()).toEqual([light, dark])
    setTheme('dark')
    expect(bars()).toEqual([dark, dark])
    setTheme('light')
    expect(bars()).toEqual([light, light])
    setTheme(null)
    expect(bars()).toEqual([light, dark])
  })

  it('forgets the choice when it goes back to the device setting', () => {
    setTheme('dark')
    setTheme(null)
    expect(localStorage.getItem('br.theme')).toBeNull()
    expect(root.dataset.theme).toBeUndefined()
  })
})
