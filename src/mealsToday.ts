import type { Expense, Report } from './types'
import { compareIsoDates, currencyOf, daysBetween, isEntryDate, tripRange } from './types'
import { reportFoodBalance, type FoodBalance } from './mealAllowance'
import { SLACK_DAYS } from './filing'

export interface MealsToday {
  report: Report
  balance: FoodBalance
}

/**
 * Whether a trip is under way on `today`. With an end date, it is until then.
 * Without one the last day is only known from the receipts so far, so the trip
 * runs on for SLACK_DAYS after the latest: the next morning, before breakfast
 * is scanned, is still the trip.
 */
function underWay(report: Report, start: string, end: string, today: string): boolean {
  if (!start || compareIsoDates(start, today) > 0) return false
  const lastDaySet = !!report.endDate && isEntryDate(report.endDate)
  return daysBetween(end || start, today) <= (lastDaySet ? 0 : SLACK_DAYS)
}

/**
 * An allowance from before 1.31.0 has no currency and is read as being in that
 * of the day's meals. Before the day's first meal there is none to go by, and
 * the trip's latest meal says more than a dollar sign would.
 */
function withLikelyCurrency(report: Report, expenses: Expense[], today: string): Report {
  if (report.mealAllowanceCurrency?.trim()) return report
  const meals = expenses.filter((e) => e.category === 'Meals')
  if (meals.length === 0 || meals.some((e) => e.date === today)) return report
  const latest = meals.reduce((a, b) => (compareIsoDates(b.date, a.date) > 0 ? b : a))
  return { ...report, mealAllowanceCurrency: currencyOf(latest.currency) }
}

/**
 * What is left of today's meal allowance on the trip under way, for the top of
 * the home screen. Null with no such trip. When trips overlap it is the one
 * that started last, as when a receipt is filed (filing.ts); a filed report is
 * finished with, and one with no allowance has nothing to show.
 */
export function mealsToday(reports: Report[], expenses: Expense[], today: string): MealsToday | null {
  let best: { report: Report; own: Expense[]; start: string } | null = null
  for (const report of reports) {
    if (report.filedAt || !report.dailyMealAllowance) continue
    const own = expenses.filter((e) => e.reportId === report.id)
    // A date still to come is a misread one, or a ticket for later. It would
    // keep a trip with no end date under way until then.
    const { start, end } = tripRange(report, own.filter((e) => compareIsoDates(e.date, today) <= 0))
    if (!underWay(report, start, end, today)) continue
    if (!best || compareIsoDates(start, best.start) > 0) best = { report, own, start }
  }
  if (!best) return null
  const balance = reportFoodBalance(withLikelyCurrency(best.report, best.own, today), best.own, today)
  return balance && { report: best.report, balance }
}
