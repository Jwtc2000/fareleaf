/**
 * Light or dark screens. With nothing picked, styles.css goes by the device's
 * own setting, and follows it when it changes. A choice made in the menu marks
 * the page with data-theme, which wins over the device.
 *
 * public/theme.js marks the page, at a choice here and, with a saved one,
 * before the page is first drawn.
 * Exported PDFs are always for white paper.
 */
export type Theme = 'light' | 'dark'

declare global {
  interface Window {
    showTheme?: (theme: Theme | null) => void
  }
}

const THEME_KEY = 'br.theme'

/** The theme picked in the menu, or null to go by the device. */
export function chosenTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

/** Show a theme, and remember it on this device. It is not part of a backup. */
export function setTheme(theme: Theme | null): void {
  window.showTheme?.(theme)
  try {
    if (theme) localStorage.setItem(THEME_KEY, theme)
    else localStorage.removeItem(THEME_KEY)
  } catch {
    // Storage is full or blocked: the choice lasts until the next reload.
  }
}
