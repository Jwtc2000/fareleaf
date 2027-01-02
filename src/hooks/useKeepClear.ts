import { useCallback } from 'react'

/**
 * Give it to the buttons at the foot of a screen, and a message shown there
 * stands above them: `--kept-clear` is how much of the window they take up at
 * that moment. An Undo lasts 20 seconds, and it lay over Export as PDF for all
 * of them. Measured, because the height depends on the language, the size of
 * the text, and on a short screen how far down the page is.
 */
export function useKeepClear() {
  return useCallback((el: HTMLElement | null) => {
    if (!el) return
    const page = document.documentElement
    let frame = 0
    const measure = () => {
      frame = 0
      const taken = Math.max(0, Math.round(window.innerHeight - el.getBoundingClientRect().top))
      // In a low window they can take up nearly all of it, and the message
      // would be pushed out at the top.
      page.style.setProperty('--kept-clear', `${Math.min(taken, Math.round(window.innerHeight * 0.7))}px`)
    }
    const again = () => {
      frame ||= requestAnimationFrame(measure)
    }
    measure()
    const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(again)
    sizes?.observe(el)
    // Something above them can also move them, such as a notice being closed.
    sizes?.observe(document.body)
    // Caught on the way down: in the installed app it is #root that scrolls.
    window.addEventListener('scroll', again, { capture: true, passive: true })
    window.addEventListener('resize', again)
    return () => {
      cancelAnimationFrame(frame)
      sizes?.disconnect()
      window.removeEventListener('scroll', again, { capture: true })
      window.removeEventListener('resize', again)
      page.style.removeProperty('--kept-clear')
    }
  }, [])
}
