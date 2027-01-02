import { useEffect, useRef, useState } from 'react'
import Icon from './icons'
import { focusHeading } from '../hooks/useScreen'
import { t } from '../i18n'

export interface Toast {
  /** Set by App when shown, so the same message twice is still a new toast. */
  id?: number
  message: string
  /** One action beside the message, such as Undo. */
  action?: { label: string; run: () => Promise<void> | void }
  /** The report it is about. It has nothing left to say once that report is showing. */
  reportId?: string
  /** How long it stays, if not TOAST_MS. */
  ms?: number
}

/** How long a toast stays: long enough to read a short line. */
export const TOAST_MS = 7000
/**
 * An Undo stays longer. Apart from a backup it is the only way back after a
 * delete, and it has to be read and reached first.
 */
export const UNDO_MS = 20000

/**
 * A short note at the foot of the screen after something happened, with at
 * most one action. Deleting a report or an expense asks nothing first and
 * offers Undo here instead: a question before every delete trains people to
 * press OK without reading, while Undo puts the decision after they can see
 * what went.
 */
export default function UndoToast({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    setBusy(false)
    setFailed(false)
  }, [toast.id])

  // It waits while it is pointed at or holds the focus.
  const [held, setHeld] = useState(false)
  useEffect(() => {
    if (held) return
    const timer = setTimeout(() => closeRef.current(), toast.ms ?? TOAST_MS)
    return () => clearTimeout(timer)
  }, [toast.id, toast.ms, held])

  const box = useRef<HTMLDivElement>(null)
  const hasFocus = () => !!box.current?.contains(document.activeElement)
  /** Hands the focus on first: it would be lost along with the button that had it. */
  const close = (focused = hasFocus()) => {
    if (focused) focusHeading()
    closeRef.current()
  }

  const run = async () => {
    if (!toast.action || busy) return
    // Read now: a button loses the focus when it is disabled.
    const focused = hasFocus()
    setBusy(true)
    try {
      await toast.action.run()
      close(focused)
    } catch {
      setBusy(false)
      setFailed(true)
    }
  }

  return (
    // A status, not an alert: it reports what just happened at the person's
    // own request, and interrupts nothing.
    <div
      ref={box}
      className="undo-toast"
      role="status"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <span>{failed ? toast.action?.label === t('Open') ? t("Couldn't open — try again.") : t("Couldn't undo — try again.") : toast.message}</span>
      {toast.action && (
        <button type="button" className="btn ghost small" disabled={busy} onClick={() => void run()}>
          {toast.action.label}
        </button>
      )}
      <button type="button" className="icon-btn" aria-label={t('Dismiss')} onClick={() => close()}>
        <Icon name="close" size={16} />
      </button>
    </div>
  )
}
