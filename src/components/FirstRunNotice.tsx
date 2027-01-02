import { useEffect, useRef, useState } from 'react'
import { BackupTooLargeError, backupResult, exportBackup } from '../backup'
import { needsAcceptance, readAcceptance, recordAcceptance } from '../terms'
import { hasSavedReports } from '../welcome'
import { t } from '../i18n'
import Rich from './Rich'

/**
 * Everything inside the dialog that Tab can reach. Written generally rather
 * than as a list of the links and buttons that are here today, so that it
 * keeps working if the copy gains another link.
 */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface Props {
  /**
   * Called whenever the gate opens or closes. main.tsx uses it to mark the
   * rest of the app inert while the gate is up; the tests render this
   * component on its own, so it is optional.
   */
  onOpenChange?: (open: boolean) => void
}

/**
 * A one-time, blocking acknowledgment of the Terms of Use and Privacy Policy.
 *
 * Deliberately a modal rather than a footer link: terms merely linked from a
 * menu are browsewrap, and the 9th Circuit wants conspicuous notice *and* an
 * unambiguous act of assent (Berman v. Freedom Financial; Wilson v. Huuuge,
 * on an app much like this one). The details below are the ones those cases
 * turned on — the notice sits directly above the button, at body size and
 * full contrast; the links are underlined and colored so they read as links;
 * and the button says "I Agree" rather than "Continue" or "Got it", so that
 * pressing it is unambiguous.
 *
 * Blocking has to hold for the keyboard too, or the assent is only collected
 * from people who use a pointer: the dialog traps Tab, and main.tsx marks
 * everything behind it inert.
 *
 * It reappears only when TERMS_VERSION is bumped for a material change. That
 * shuts someone out of receipts they already have until they agree to
 * something new, so anyone with data here can save a backup from this screen
 * without agreeing. Sections 2 and 12 of the terms promise it.
 */
export default function FirstRunNotice({ onOpenChange }: Props) {
  const [show, setShow] = useState(false)
  const [offerBackup, setOfferBackup] = useState(false)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const buttonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const noteRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!needsAcceptance()) return
    setShow(true)
    // The record of having agreed can be gone while the reports are still here.
    if (readAcceptance()) setOfferBackup(true)
    else void hasSavedReports().then(setOfferBackup)
  }, [])

  useEffect(() => {
    // Without preventScroll, a dialog taller than a small phone's screen opens
    // scrolled to the button, with its heading out of view.
    if (show) buttonRef.current?.focus({ preventScroll: true })
  }, [show])

  useEffect(() => {
    onOpenChange?.(show)
    // If this ever unmounts while open, release whatever the parent did on
    // its behalf rather than leaving the app behind it inert forever.
    return () => onOpenChange?.(false)
  }, [show, onOpenChange])

  // Tab and Shift+Tab cycle within the dialog instead of walking out into the
  // app behind it. Without this a keyboard user tabs straight past the gate
  // and uses the whole product without ever recording acceptance — which is
  // the browsewrap failure the dialog exists to avoid. The listener sits on
  // the document, in the capture phase, so it also catches the case where
  // focus has fallen back to <body> (clicking the backdrop does that).
  //
  // Escape is deliberately not handled, and must not be: a consent gate that
  // Escape dismisses is not a consent gate. The only way out is "I Agree",
  // because pressing it is the act being recorded. Saving a backup leaves the
  // gate where it is. Please do not "fix" this.
  useEffect(() => {
    if (!show) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      const active = document.activeElement
      const outside = !dialog.contains(active)
      if (event.shiftKey ? active === first || outside : active === last || outside) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      }
    }

    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [show])

  // On a small phone the dialog scrolls, and the answer appears below the
  // button that was pressed.
  useEffect(() => {
    if (note) noteRef.current?.scrollIntoView?.({ block: 'nearest' })
  }, [note])

  if (!show) return null

  // Someone who accepted the terms before the app was renamed, and may wonder
  // whose app this is and where their receipts went.
  const accepted = readAcceptance()?.version ?? '9999'
  const knewOldName = accepted < '2026-12-21'
  // Someone who accepted the terms before the license forbade selling the app
  // is told that this is why they are being asked again.
  const knewOldLicense = accepted < '2026-12-22.2'
  // And someone who accepted a privacy policy that did not say the host shows
  // the author the addresses of ordinary visits.
  const knewOldPrivacy = accepted < '2026-12-30'
  // And someone who accepted one that said the app asks no other address for anything.
  const knewNoRates = accepted < '2027-01-02'

  const accept = () => {
    recordAcceptance()
    setShow(false)
  }

  const backUp = async () => {
    if (busy) return
    setBusy(true)
    setNote('')
    try {
      const done = await exportBackup()
      setNote(done ? backupResult(done).text : t('Backup cancelled'))
    } catch (err) {
      setNote(err instanceof BackupTooLargeError ? err.message : t('Backup failed. Try again.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="first-run-backdrop" role="presentation">
      <div
        ref={dialogRef}
        className="first-run"
        role="dialog"
        aria-modal="true"
        aria-labelledby="first-run-title"
      >
        <h2 id="first-run-title">
          {knewOldName
            ? t('Receipts Express is now Fareleaf')
            : knewOldLicense
              ? t('The terms have changed')
              : knewNoRates
                ? t('The privacy policy has changed')
                : t('Before you start')}
        </h2>
        {knewOldName && (
          <p>
            {t('Your reports and receipts are all still here. An old icon on your Home Screen still works, so there is no need to replace it. If you do, back up first: deleting the icon can delete its receipts.')}
          </p>
        )}
        {knewOldLicense && (
          <p>
            <Rich
              text="<b>New in the terms:</b> nobody may sell this app or a paid copy of it. Using it stays free, at work too."
              tags={{ b: (words) => <strong>{words}</strong> }}
            />
          </p>
        )}
        {knewOldPrivacy && (
          <p>
            <Rich
              text="<b>New in the privacy policy:</b> it now says that the app's web host shows the author figures about visits, including IP addresses. They never include your receipts."
              tags={{ b: (words) => <strong>{words}</strong> }}
            />
          </p>
        )}
        {knewNoRates && (
          <p>
            <Rich
              text="<b>New in the privacy policy:</b> the app now looks up exchange rates at Frankfurter (frankfurter.dev). It sends currencies and dates, never your receipts. You can turn this off in the menu."
              tags={{ b: (words) => <strong>{words}</strong> }}
            />
          </p>
        )}
        <p>
          {t('Fareleaf keeps every receipt and report on your own device. There are no accounts, and nothing you scan is sent to anyone.')}
        </p>
        <p>
          {t('It is a free, independent personal project, provided as is — not a system of record. A browser can clear saved data, so export reports and save backups as you go.')}
        </p>
        {/* The consumer health data policy gets its own named link rather than
            being folded into "Privacy Policy": RCW 19.373.020(1)(b) and the
            Washington AG's guidance call for a separate and distinct link to
            it, and this dialog is the first place anyone sees the policies. */}
        <p className="first-run-assent">
          <Rich
            text="By tapping <b>I Agree</b>, you agree to the <terms>Terms of Use</terms> and the <privacy>Privacy Policy</privacy>. If you scan a receipt from a pharmacy or a medical provider, the <health>Consumer Health Data Privacy Policy</health> covers it."
            tags={{
              b: (words) => <strong>{words}</strong>,
              terms: (words) => (
                <a href="./docs/terms.html" target="_blank" rel="noopener noreferrer">
                  {words}
                </a>
              ),
              privacy: (words) => (
                <a href="./docs/privacy.html" target="_blank" rel="noopener noreferrer">
                  {words}
                </a>
              ),
              health: (words) => (
                <a href="./docs/consumer-health-data.html" target="_blank" rel="noopener noreferrer">
                  {words}
                </a>
              ),
            }}
          />
        </p>
        <button ref={buttonRef} type="button" className="btn primary" onClick={accept}>
          {t('I Agree')}
        </button>
        {/* Below "I Agree", so that nothing comes between the notice and the
            button it is about. The notice names that button, and has to: a
            court threw out terms whose notice left open which of several
            buttons meant yes (Morrison v. Yippee, 9th Cir. 2026, unpublished).
            Not disabled while it works: that would drop the keyboard's place
            in the dialog. */}
        {offerBackup && (
          <>
            <button type="button" className="btn ghost" aria-disabled={busy} onClick={() => void backUp()}>
              {busy ? t('Working…') : t('Save a backup without agreeing')}
            </button>
            <p ref={noteRef} className="first-run-note" role="status">
              {note}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
