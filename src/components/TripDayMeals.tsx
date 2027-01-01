import { useState } from 'react'
import { MEALS, currencyOf, formatMoney, type Meal, type Report } from '../types'
import { mealsOffAllowance } from '../mealAllowance'
import { t, type Key } from '../i18n'
import Icon from './icons'

const NAME = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' } satisfies Record<Meal, Key>
const AMOUNT = {
  breakfast: 'Breakfast amount',
  lunch: 'Lunch amount',
  dinner: 'Dinner amount',
} satisfies Record<Meal, Key>

/** What the amount fields hold, as typed. Blank is a third of the day. */
export type MealAmountDrafts = Partial<Record<Meal, string>>

export function draftsOf(amounts: Report['mealAmounts']): MealAmountDrafts {
  return Object.fromEntries(Object.entries(amounts ?? {}).map(([meal, amount]) => [meal, String(amount)]))
}

/** The amounts typed, leaving out blank fields. */
export function amountsOf(drafts: MealAmountDrafts): Partial<Record<Meal, number>> {
  const typed = MEALS.map((meal) => [meal, parseFloat(drafts[meal] ?? '')] as const)
  return Object.fromEntries(typed.filter(([, n]) => Number.isFinite(n)).map(([meal, n]) => [meal, Math.max(0, n)]))
}

interface Props {
  /** The daily allowance and its currency as typed. */
  daily: string
  currency: string
  firstOff: Meal[]
  lastOff: Meal[]
  amounts: MealAmountDrafts
  /** Given the change, not the new list: two quick taps both start from the list last drawn. */
  onFirstOff: (change: (off: Meal[]) => Meal[]) => void
  onLastOff: (change: (off: Meal[]) => Meal[]) => void
  onAmount: (meal: Meal, value: string) => void
  onAmountBlur?: (meal: Meal, input: HTMLInputElement) => void
}

/**
 * Which meals count on a trip's first and last day. Goes in a field grid, and
 * shows once there is a daily allowance.
 */
export default function TripDayMeals(props: Props) {
  const { currency, firstOff, lastOff, amounts } = props
  // Folded away for the many whose days all count. Only from the start, so
  // that checking the last meal again doesn't close it under the finger.
  const [open] = useState(firstOff.length > 0 || lastOff.length > 0)
  const daily = parseFloat(props.daily)
  if (!(daily > 0)) return null
  const off = MEALS.filter((meal) => firstOff.includes(meal) || lastOff.includes(meal))
  const day = (title: string, mealsOff: Meal[], onChange: Props['onFirstOff']) => (
    <fieldset className="day-meals">
      <legend>{title}</legend>
      {MEALS.map((meal) => (
        <label className="toggle-row" key={meal}>
          <input
            type="checkbox"
            checked={!mealsOff.includes(meal)}
            onChange={(e) => {
              const counts = e.target.checked
              onChange((latest) => MEALS.filter((m) => (m === meal ? !counts : latest.includes(m))))
            }}
          />
          <span>{t(NAME[meal])}</span>
        </label>
      ))}
      <span className="day-meals-total">
        {formatMoney(mealsOffAllowance(daily, mealsOff, amountsOf(amounts)), currencyOf(currency))}
      </span>
    </fieldset>
  )
  return (
    <details className="more-details" open={open}>
      <summary>
        {t('First and last day')} <Icon name="chevron-down" size={18} />
      </summary>
      <div className="field-grid">
        {day(t('First day meals'), firstOff, props.onFirstOff)}
        {day(t('Last day meals'), lastOff, props.onLastOff)}
        {off.map((meal) => (
          <label className="field" key={meal}>
            <span>{t(AMOUNT[meal])}</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder={(daily / 3).toFixed(2)}
              value={amounts[meal] ?? ''}
              onChange={(e) => props.onAmount(meal, e.target.value)}
              onBlur={(e) => props.onAmountBlur?.(meal, e.target)}
            />
          </label>
        ))}
        <p className="muted field-note">
          {t(
            "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.",
          )}
        </p>
      </div>
    </details>
  )
}
