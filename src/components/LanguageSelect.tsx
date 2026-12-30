import { useRef, useState } from 'react'
import { chosenLanguage, LANGUAGES, setLanguage, t, type Language } from '../i18n'
import Icon from './icons'

/** The languages under their own names, so anyone can find theirs whatever the app is in now. */
export default function LanguageSelect({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  const [choice, setChoice] = useState<Language | ''>(() => chosenLanguage() ?? '')
  const latest = useRef(0)
  const pick = async (next: Language | '') => {
    const mine = ++latest.current
    setChoice(next)
    setFailed(false)
    try {
      await setLanguage(next || null)
    } catch {
      // Another was picked while this one was failing: that one stands.
      if (mine !== latest.current) return
      setChoice(chosenLanguage() ?? '')
      setFailed(true)
    }
  }
  return (
    <>
      {/* The globe finds this for someone who can't read the language the app is in. */}
      <span className="language-select">
        <Icon name="globe" />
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
      </span>
      {failed && (
        <p className="scan-banner warn" role="alert">
          {t("Couldn't load that language. Connect to the internet and try again.")}
        </p>
      )}
    </>
  )
}
