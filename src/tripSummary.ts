import type { Expense, Report } from './types'
import { dayNumbersByDate, formatMoney, formatTotal, homeOf, homeTotal, inHome, moneyDecimals, roundMoney } from './types'
import { expenseIssues, type ExpenseIssue } from './readiness'
import { reportFoodBalance, type FoodBalance } from './mealAllowance'

export interface DaySpending {
  /** yyyy-mm-dd, or blank for the expenses with no date. */
  date: string
  /** Undefined for the expenses with no date. */
  dayNumber?: number
  /** In the report's home currency, without what has no rate. */
  amount: number
}

/** What was spent on each day there is an expense for, in order, and last what has no date. */
export function spendingByDay(report: Report, expenses: Expense[]): DaySpending[] {
  const numbers = dayNumbersByDate(expenses, report.startDate)
  return [...sums(report, expenses, (e) => e.date)]
    .sort(([a], [b]) => (!a || !b ? (a ? -1 : 1) : a < b ? -1 : 1))
    .map(([date, amount]) => ({ date, dayNumber: numbers.get(date), amount }))
}

/** What was spent in each category, the largest first. */
export function spendingByCategory(report: Report, expenses: Expense[]): { category: string; amount: number }[] {
  return [...sums(report, expenses, (e) => e.category || 'Other')]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}

function sums(report: Report, expenses: Expense[], keyOf: (e: Expense) => string): Map<string, number> {
  const decimals = moneyDecimals(homeOf(report))
  const totals = new Map<string, number>()
  for (const e of expenses) {
    const amount = inHome(e, e.amount, report)
    if (amount === null) continue
    totals.set(keyOf(e), roundMoney((totals.get(keyOf(e)) ?? 0) + amount, decimals))
  }
  return totals
}

/** Each day's meals against the allowance, as the day headers of the report give it. None without an allowance. */
export function mealsByDay(report: Report, expenses: Expense[]): { date: string; balance: FoodBalance }[] {
  const dates = [...dayNumbersByDate(expenses, report.startDate).keys()].sort()
  return dates.flatMap((date) => {
    const balance = reportFoodBalance(report, expenses, date)
    return balance ? [{ date, balance }] : []
  })
}

/** The report's total: one figure in the home currency, or one per currency while a rate is missing. */
export function summaryTotal(report: Report, expenses: Expense[]): string {
  const home = homeOf(report)
  const { total, missingRates } = homeTotal(expenses, report)
  return missingRates.length > 0 ? formatTotal(expenses, undefined, home) : formatMoney(total, home)
}

/** The expenses missing something of their own. A missing exchange rate is the report's, and is not among them. */
export function expensesToCheck(report: Report, expenses: Expense[]): { expense: Expense; issues: ExpenseIssue[] }[] {
  return expenses.flatMap((expense) => {
    const issues = expenseIssues(expense, report, expenses).filter((issue) => issue !== 'no-rate')
    return issues.length > 0 ? [{ expense, issues }] : []
  })
}

/** A bar's length, from 0 to 1. A refund larger than the rest has none. */
export function shareOf(amount: number, largest: number): number {
  return largest > 0 ? Math.max(0, amount / largest) : 0
}

