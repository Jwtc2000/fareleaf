import type { Expense } from '../types'
import { dayLabel, dayNumbersByDate, formatMoney, formatShortDate, formatTotal, formatTripRange } from '../types'
import { foodBalanceForDate, formatFoodBalance } from '../mealAllowance'
import { LogoTitle } from './LogoTitle'
import { t, tMaybe, tn } from '../i18n'
import LanguageSelect from './LanguageSelect'

const SOURCE_URL = 'https://github.com/Jwtc2000/fareleaf'

// An invented trip. Its totals and meal balances come from the same functions
// as a real report's, so the sample cannot show a figure the app would not.
const ALLOWANCE = 60
const START = '2026-10-06'
const END = '2026-10-07'
const row = (id: string, date: string, title: string, category: string, amount: number): Expense => ({
  id,
  reportId: 'welcome-sample',
  title,
  merchant: '',
  amount,
  currency: 'USD',
  date,
  category,
  notes: '',
  position: 0,
  createdAt: 0,
  personalAmount: 0,
})
const SAMPLE: Expense[] = [
  row('w1', START, 'Flight to Denver', 'Travel', 284.6),
  row('w2', START, 'Lunch', 'Meals', 14.25),
  row('w3', START, 'Dinner', 'Meals', 31.8),
  row('w4', END, 'Hotel', 'Lodging', 189),
  row('w5', END, 'Breakfast', 'Meals', 12.4),
  row('w6', END, 'Taxi to the airport', 'Transport', 38.5),
]

function SampleReport() {
  const days = [...dayNumbersByDate(SAMPLE, START)]
  return (
    <figure className="welcome-sample">
      <figcaption>{t('Sample report')}</figcaption>
      <div className="welcome-sample-head">
        <div>
          <h2>{t('Denver site visit')}</h2>
          <p>
            {formatTripRange(START, END)} · {tn(SAMPLE.length, '{n} expense', '{n} expenses')}
          </p>
        </div>
        <strong>{formatTotal(SAMPLE)}</strong>
      </div>
      {days.map(([date, number]) => (
        <section key={date}>
          <h3>
            {dayLabel(number)} <span>{formatShortDate(date)}</span>
          </h3>
          <ul>
            {SAMPLE.filter((e) => e.date === date).map((e) => (
              <li key={e.id}>
                <span>{tMaybe(e.title)}</span>
                <span className="welcome-amount">{formatMoney(e.amount, e.currency)}</span>
              </li>
            ))}
          </ul>
          <p className="welcome-food">{formatFoodBalance(foodBalanceForDate(SAMPLE, date, ALLOWANCE))}</p>
        </section>
      ))}
    </figure>
  )
}

/** What someone who has never used the app sees first, before the terms. */
export default function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="welcome">
      <main>
        <div className="welcome-hero">
          <div className="welcome-inner">
            <div className="welcome-pitch">
              <LogoTitle />
              <h1>
                <span>{t('Trip receipts in.')}</span> <span>{t('A finished expense report out.')}</span>
              </h1>
              <p>{t('Free, no ads, and the code is public. Your receipts stay on your device.')}</p>
              <button type="button" className="btn welcome-start" onClick={onStart}>
                {t('Try it')}
              </button>
              <p className="welcome-fine">{t('No account and nothing to install.')}</p>
            </div>
            <SampleReport />
          </div>
        </div>
        <ol className="welcome-steps">
          <li>
            <h2>{t('Scan each receipt')}</h2>
            <p>{t('Take a photo. Fareleaf reads the merchant, date and amount for you to check.')}</p>
            <p>
              {t('It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.')}
            </p>
          </li>
          <li>
            <h2>{t('See the trip day by day')}</h2>
            <p>{t('Each receipt goes under its date, with your daily meal allowance worked out.')}</p>
          </li>
          <li>
            <h2>{t('Send one PDF')}</h2>
            <p>{t('Export a report with every receipt attached, or a CSV for a spreadsheet.')}</p>
          </li>
        </ol>
      </main>
      <footer className="welcome-footer">
        <LanguageSelect className="welcome-language" />
        <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
          {t('Source code')}
        </a>
        <a href="./docs/terms.html" target="_blank" rel="noopener noreferrer">
          {t('Terms of Use')}
        </a>
        <a href="./docs/privacy.html" target="_blank" rel="noopener noreferrer">
          {t('Privacy Policy')}
        </a>
        {/* Its own link here as in the About menu: RCW 19.373.020(1)(b) wants a
            separate and distinct one on the homepage, which this now is. */}
        <a href="./docs/consumer-health-data.html" target="_blank" rel="noopener noreferrer">
          {t('Consumer Health Data Privacy Policy')}
        </a>
      </footer>
    </div>
  )
}
