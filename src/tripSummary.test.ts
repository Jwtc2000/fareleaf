import { describe, expect, it } from 'vitest'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from './test/sampleReport'
import { expensesToCheck, mealsByDay, shareOf, spendingByCategory, spendingByDay, summaryTotal } from './tripSummary'
import { homeTotal } from './types'

const RATED = { ...SAMPLE_REPORT, exchangeRates: { EUR: 1.1, GBP: 1.25 } }
const cents = (n: number) => Math.round(n * 100)

describe('what the trip summary adds up', () => {
  it('lists the days in order, without what has no rate, and what has no date last', () => {
    expect(spendingByDay(SAMPLE_REPORT, SAMPLE_EXPENSES).map((d) => [d.date, d.amount])).toEqual([
      ['2026-09-12', 412.3],
      ['2026-09-14', 54.65],
      ['2026-09-15', 232.1],
      ['2026-09-16', 5.02],
      ['', 12.99],
    ])
  })

  it('numbers the days as the report does, so that their colors match', () => {
    const days = spendingByDay(SAMPLE_REPORT, SAMPLE_EXPENSES)
    expect(days[days.length - 1].dayNumber).toBeUndefined()
    expect(days.find((d) => d.date === '2026-09-14')?.dayNumber).toBe(1)
  })

  it('adds up to the total by day and by category', () => {
    const total = cents(homeTotal(SAMPLE_EXPENSES, RATED).total)
    const sum = (list: { amount: number }[]) => cents(list.reduce((n, x) => n + x.amount, 0))
    expect(sum(spendingByDay(RATED, SAMPLE_EXPENSES))).toBe(total)
    expect(sum(spendingByCategory(RATED, SAMPLE_EXPENSES))).toBe(total)
  })

  it('puts the largest category first', () => {
    expect(spendingByCategory(RATED, SAMPLE_EXPENSES).map((c) => c.category)).toEqual(['Travel', 'Lodging', 'Meals', 'Supplies'])
  })

  it('gives one total once every currency has a rate, and one for each until then', () => {
    expect(summaryTotal(RATED, SAMPLE_EXPENSES)).toBe('$722.69')
    expect(summaryTotal(SAMPLE_REPORT, SAMPLE_EXPENSES).split(' + ')).toHaveLength(3)
  })

  it('has meals only where the report has an allowance', () => {
    expect(mealsByDay(RATED, SAMPLE_EXPENSES).map((d) => d.date)).toContain('2026-09-15')
    expect(mealsByDay({ ...RATED, dailyMealAllowance: undefined }, SAMPLE_EXPENSES)).toEqual([])
  })

  it('leaves a missing rate out of what to check in an expense', () => {
    const withReceipts = SAMPLE_EXPENSES.map((e) => ({ ...e, imageId: 'i' }))
    expect(expensesToCheck(SAMPLE_REPORT, withReceipts).map((c) => [c.expense.id, c.issues])).toEqual([['s8', ['no-date']]])
  })

  it('draws no bar for a refund, or where nothing was spent', () => {
    expect([shareOf(5, 10), shareOf(-5, 10), shareOf(0, 0)]).toEqual([0.5, 0, 0])
  })
})
