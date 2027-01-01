// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it } from 'vitest'
import { chosenTheme, setTheme } from './theme'

const atStart = readFileSync('public/theme.js', 'utf-8')
const root = document.documentElement

/** Open the page again: the mark is gone, and public/theme.js runs. */
function reopen(): void {
  delete root.dataset.theme
  window.eval(atStart)
}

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

  it('forgets the choice when it goes back to the device setting', () => {
    setTheme('dark')
    setTheme(null)
    expect(localStorage.getItem('br.theme')).toBeNull()
    expect(root.dataset.theme).toBeUndefined()
  })
})
