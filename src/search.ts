import type { Expense } from './types'
import { cardCharge, currencyOf, formatMoney } from './types'

/**
 * As it can be typed. Amounts are shown with spaces that don't break, or thin
 * ones ("1 234,50 €" in French), and in Arabic with invisible marks around the
 * currency, none of which a keyboard gives.
 */
const plain = (text: string) =>
  text
    .replace(/[\u200e\u200f\u061c\u2066-\u2069]/g, '')
    .replace(/\s/g, ' ')
    .toLowerCase()

/**
 * Does this expense match a free-text search query on title, merchant, or
 * amount? Amount matches both the raw number ("12.34") and the formatted,
 * currency-symbol form ("$12.34"), so either is searchable. So does the amount
 * the card was charged, which is the one on the statement.
 */
export function expenseMatches(expense: Expense, query: string): boolean {
  const q = plain(query).trim()
  if (!q) return true
  // In whichever currency it was entered: the statement shows it all the same.
  const charges = ['USD', currencyOf(expense.homeCharge?.currency ?? '')]
  const amountMatches = (amount: number, currency: string) => {
    const shown = plain(formatMoney(amount, currency))
    // Without the marks between thousands too: "1234,50" finds "1.234,50 €".
    return amount.toFixed(2).includes(q) || shown.includes(q) || shown.replace(/(\d)[.,'’\s](?=\d{3}(?!\d))/g, '$1').includes(q)
  }
  return (
    plain(expense.title).includes(q) ||
    plain(expense.merchant).includes(q) ||
    amountMatches(expense.amount, expense.currency) ||
    charges.some((home) => {
      const charged = cardCharge(expense, home)
      return charged !== null && amountMatches(charged, home)
    })
  )
}
