import { describe, expect, it } from 'vitest'
import { billFor, splitBill } from './bill'
import { expenseIssues } from './readiness'
import { foodBalanceForDate } from './mealAllowance'
import type { Expense } from './types'

const hotel: Expense = {
  id: 'h', reportId: 'r', position: 3, title: 'Hotel', merchant: 'Sample Hotel', amount: 300.3, currency: 'EUR',
  date: '2026-12-09', category: 'Lodging', notes: 'n', imageId: 'i', createdAt: 1, personalAmount: 5, chargedUsd: 333.33,
}
const food = { title: ' Dinner ', date: '2026-12-08', category: 'Meals', amount: 30.1 }

describe('splitting a bill', () => {
  it('keeps the total and the card charge to the cent', () => {
    const { bill, items } = splitBill(hotel, [food, { ...food, amount: 0.2 }, { ...food, amount: 70 }])
    expect(bill).toMatchObject({ id: 'h', amount: 200, personalAmount: 5, imageId: 'i', notes: 'n' })
    const cents = [bill, ...items].map((e) => Math.round((e.chargedUsd ?? 0) * 100))
    expect(cents.reduce((a, b) => a + b)).toBe(33333)
    expect(items[0]).toMatchObject({ title: 'Dinner', merchant: 'Sample Hotel', billId: 'h', currency: 'EUR', amount: 30.1 })
    expect(items[0].imageId).toBeUndefined()
  })

  it('shares out a charge in another home currency too, in its own smallest coin', () => {
    const charged = { ...hotel, chargedUsd: undefined, homeCharge: { amount: 1000.555, currency: 'KWD' } }
    const { bill, items } = splitBill(charged, [food, { ...food, amount: 70 }])
    const parts = [bill, ...items].map((e) => e.homeCharge!)
    expect(parts.every((c) => c.currency === 'KWD')).toBe(true)
    expect(Math.round(parts.reduce((sum, c) => sum + c.amount * 1000, 0))).toBe(1000555)
    expect(items[0].homeCharge!.amount).toBe(100.289)
    expect(items[0].chargedUsd).toBeUndefined()
  })

  // 333.33 three times printed as 333 three times over a total of 1,000.
  it('shares out a yen charge in whole yen', () => {
    const charged = { ...hotel, amount: 300, chargedUsd: undefined, homeCharge: { amount: 1000, currency: 'JPY' } }
    const { bill, items } = splitBill(charged, [{ ...food, amount: 100 }, { ...food, amount: 100 }])
    expect([bill, ...items].map((e) => e.homeCharge!.amount)).toEqual([334, 333, 333])
  })

  it('changes nothing with no items', () => {
    expect(splitBill(hotel, [])).toEqual({ bill: hotel, items: [] })
  })

  it('counts the food toward the allowance on its own day', () => {
    const { bill, items } = splitBill(hotel, [food])
    expect(foodBalanceForDate([bill, ...items], '2026-12-08', 60, 'EUR').used).toBe(30.1)
  })

  it("counts the bill's receipt as the item's, until the bill is gone, moved or has none", () => {
    const { bill, items } = splitBill(hotel, [food])
    const issues = (b: Expense | null) => expenseIssues(items[0], {}, b ? [b, items[0]] : [items[0]])
    expect(issues(bill)).not.toContain('no-receipt')
    for (const b of [null, { ...bill, reportId: 'other' }, { ...bill, imageId: undefined }]) {
      expect(issues(b)).toContain('no-receipt')
    }
    expect(billFor({ ...items[0], imageId: 'own' }, [bill])).toBeUndefined()
  })
})
