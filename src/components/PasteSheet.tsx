import { useId } from 'react'
import { useModal } from '../hooks/useModal'
import { PASTE_BOX } from '../hooks/useArrivals'
import Icon from './icons'
import { t } from '../i18n'

interface Props {
  /** Why the last thing pasted was not added. */
  problem: string | null
  onClose: () => void
  onChooseFile: () => void
}

const isTouch = () => typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches

/**
 * Where an email is pasted. A box to paste into rather than a button that
 * reads the clipboard: the privacy policy says that the app never asks for
 * the clipboard, and it gets only what the person pastes. useArrivals does the
 * reading, for the box as for a paste anywhere else.
 */
export default function PasteSheet({ problem, onClose, onChooseFile }: Props) {
  const ref = useModal<HTMLDivElement>(true, onClose)
  const titleId = useId()
  return (
    <div className="restore-backdrop" onClick={onClose}>
      <div
        ref={ref}
        className="restore-sheet paste-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId}>{t('Add a receipt from an email')}</h2>
        <ol>
          <li>{t('Open the email, select all of its text and copy it.')}</li>
          <li>{t('Come back here and paste it into the box.')}</li>
        </ol>
        <div
          className="paste-box"
          {...{ [PASTE_BOX]: '' }}
          // A phone offers Paste only where text can be typed.
          contentEditable
          suppressContentEditableWarning
          // No keyboard: nothing is typed here.
          inputMode="none"
          role="textbox"
          tabIndex={0}
          aria-label={t('Paste the email here')}
          data-hint={isTouch() ? t('Touch and hold here, then tap Paste') : t('Click here and paste')}
          onBeforeInput={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === 'Backspace' || e.key === 'Delete') e.preventDefault()
          }}
        />
        {problem && (
          <div className="scan-banner warn" role="alert">
            {problem}
          </div>
        )}
        <p className="muted">{t('Read on this device. Pictures in the email are left out.')}</p>
        <p className="paste-attached">{t('Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.')}</p>
        <div className="restore-actions">
          <button type="button" className="btn ghost" onClick={onClose}>
            {t('Cancel')}
          </button>
          <button type="button" className="btn ghost with-icon" onClick={onChooseFile}>
            <Icon name="file" size={16} /> {t('Choose a file')}
          </button>
        </div>
      </div>
    </div>
  )
}
