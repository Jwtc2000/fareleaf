import type { Expense } from './types'
import { currencyOf, displayDecimals, moneyDecimals, newId, roundMoney } from './types'

/** One item taken off a bill, as typed in the editor. */
export interface BillItem {
  title: string
  date: string
  category: string
  amount: number
}

/**
 * The bill this expense was split off. Undefined once the bill is deleted or in
 * another report. One level only: an item is never itself a bill, whatever a
 * restored file says, so that no expense can be hidden under itself.
 */
export function parentBill(expense: Expense, expenses: Expense[]): Expense | undefined {
  if (!expense.billId) return undefined
  return expenses.find((e) => e.id === expense.billId && e.reportId === expense.reportId && !e.billId)
}

/**
 * The bill whose receipt this expense is on, when it has none of its own.
 * Undefined when the bill has none either.
 */
export function billFor(expense: Expense, expenses: Expense[]): Expense | undefined {
  const bill = expense.imageId ? undefined : parentBill(expense, expenses)
  return bill?.imageId ? bill : undefined
}

/** What the items come to, without the stray digits of floating-point sums. */
export function itemsTotal(items: Pick<BillItem, 'amount'>[], currency: string): number {
  return roundMoney(
    items.reduce((sum, item) => sum + item.amount, 0),
    moneyDecimals(currency),
  )
}

/**
 * Take the items off a bill. The bill keeps its receipt and what is left of
 * its amount, and each item becomes an expense pointing to it, so the total of
 * the report stays as it was. A card charge is shared out by amount, to the
 * smallest coin there is (a whole yen), with the remainder on the bill, for the
 * same reason.
 */
export function splitBill(bill: Expense, items: BillItem[], now = Date.now()): { bill: Expense; items: Expense[] } {
  if (items.length === 0) return { bill, items: [] }
  const charged = bill.chargedUsd
  const homeCharge = bill.homeCharge
  // At least the smallest coin, as the field takes no charge of nothing.
  const share = (charge: number, item: BillItem, decimals: number) =>
    Math.max(10 ** -decimals, roundMoney((charge * item.amount) / bill.amount, decimals))
  // As shown, not as kept: three shares of 333.33 in yen print as 333 each, and
  // no longer add up to the 1,000 under them.
  const homeDecimals = homeCharge ? displayDecimals(currencyOf(homeCharge.currency)) : 0
  const split = items.map((item, i): Expense => ({
    id: newId(),
    reportId: bill.reportId,
    position: bill.position + 1 + i,
    title: item.title.trim() || bill.merchant || bill.title,
    merchant: bill.merchant,
    amount: item.amount,
    currency: bill.currency,
    date: item.date,
    category: item.category,
    notes: '',
    createdAt: now + 1 + i,
    personalAmount: 0,
    ...(charged !== undefined ? { chargedUsd: share(charged, item, 2) } : {}),
    ...(homeCharge ? { homeCharge: { ...homeCharge, amount: share(homeCharge.amount, item, homeDecimals) } } : {}),
    billId: bill.id,
  }))
  return {
    bill: {
      ...bill,
      amount: roundMoney(bill.amount - itemsTotal(items, bill.currency), moneyDecimals(bill.currency)),
      ...(charged !== undefined
        ? { chargedUsd: roundMoney(charged - split.reduce((sum, e) => sum + (e.chargedUsd ?? 0), 0), 2) }
        : {}),
      ...(homeCharge
        ? {
            homeCharge: {
              ...homeCharge,
              amount: roundMoney(homeCharge.amount - split.reduce((sum, e) => sum + (e.homeCharge?.amount ?? 0), 0), moneyDecimals(homeCharge.currency)),
            },
          }
        : {}),
    },
    items: split,
  }
}
