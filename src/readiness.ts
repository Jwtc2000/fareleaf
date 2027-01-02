import type { Expense, HomeFields, Report } from './types'
import { cardCharge, currencyOf as code, homeOf, homeTotal, rateOf } from './types'
import { billFor } from './bill'
import { t, tn, type Key } from './i18n'

/** Something an expense is missing that an expense system will usually ask for. */
export type ExpenseIssue = 'no-receipt' | 'no-date' | 'no-amount' | 'no-rate'

export const ISSUE_LABEL: Record<ExpenseIssue, Key> = {
  'no-receipt': 'No receipt',
  'no-date': 'No date',
  'no-amount': 'No amount',
  'no-rate': 'No exchange rate',
}

/** What this expense is missing, in the order a card shows it. `expenses` are the report's, one of which may hold its receipt. */
export function expenseIssues(expense: Expense, report: HomeFields, expenses: Expense[] = []): ExpenseIssue[] {
  const issues: ExpenseIssue[] = []
  // A drive has no receipt to give.
  if (!expense.imageId && !expense.mileage && !billFor(expense, expenses)) issues.push('no-receipt')
  if (!expense.date) issues.push('no-date')
  if (expense.amount === 0) issues.push('no-amount')
  const currency = code(expense.currency)
  if (rateOf(report, currency, expense.date) === null && cardCharge(expense, homeOf(report)) === null) issues.push('no-rate')
  return issues
}

/**
 * What is missing in the report's own settings, rather than in one expense: a
 * rate, or the allowance's currency. Advice only, like the issues above; an
 * export is never refused for them, since some expenses (a parking meter, a
 * toll) have no receipt to give.
 */
export function rateIssueLines(
  report: Pick<Report, 'dailyMealAllowance' | 'mealAllowanceCurrency'> & HomeFields,
  expenses: Expense[],
): string[] {
  const home = homeOf(report)
  const lines: string[] = []
  const unrated = new Set(
    expenses
      .filter((e) => rateOf(report, code(e.currency), e.date) === null && cardCharge(e, home) === null)
      .map((e) => code(e.currency)),
  )
  if (unrated.size) {
    const list = [...unrated].sort().join(', ')
    const leftOut = homeTotal(expenses, report).leftOut.join(', ')
    // Named only when some of a currency's expenses have a card charge, and so are in the total.
    lines.push(
      leftOut !== list
        ? tn(
            unrated.size,
            '{currencies} has no exchange rate, so the {home} total leaves out {expenses}',
            '{currencies} have no exchange rate, so the {home} total leaves out {expenses}',
            { currencies: list, expenses: leftOut, home },
          )
        : tn(
            unrated.size,
            '{currencies} has no exchange rate, so the {home} total leaves it out',
            '{currencies} have no exchange rate, so the {home} total leaves them out',
            { currencies: list, home },
          ),
    )
  }
  // A report from before 1.31.0: 60 is read as 60 of whatever a day's meals
  // are in, so a trip abroad may be measured against the wrong allowance.
  if (
    report.dailyMealAllowance &&
    !report.mealAllowanceCurrency &&
    expenses.some((e) => e.category === 'Meals' && code(e.currency) !== home)
  ) {
    lines.push(t('The meal allowance has no currency set. Add one in the report menu'))
  }
  return lines
}
