import { useEffect, useRef, useState } from 'react'
import { textAsReceipt } from '../emailReceipt'

/** What was pasted or dropped: files to add, or why there are none. */
export type Arrival = { files: File[] } | { problem: 'no-amount' | 'not-handed-over' }

interface Options {
  /** False while something is open that a receipt can't be added under, such as a menu. */
  enabled: () => boolean
  onArrival: (arrival: Arrival) => void
}

/** Marks the box that is there to be pasted into (PasteSheet.tsx). */
export const PASTE_BOX = 'data-paste-box'

function isField(target: EventTarget | null): boolean {
  if (!(target instanceof Element) || target.closest(`[${PASTE_BOX}]`)) return false
  return !!target.closest('input, textarea, select, [contenteditable]')
}

/** The receipt in a paste or a drop. Read at once: the browser takes the contents back after the event. */
export function contentsOf(data: DataTransfer): Arrival {
  const files = Array.from(data.files)
  const html = data.getData('text/html')
  // A file copied in a folder comes with its name as text. A picture copied
  // from a page, or cells from a spreadsheet, come with the page's HTML.
  if (files.length > 0 && !html) return { files }
  const text = data.getData('text/plain')
  const receipt = textAsReceipt(html, text)
  if (receipt) return { files: [receipt] }
  if (files.length > 0) return { files }
  return { problem: 'no-amount' }
}

/**
 * Receipts pasted or dropped anywhere on the page. Returns whether something
 * is being dragged over it.
 */
export function useArrivals(options: Options): boolean {
  const latest = useRef(options)
  latest.current = options
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    // A receipt photo in the app can itself be picked up and let go of.
    let fromHere = false
    const over = (on: boolean) => {
      clearTimeout(timer)
      setDragging(on)
      // Leaving the window is not always reported. While something is held
      // over the page, "dragover" keeps coming.
      if (on) timer = setTimeout(() => setDragging(false), 700)
    }

    const onPaste = (e: ClipboardEvent) => {
      if (!e.clipboardData || !latest.current.enabled()) return
      // In a field, text is for the field; a copied picture is no use there.
      if (isField(e.target) && (e.clipboardData.files.length === 0 || e.clipboardData.types.includes('text/plain'))) return
      e.preventDefault()
      latest.current.onArrival(contentsOf(e.clipboardData))
    }
    const onDragStart = () => {
      fromHere = true
    }
    const onDragEnd = () => {
      fromHere = false
    }
    const takes = (e: DragEvent) => !fromHere && !!e.dataTransfer && (e.dataTransfer.types.includes('Files') || !isField(e.target))
    const onDragOver = (e: DragEvent) => {
      if (!takes(e)) return
      // Also when it can't be taken: the browser would open the file in place of the app.
      e.preventDefault()
      const enabled = latest.current.enabled()
      e.dataTransfer!.dropEffect = enabled ? 'copy' : 'none'
      over(enabled)
    }
    const onDragLeave = (e: DragEvent) => {
      if (!e.relatedTarget) over(false)
    }
    const onDrop = (e: DragEvent) => {
      over(false)
      if (!takes(e)) return
      e.preventDefault()
      if (!latest.current.enabled()) return
      const arrival = contentsOf(e.dataTransfer!)
      // Apple's Mail, and some others, drop only a link to the email.
      latest.current.onArrival('problem' in arrival ? { problem: 'not-handed-over' } : arrival)
    }

    window.addEventListener('paste', onPaste)
    window.addEventListener('dragstart', onDragStart)
    window.addEventListener('dragend', onDragEnd)
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('paste', onPaste)
      window.removeEventListener('dragstart', onDragStart)
      window.removeEventListener('dragend', onDragEnd)
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
    }
  }, [])

  return dragging
}
