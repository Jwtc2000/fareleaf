import type { DailyRate, Expense, HomeFields } from './types'
import { cardCharge, currencyOf, dailyRatesUsed, displayDecimals, formatMoney, formatTotal, homeOf, homeTotal, inHome, roundMoney, typedRateOf } from './types'
import { businessAmount, formatPersonalTotal, personalPortion } from './mealAllowance'

export interface ReportTotals {
  /** Everything spent, per currency: "$484.96 + €211.00". */
  spent: string
  /** The currency the totals are in, as a code. */
  home: string
  /** Everything spent in the home currency, or null when all of it was already in it or a rate is missing. */
  spentHome: string | null
  /** The employee's own charges, or null when there are none. In the home currency when the business total is. */
  personal: string | null
  /** What is left for the company: spending minus personal charges. In the home currency when every currency has a rate. */
  business: string
  /**
   * With a rate missing, the business total stays per currency, and this is
   * the part of it that can be converted. Null otherwise.
   */
  partialHome: string | null
  /** Currencies with no exchange rate. */
  missingRates: string[]
  /** What `partialHome` leaves out: "EUR", or "2 EUR expenses" when the rest have a card charge. */
  leftOut: string[]
  /** The rates used that the person typed, as "1 EUR = 1.1 USD". */
  rates: string[]
  /** The rates used that the app looked up, one for each day and currency. */
  dailyRates: DailyRate[]
  /** Any expense is in a currency other than the home currency. */
  hasForeign: boolean
}

/** The totals an exported report ends with. */
export function reportTotals(report: HomeFields, expenses: Expense[]): ReportTotals {
  const home = homeOf(report)
  const decimals = displayDecimals(home)
  const currencies = [...new Set(expenses.map((e) => currencyOf(e.currency)))].sort()
  const foreign = currencies.filter((c) => c !== home)
  const all = homeTotal(expenses, report, 'report')
  const personalHome = expenses.reduce((sum, e) => sum + (inHome(e, personalPortion(e), report) ?? 0), 0)
  // A currency whose every expense has its own card charge uses no rate.
  const rated = new Set(expenses.filter((e) => cardCharge(e, home) === null).map((e) => currencyOf(e.currency)))
  // Taken from the two rounded figures, so that the lines on the page add up.
  const businessHome = formatMoney(roundMoney(all.total, decimals) - roundMoney(personalHome, decimals), home, 'report')
  const personal = formatPersonalTotal(expenses, 'report')
  const complete = all.missingRates.length === 0
  const converted = foreign.length > 0 && complete
  return {
    spent: formatTotal(expenses, 'report', home),
    home,
    spentHome: converted ? formatMoney(all.total, home, 'report') : null,
    personal: personal && converted ? formatMoney(personalHome, home, 'report') : personal,
    business: complete ? businessHome : formatTotal(expenses.map((e) => ({ amount: businessAmount(e), currency: e.currency })), 'report'),
    partialHome: !complete && expenses.some((e) => inHome(e, e.amount, report) !== null) ? businessHome : null,
    missingRates: all.missingRates,
    leftOut: all.leftOut,
    hasForeign: foreign.length > 0,
    rates: foreign
      .filter((c) => rated.has(c) && typedRateOf(report, c) !== null)
      .map((c) => `1 ${c} = ${typedRateOf(report, c)} ${home}`),
    dailyRates: dailyRatesUsed(report, expenses),
  }
}

/** One expense in the home currency, or null when it has no card charge and its currency no rate. */
export function expenseInHome(expense: Expense, report: HomeFields): string | null {
  const amount = inHome(expense, expense.amount, report)
  return amount === null ? null : formatMoney(amount, homeOf(report), 'report')
}
