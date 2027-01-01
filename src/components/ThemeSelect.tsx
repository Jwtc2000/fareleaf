import { useState } from 'react'
import { t } from '../i18n'
import { chosenTheme, setTheme, type Theme } from '../theme'

/** Light, dark, or whichever the device is set to. */
export default function ThemeSelect() {
  const [choice, setChoice] = useState<Theme | ''>(() => chosenTheme() ?? '')
  return (
    <label className="field">
      <span>{t('Light or dark')}</span>
      <select
        value={choice}
        onChange={(e) => {
          const next = e.target.value as Theme | ''
          setChoice(next)
          setTheme(next || null)
        }}
      >
        <option value="">{t('Automatic')}</option>
        <option value="light">{t('Light')}</option>
        <option value="dark">{t('Dark')}</option>
      </select>
    </label>
  )
}
