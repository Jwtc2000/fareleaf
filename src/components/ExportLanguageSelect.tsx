import { useState } from 'react'
import { exportLanguage, LANGUAGES, setExportLanguage, t, type Language } from '../i18n'

/** The language of exported files, which whoever approves them has to read, apart from the app's own. */
export default function ExportLanguageSelect() {
  const [choice, setChoice] = useState<Language>(exportLanguage)
  return (
    <label className="export-language">
      {t('PDF and CSV language')}
      <select
        value={choice}
        onChange={(e) => {
          const next = e.target.value as Language
          setChoice(next)
          setExportLanguage(next)
        }}
      >
        {Object.entries(LANGUAGES).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
}
