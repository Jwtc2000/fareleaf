import { useLayoutEffect, useState } from 'react'
import type { Expense, Report } from '../types'
import { formatMoney, todayIso } from '../types'
import { foodUsedShare, formatFoodShort, type FoodBalance } from '../mealAllowance'
import { updateReport } from '../db'
import { useDailyRates } from '../hooks/useDailyRates'
import { mealsToday } from '../mealsToday'
import { t } from '../i18n'
import Icon from './icons'

/** The line under the figure: what it is made of, or what to do when there is none. */
function detail(balance: FoodBalance): string {
  if (balance.mixed) return t("Set the allowance's currency in the report's menu")
  if (balance.missingRates.length > 0) return t("Add the exchange rate in the report's menu")
  return t('{used} of {allowance} used', {
    used: formatMoney(balance.used, balance.currency),
    allowance: formatMoney(balance.allowance, balance.currency),
  })
}

interface Props {
  reports: Report[]
  expenses: Expense[]
  onOpenReport: (id: string) => void
  /** A rate was looked up and saved with a report. */
  onRates: () => void
}

/** What is left to spend on meals today, at the top of the home screen during a trip. */
export default function MealsTodayCard({ reports, expenses, onOpenReport, onRates }: Props) {
  // Read again on coming back to the app: an installed app stays open in the
  // background overnight, and would show yesterday's figure at breakfast.
  const [today, setToday] = useState(todayIso)
  // A layout effect, so that it is listening as soon as the card is on screen.
  useLayoutEffect(() => {
    const check = () => setToday(todayIso())
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [])

  const meals = mealsToday(reports, expenses, today)
  // Only when today's figure waits for it: the rest is looked up with the report open.
  const waiting = meals && meals.balance.missingRates.length > 0 ? meals.report : null
  const own = waiting ? expenses.filter((e) => e.reportId === waiting.id) : []
  const lookup = useDailyRates(waiting, own, async (change) => {
    if (!waiting) return
    await updateReport(waiting.id, change)
    onRates()
  })
  if (!meals) return null
  const { report, balance } = meals
  return (
    <button
      type="button"
      className={`meals-today${balance.over ? ' over' : ''}`}
      onClick={() => onOpenReport(report.id)}
    >
      <span className="meals-today-text">
        <span className="meals-today-label">
          <Icon name={balance.over ? 'warning' : 'meal'} size={16} /> {t('Meals today')}
        </span>
        <span className="meals-today-trip">{report.name}</span>
      </span>
      <span className="meals-today-figures">
        <strong>{formatFoodShort(balance)}</strong>
        <span className="meals-today-detail">{lookup.busy ? t('Looking up rates…') : detail(balance)}</span>
      </span>
      <span className="meals-today-used" aria-hidden="true" style={{ width: `${foodUsedShare(balance) * 100}%` }} />
    </button>
  )
}
