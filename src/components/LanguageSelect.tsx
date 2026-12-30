import { useState } from 'react'
import { chosenLanguage, LANGUAGES, setLanguage, t, type Language } from '../i18n'

/** The languages under their own names, so anyone can find theirs whatever the app is in now. */
export default function LanguageSelect({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  const [choice, setChoice] = useState<Language | ''>(() => chosenLanguage() ?? '')
  const pick = async (next: Language | '') => {
    const before = choice
    setChoice(next)
    setFailed(false)
    try {
      await setLanguage(next || null)
    } catch {
      setChoice(before)
      setFailed(true)
    }
  }
  return (
    <>
      <select
        className={className}
        aria-label={t('Language')}
        value={choice}
        onChange={(e) => void pick(e.target.value as Language | '')}
      >
        <option value="">{t('Same as this device')}</option>
        {Object.entries(LANGUAGES).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
      {failed && (
        <p className="scan-banner warn" role="alert">
          {t("Couldn't load that language. Connect to the internet and try again.")}
        </p>
      )}
    </>
  )
}
