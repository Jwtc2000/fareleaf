import { useState } from 'react'
import { t } from '../i18n'
import { chosenTheme, setTheme, type Theme } from '../theme'

/** Light, dark, or whichever the device is set to. */
export default function ThemeSelect({ onChange }: { onChange?: () => void }) {
  const [choice, setChoice] = useState<Theme | null>(chosenTheme)
  const options: [Theme | null, string][] = [
    ['light', t('Light')],
    ['dark', t('Dark')],
    [null, t('Automatic')],
  ]
  return (
    <fieldset className="theme-select">
      <legend>{t('Light or dark')}</legend>
      <div className="theme-options">
        {options.map(([theme, label]) => (
          <label key={label} className={choice === theme ? 'checked' : undefined}>
            <input
              type="radio"
              name="theme"
              checked={choice === theme}
              onChange={() => {
                setChoice(theme)
                setTheme(theme)
                onChange?.()
              }}
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
