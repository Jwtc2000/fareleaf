import { useEffect, useState } from 'react'

/** The window's width in px, kept up to date as a phone is turned or unfolded. */
export function useWidth(): number {
  const [width, setWidth] = useState(() => window.innerWidth)
  useEffect(() => {
    const read = () => setWidth(window.innerWidth)
    window.addEventListener('resize', read)
    return () => window.removeEventListener('resize', read)
  }, [])
  return width
}
