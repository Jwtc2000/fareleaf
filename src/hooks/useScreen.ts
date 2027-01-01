import { useEffect, useRef } from 'react'

// The screen the app opens on is announced by the browser itself, and taking
// the focus there would take it from the welcome page or the terms.
let opened = false

/** Put the focus on the screen's heading, where a screen reader reads out what this screen is. */
export function focusHeading(): void {
  document.querySelector<HTMLElement>('h1[tabindex="-1"]')?.focus({ preventScroll: true })
}

/**
 * Says which screen this is. Without it a change of screen was silent: the
 * button that was pressed went with the old screen, so the focus fell to the
 * top of the page, and the page was always called "Fareleaf".
 *
 * `name` is null while the screen is still loading, and '' for the home screen.
 * Put the returned ref on its <h1 tabIndex={-1}>.
 */
export function useScreen(name: string | null) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (name !== null) document.title = name ? `${name} · Fareleaf` : 'Fareleaf'
  }, [name])
  const ready = name !== null
  useEffect(() => {
    if (!ready) return
    if (!opened) {
      opened = true
      return
    }
    // A field that took the focus for itself, such as a search come back to, keeps it.
    if (document.activeElement instanceof HTMLInputElement) return
    heading.current?.focus({ preventScroll: true })
  }, [ready])
  return heading
}
