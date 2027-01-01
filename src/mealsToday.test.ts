import { describe, expect, it } from 'vitest'
import { mealsToday } from './mealsToday'
import type { Expense, Report } from './types'

const TODAY = '2026-12-15'

function trip(overrides: Partial<Report> = {}): Report {
  return {
    id: 'r1',
    name: 'Example trip',
    createdAt: 1,
    startDate: '2026-12-14',
    endDate: '2026-12-16',
    dailyMealAllowance: 60,
    mealAllowanceCurrency: 'USD',
    ...overrides,
  }
}

function meal(date: string, amount: number, overrides: Partial<Expense> = {}): Expense {
  return {
    id: `${date}-${amount}`,
    reportId: 'r1',
    position: 0,
    title: 'Lunch',
    merchant: 'Example Cafe',
    amount,
    currency: 'USD',
    date,
    category: 'Meals',
    notes: '',
    createdAt: 1,
    ...overrides,
  }
}

const shown = (report: Report, expenses: Expense[] = [], today = TODAY) => mealsToday([report], expenses, today) !== null

describe('mealsToday', () => {
  it("counts only today's meals on that trip", () => {
    const found = mealsToday(
      [trip()],
      [meal(TODAY, 36), meal('2026-12-14', 50), meal(TODAY, 9, { reportId: 'other' }), meal(TODAY, 80, { category: 'Travel' })],
      TODAY,
    )
    expect(found?.balance).toMatchObject({ used: 36, remaining: 24, over: false })
  })

  it('shows the whole allowance before the first meal of the day', () => {
    expect(mealsToday([trip()], [], TODAY)?.balance).toMatchObject({ used: 0, remaining: 60, currency: 'USD' })
  })

  it('shows from the first day of the trip to the last, and not outside them', () => {
    const days = ['2026-12-13', '2026-12-14', '2026-12-16', '2026-12-17']
    expect(days.map((day) => shown(trip(), [], day))).toEqual([false, true, true, false])
  })

  it('goes by the receipts, and a little beyond them, when the trip has no end date', () => {
    const open = trip({ startDate: '', endDate: '' })
    expect(shown(open)).toBe(false)
    expect(shown(open, [meal('2026-12-14', 10)])).toBe(true)
    expect(shown(open, [meal('2026-12-13', 10)])).toBe(true)
    expect(shown(open, [meal('2026-12-12', 10)])).toBe(false)
    expect(shown(trip({ endDate: '' }))).toBe(true)
  })

  it('is not kept going by a receipt with a date still to come', () => {
    const open = trip({ startDate: '', endDate: '' })
    expect(shown(open, [meal('2026-10-01', 10), meal('2027-08-01', 10)])).toBe(false)
    expect(shown(open, [meal('2026-12-14', 10), meal('2027-08-01', 10)])).toBe(true)
  })

  it('leaves out a filed report and one with no allowance', () => {
    expect(shown(trip({ filedAt: 5 }))).toBe(false)
    expect(shown(trip({ dailyMealAllowance: 0 }))).toBe(false)
    expect(shown(trip({ dailyMealAllowance: undefined }))).toBe(false)
  })

  it('takes the trip that started last when two overlap', () => {
    const later = trip({ id: 'r2', startDate: TODAY })
    expect(mealsToday([trip(), later], [], TODAY)?.report.id).toBe('r2')
    expect(mealsToday([later, trip()], [], TODAY)?.report.id).toBe('r2')
  })

  it('reads an allowance with no currency in that of the latest meal until today has one', () => {
    const old = trip({ mealAllowanceCurrency: undefined })
    const before = [meal('2026-12-13', 10), meal('2026-12-14', 20, { currency: 'EUR' })]
    expect(mealsToday([old], before, TODAY)?.balance.currency).toBe('EUR')
    expect(mealsToday([old], [...before, meal(TODAY, 5, { currency: 'GBP' })], TODAY)?.balance).toMatchObject({
      currency: 'GBP',
      used: 5,
    })
    expect(mealsToday([old], [], TODAY)?.balance.currency).toBe('USD')
  })

  it('leaves out the meals that do not count on the last day', () => {
    const report = trip({ lastDayMealsOff: ['dinner'] })
    expect(mealsToday([report], [meal('2026-12-16', 15)], '2026-12-16')?.balance).toMatchObject({ allowance: 40, remaining: 25 })
    // With no end date the latest receipt does not make today the last day.
    const open = { ...report, endDate: undefined }
    expect(mealsToday([open], [meal(TODAY, 15)], TODAY)?.balance).toMatchObject({ allowance: 60, remaining: 45 })
  })

  it('gives no figure for a meal it has no rate for', () => {
    expect(mealsToday([trip()], [meal(TODAY, 20, { currency: 'EUR' })], TODAY)?.balance.missingRates).toEqual(['EUR'])
  })
})
