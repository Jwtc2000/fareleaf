import { useRef, useState } from 'react'
import { t } from '../i18n'
import { readOwnLogo, type OwnLogo } from '../ownLogo'

/** Pick a logo of one's own for PDFs, or go back to Fareleaf's. `onChange` throws when it can't be saved. */
export default function PdfLogoPicker({ value, onChange }: { value?: OwnLogo; onChange: (logo?: OwnLogo) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [failed, setFailed] = useState(false)

  const pick = async (file: File | undefined) => {
    if (!file) return
    setFailed(false)
    try {
      onChange(await readOwnLogo(file))
    } catch {
      setFailed(true)
    }
    if (input.current) input.current.value = ''
  }

  return (
    <div className="pdf-logo">
      {value && (
        <div className={`pdf-logo-shown${value.light ? ' light' : ''}`}>
          <img src={value.image} alt={t('Your logo')} />
        </div>
      )}
      <div className="pdf-logo-actions">
        <button type="button" className="btn primary small" onClick={() => input.current?.click()}>
          {value ? t('Choose another') : t('Add your logo')}
        </button>
        {value && (
          <button
            type="button"
            className="btn ghost small"
            onClick={() => {
              setFailed(false)
              onChange(undefined)
            }}
          >
            {t('Remove')}
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/*" aria-label={t('Your logo')} hidden onChange={(e) => void pick(e.target.files?.[0])} />
      <p className="pdf-logo-error" role="alert">
        {failed && t("This picture couldn't be used. Try a PNG or JPEG.")}
      </p>
      <p className="muted">
        {t('Printed in place of the Fareleaf logo, in every theme. It stays on this device and goes into your backups.')}
      </p>
    </div>
  )
}
