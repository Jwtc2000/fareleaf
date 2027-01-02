import { afterEach, describe, expect, it, vi } from 'vitest'
import { lookUpRates, mayLookUp, neededRates, withDailyRates } from './rates'
import { buildExpenseCsv } from './csv'
import { contentFingerprint } from './exportState'
import { reportFoodBalance } from './mealAllowance'
import { reportTotals } from './reportTotals'
import { homeTotal, rateOf, withRate, type Expense, type Report } from './types'

const TODAY = '2026-12-20'
const report: Report = { id: 'r', name: 'Trip', createdAt: 1 }
let n = 0
const expense = (over: Partial<Expense>): Expense => ({
  id: `e${++n}`, reportId: 'r', position: n, title: 'Lunch', merchant: 'Cafe', amount: 10, currency: 'EUR',
  date: '2026-12-14', category: 'Other', notes: '', createdAt: 1, ...over,
})
const answer = (body: unknown, status = 200) =>
  vi.fn(async (_url: string) => ({ ok: status < 400, status, json: async () => body }) as Response)

afterEach(() => vi.unstubAllGlobals())

describe('which rates are needed', () => {
  it('one for each day of a foreign currency', () => {
    const list = [expense({}), expense({}), expense({ date: '2026-12-16' }), expense({ currency: 'usd' }), expense({ currency: 'GBP' })]
    expect([...neededRates(report, list, TODAY)]).toEqual([['EUR', ['2026-12-14', '2026-12-16']], ['GBP', ['2026-12-14']]])
  })

  it('none for a typed rate, a card charge, a kept rate, a day to come, no date, or what is no currency', () => {
    expect(neededRates({ ...report, exchangeRates: { EUR: 1.1 } }, [expense({})], TODAY).size).toBe(0)
    expect(neededRates({ ...report, dailyRates: { '2026-12-14 EUR/USD': 1.17 } }, [expense({})], TODAY).size).toBe(0)
    const list = [expense({ chargedUsd: 12 }), expense({ date: '2026-12-21' }), expense({ date: '' }), expense({ currency: '€' })]
    expect(neededRates(report, list, TODAY).size).toBe(0)
  })

  it("the allowance's currency on a day with a meal in another", () => {
    const abroad = { ...report, dailyMealAllowance: 60, mealAllowanceCurrency: 'GBP' }
    expect([...neededRates(abroad, [expense({ category: 'Meals' })], TODAY).keys()]).toEqual(['EUR', 'GBP'])
    expect([...neededRates(abroad, [expense({ category: 'Meals', currency: 'GBP' })], TODAY).keys()]).toEqual(['GBP'])
  })

  it('leaves a filed report alone, and an exported one until it changes', () => {
    const list = [expense({})]
    const exported = { ...report, exportedAt: 5, exportedContent: contentFingerprint(report, list) }
    expect(mayLookUp(report, list)).toBe(true)
    expect(mayLookUp({ ...report, filedAt: 5 }, list)).toBe(false)
    expect(mayLookUp(exported, list)).toBe(false)
    expect(mayLookUp(exported, [...list, expense({})])).toBe(true)
  })
})

describe('looking them up', () => {
  it('sends the currencies and the dates, and takes the latest rate published by each day', async () => {
    const fetched = answer([
      { date: '2026-12-11', base: 'EUR', quote: 'USD', rate: 1.16 },
      { date: '2026-12-14', base: 'EUR', quote: 'USD', rate: 1.17 },
    ])
    vi.stubGlobal('fetch', fetched)
    const found = await lookUpRates(new Map([['EUR', ['2026-12-12', '2026-12-14', '2026-12-15']]]), 'USD')
    expect(fetched.mock.calls.map(([url]) => url)).toEqual([
      'https://api.frankfurter.dev/v2/rates?base=EUR&quotes=USD&from=2026-12-12&to=2026-12-15',
    ])
    expect(found).toEqual({
      failed: false,
      rates: { '2026-12-12 EUR/USD': 1.16, '2026-12-14 EUR/USD': 1.17, '2026-12-15 EUR/USD': 1.17 },
    })
  })

  it('asks for days far apart separately', async () => {
    const fetched = answer([])
    vi.stubGlobal('fetch', fetched)
    await lookUpRates(new Map([['EUR', ['2024-01-05', '2026-12-14']]]), 'USD')
    expect(fetched).toHaveBeenCalledTimes(2)
  })

  it('takes nothing stale, for another pair, or malformed', async () => {
    vi.stubGlobal('fetch', answer([
      { date: '2026-11-01', base: 'EUR', quote: 'USD', rate: 1.1 },
      { date: '2026-12-14', base: 'USD', quote: 'EUR', rate: 0.85 },
      { date: '2026-12-14', base: 'EUR', quote: 'USD', rate: '1.17' },
      { date: '2026-12-14', base: 'EUR', quote: 'USD', rate: -1 },
      null,
    ]))
    expect(await lookUpRates(new Map([['EUR', ['2026-12-14']]]), 'USD')).toEqual({ failed: false, rates: {} })
  })

  it('tells no answer from no rate', async () => {
    const needed = new Map([['EUR', ['2026-12-14']]])
    vi.stubGlobal('fetch', answer({ message: 'invalid currency' }, 422))
    expect(await lookUpRates(needed, 'USD')).toEqual({ failed: false, rates: {} })
    vi.stubGlobal('fetch', answer({}, 503))
    expect((await lookUpRates(needed, 'USD')).failed).toBe(true)
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('offline'))))
    expect((await lookUpRates(needed, 'USD')).failed).toBe(true)
  })

  it('never replaces a rate a report has, or adds one for an earlier home currency', () => {
    const kept = { ...report, dailyRates: { '2026-12-14 EUR/USD': 1.17 } }
    expect(withDailyRates(kept, { '2026-12-14 EUR/USD': 1.2, '2026-12-15 EUR/USD': 1.18 }, 'USD')?.dailyRates).toEqual({
      '2026-12-14 EUR/USD': 1.17, '2026-12-15 EUR/USD': 1.18,
    })
    expect(withDailyRates({ ...report, homeCurrency: 'GBP' }, { '2026-12-14 EUR/USD': 1.2 }, 'USD')).toBeNull()
  })
})

describe('the figures', () => {
  const rated = { ...report, dailyRates: { '2026-12-14 EUR/USD': 1.17, '2026-12-15 EUR/USD': 1.2 } }
  const list = [expense({}), expense({ date: '2026-12-15' })]

  it('convert each expense with the rate of its date', () => {
    expect(homeTotal(list, rated).total).toBeCloseTo(23.7)
    expect(reportTotals(rated, list).dailyRates.map((r) => r.rate)).toEqual([1.17, 1.2])
    expect(reportTotals(rated, list).rates).toEqual([])
    const rows = buildExpenseCsv(rated, list, '').split('\r\n')
    expect(rows[1].endsWith(',1.17')).toBe(true)
    expect(rows[2].endsWith(',1.2')).toBe(true)
  })

  it('go by a typed rate first, and by the looked-up ones again once it is cleared', () => {
    const typed = withRate(rated, 'EUR', 1.1)
    expect(homeTotal(list, typed).total).toBeCloseTo(22)
    expect(reportTotals(typed, list)).toMatchObject({ rates: ['1 EUR = 1.1 USD'], dailyRates: [] })
    expect(rateOf(withRate(typed, 'EUR', null), 'EUR', '2026-12-15')).toBe(1.2)
  })

  it('count a meal against the allowance with the rate of its day', () => {
    const fed = { ...rated, dailyMealAllowance: 60, mealAllowanceCurrency: 'USD' }
    const meals = list.map((e) => ({ ...e, category: 'Meals' }))
    expect(reportFoodBalance(fed, meals, '2026-12-15')?.used).toBe(12)
  })

  it('change the fingerprint only where a looked-up rate counts', () => {
    expect(contentFingerprint(rated, list)).not.toBe(contentFingerprint(report, list))
    const dollars = list.map((e) => ({ ...e, currency: 'USD' }))
    expect(contentFingerprint(rated, dollars)).toBe(contentFingerprint(report, dollars))
  })
})
