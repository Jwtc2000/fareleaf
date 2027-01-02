import { useState, type ReactNode } from 'react'
import { BackupTooLargeError, backupResult, exportBackup } from '../backup'
import { useScreen } from '../hooks/useScreen'
import { exportLanguage, LANGUAGES, t, tMaybe, tn, type Key } from '../i18n'
import { formatMileage } from '../mileage'
import { PDF_THEME_IDS, PDF_THEMES, pdfThemeOf } from '../pdfThemes'
import { getProfile } from '../profile'
import { formatMoney, formatTime } from '../types'
import Cover from './Cover'
import Icon from './icons'
import { PagePreview, pdfThemeName } from './PdfThemeSelect'

const usd = (amount: number) => formatMoney(amount, 'USD')

/** One line of an example: what, and how much. */
const line = (what: ReactNode, value: ReactNode, look: 'lead' | 'part' | 'look' = 'lead') => (
  <div className={look}>
    <bdi>{what}</bdi>
    <bdi>{value}</bdi>
  </div>
)

function Item({ title, text, children }: { title: Key; text: Key; children?: ReactNode }) {
  return (
    <div className="included-item">
      <div>
        <h3>{t(title)}</h3>
        <p>{t(text)}</p>
      </div>
      {children}
    </div>
  )
}

/** Everything the app does, each with a made-up example of what it gives. All of it is free. */
export default function IncludedScreen({ onBack }: { onBack: () => void }) {
  const heading = useScreen(t('Everything is included'))
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')

  const backUp = async () => {
    setBusy(true)
    setNote('')
    try {
      const done = await exportBackup()
      if (done) setNote(backupResult(done).text)
    } catch (err) {
      setNote(err instanceof BackupTooLargeError ? err.message : t('Backup failed — try again'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Cover
        tall
        theme={pdfThemeOf(getProfile())}
        back={
          <button className="icon-btn" onClick={onBack} aria-label={t('Back')}>
            <Icon name="chevron-left" size={22} />
          </button>
        }
      >
        <h1 ref={heading} tabIndex={-1}>
          {t('Everything is included')}
        </h1>
        <p>{t('Every feature is free, with no account and no ads.')}</p>
      </Cover>

      <main className="content included">
        <section>
          <h2>{t('Getting receipts in')}</h2>
          <Item title="Reads the receipt for you" text="Take a photo, or add a PDF or an email. Check what it filled in, and save.">
            <div className="specimen">
              {line('Harbor Cafe', usd(23.45))}
              {line(formatTime('12:38'), tMaybe('Meals'), 'part')}
            </div>
          </Item>
          <Item title="Adds a whole week at once" text="Choose all your photos together. They are sorted by date, and you see which ones need a look.">
            <div className="specimen">
              {line(tn(12, '{n} receipt', '{n} receipts'), usd(1284.6))}
              {line(tn(1, '{n} more expense to check', '{n} more expenses to check'), t('No amount'), 'look')}
            </div>
          </Item>
          <Item title="Handles other currencies" text="The rate for each date is looked up for you. Or enter exactly what your card was charged.">
            <div className="specimen">{line(formatMoney(42, 'EUR'), usd(46.2))}</div>
          </Item>
        </section>

        <section>
          <h2>{t('During the trip')}</h2>
          <Item title="Meal allowance, day by day" text="See what is left each day, without the meals your company skips.">
            <div className="specimen">
              {line(t('{used} of {allowance} used', { used: usd(48.2), allowance: usd(75) }), t('{amount} left', { amount: usd(26.8) }))}
              <span className="bar of" aria-hidden="true">
                <span style={{ width: '64%' }} />
              </span>
            </div>
          </Item>
          <Item title="Hotel bill splitting" text="Move breakfast or the minibar to its own category. Both keep the receipt.">
            <div className="specimen">
              {line(t('Hotel bill'), usd(214))}
              {line(tMaybe('Lodging'), usd(189), 'part')}
              {line(tMaybe('Meals'), usd(25), 'part')}
            </div>
          </Item>
          <Item title="Mileage" text="Enter the distance and your company's rate. The app never tracks where you are.">
            <div className="specimen">{line(formatMileage({ distance: 48, unit: 'mi', rate: 0.7 }, 'USD'), usd(33.6))}</div>
          </Item>
        </section>

        <section>
          <h2>{t('The finished report')}</h2>
          <Item title="PDF themes" text="A summary with the total, then a page for every receipt, in the look you choose.">
            <ul className="specimen-pages">
              {PDF_THEME_IDS.filter((id) => PDF_THEMES[id].scene).map((id) => (
                <li key={id}>
                  <PagePreview id={id} />
                  {pdfThemeName(id)}
                </li>
              ))}
            </ul>
          </Item>
          <Item title="Your own logo" text="Print your company's logo on the PDF in place of Fareleaf's." />
          <Item title="Reports in other languages" text="Use the app in one language and send the report in another.">
            <ul className="specimen-words">
              {Object.entries(LANGUAGES)
                .filter(([code]) => code !== exportLanguage())
                .map(([code, name]) => (
                  <li key={code} lang={code}>
                    <bdi>{name}</bdi>
                  </li>
                ))}
            </ul>
          </Item>
          <Item title="CSV, or copy it across" text="Open it in a spreadsheet, or copy each expense into your company's system." />
        </section>

        <section className="included-privacy">
          <h2>{t('Your receipts stay with you')}</h2>
          <p>{t('They are read and kept on this device, and never uploaded. The app works with no signal, too.')}</p>
          <p>{t("Keep a backup file, so that losing the phone doesn't lose the trip.")}</p>
          <button className="btn primary" disabled={busy} onClick={() => void backUp()}>
            {busy ? t('Working…') : t('Back up now')}
          </button>
          <p role="status">{note}</p>
        </section>
      </main>
    </>
  )
}
