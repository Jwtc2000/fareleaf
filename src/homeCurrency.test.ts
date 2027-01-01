import { beforeEach, describe, expect, it } from 'vitest'
import { currencyUsedIn } from './capture'
import { buildExpenseCsv } from './csv'
import { changedSinceExport, contentFingerprint } from './exportState'
import { makeRecoveredReport, makeReportFor } from './filing'
import { foodBalanceForDate } from './mealAllowance'
import { expenseIssues, reportIssueLines } from './readiness'
import { reportTotals } from './reportTotals'
import { expenseMatches } from './search'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from './test/sampleReport'
import { chargesToSave, homeTotal, inHome, withRate, type Expense, type Report } from './types'

const expense = (e: Partial<Expense>): Expense => ({
  id: 'e', reportId: 'r', position: 0, title: 'Sample', merchant: '', amount: 10, currency: 'EUR', date: '2026-12-14',
  category: 'Meals', notes: '', createdAt: 1, imageId: 'i', ...e,
})
const EURO: Report = { id: 'r', name: 'R', createdAt: 1, homeCurrency: 'EUR', homeRates: { 'USD/EUR': 0.9, 'GBP/EUR': 1.2 } }

beforeEach(() => localStorage.clear())

describe('a report with a home currency', () => {
  it('converts to it, and leaves what is already in it alone', () => {
    expect(inHome(expense({ amount: 12.34 }), 12.34, EURO)).toBe(12.34)
    expect(inHome(expense({ amount: 50, currency: 'usd' }), 50, EURO)).toBe(45)
  })

  it('never reads a US dollar rate, or one for another home currency, as its own', () => {
    const report = { ...EURO, exchangeRates: { GBP: 1.3, USD: 9 }, homeRates: { 'GBP/CHF': 1.1 } }
    expect(homeTotal([expense({ currency: 'GBP' }), expense({ currency: 'USD' })], report)).toMatchObject({ total: 0, missingRates: ['GBP', 'USD'] })
    expect(expenseIssues(expense({ currency: 'USD' }), report)).toEqual(['no-rate'])
  })

  it('uses a card charge only in the currency it was made in', () => {
    const dinner = expense({ amount: 100, currency: 'GBP', chargedUsd: 130, homeCharge: { amount: 118, currency: 'EUR' } })
    expect(inHome(dinner, 100, EURO)).toBe(118)
    expect(inHome(dinner, 25, EURO)).toBe(29.5)
    expect(inHome(dinner, 100, undefined)).toBe(130)
    expect(inHome(dinner, 100, { homeCurrency: 'CHF' })).toBeNull()
  })

  it('rounds to whole units for a currency with no decimals, so the rows add up to the total', () => {
    const yen = { homeCurrency: 'JPY', homeRates: { 'USD/JPY': 150.123 } }
    const rows = [1, 2, 3].map((n) => expense({ id: String(n), amount: 3.33, currency: 'USD' }))
    expect(inHome(rows[0], 3.33, yen)).toBe(500)
    expect(reportTotals(yen, rows)).toMatchObject({ spentHome: '¥1,500', business: '¥1,500', rates: ['1 USD = 150.123 JPY'] })
  })

  it('takes personal charges off in it', () => {
    expect(reportTotals(EURO, [expense({ amount: 50, currency: 'USD', personalAmount: 10 }), expense({ amount: 5 })])).toMatchObject({
      home: 'EUR', spentHome: '€50.00', personal: '€9.00', business: '€41.00', missingRates: [],
    })
  })

  it('converts meals to an allowance in any currency through it', () => {
    const meals = [expense({ amount: 60, currency: 'USD' })]
    expect(foodBalanceForDate(meals, '2026-12-14', 60, 'EUR', EURO)).toMatchObject({ used: 54 })
    expect(foodBalanceForDate(meals, '2026-12-14', 60, 'GBP', EURO)).toMatchObject({ used: 45 })
  })

  it('names it in the CSV and in what an export is missing', () => {
    const [head, row] = buildExpenseCsv(EURO, [expense({ amount: 50, currency: 'USD' })], 'P-1').split('\r\n')
    expect(head).toMatch(/,Amount in EUR,Personal Amount in EUR,Report Name,Project Number,Exchange Rate to EUR$/)
    expect(row).toMatch(/,45\.00,0\.00,R,P-1,0\.9$/)
    expect(reportIssueLines(EURO, [expense({ currency: 'CHF' })])).toEqual(['CHF has no exchange rate, so the EUR total leaves it out'])
  })

  it('is part of what an export is compared by', () => {
    const list = [expense({ amount: 50, currency: 'GBP' })]
    const exported = { ...EURO, exportedAt: 5, exportedContent: contentFingerprint(EURO, list) }
    expect(changedSinceExport(exported, list)).toBe(false)
    expect(changedSinceExport(withRate(exported, 'GBP', 1.3), list)).toBe(true)
    expect(changedSinceExport(exported, [{ ...list[0], homeCharge: { amount: 60, currency: 'EUR' } }])).toBe(true)
    // Kept from another home currency: not in the file.
    expect(changedSinceExport({ ...exported, homeRates: { ...exported.homeRates, 'GBP/CHF': 1.1 } }, list)).toBe(false)
  })
})

it('a report exported before the choice existed keeps its fingerprint', () => {
  // Worked out by 1.55.0 for the same report.
  expect(contentFingerprint(SAMPLE_REPORT, SAMPLE_EXPENSES)).toBe('1:28b4e1rnbib')
})

it('a new report starts with the one in the profile, and with none for US dollars', () => {
  expect(makeReportFor('2026-12-14', [])).not.toHaveProperty('homeCurrency')
  localStorage.setItem('br.profile', JSON.stringify({ homeCurrency: 'GBP' }))
  expect(makeReportFor('2026-12-14', []).homeCurrency).toBe('GBP')
  expect(makeRecoveredReport().homeCurrency).toBe('GBP')
  localStorage.setItem('br.profile', JSON.stringify({ homeCurrency: 'pounds' }))
  expect(makeReportFor('2026-12-14', [])).not.toHaveProperty('homeCurrency')
})

it('a bare "$" is in the home currency when that is written so', () => {
  expect(currencyUsedIn([], 'r', true, 'CAD')).toBe('CAD')
  expect(currencyUsedIn([], 'r', true, 'EUR')).toBe('USD')
  expect(currencyUsedIn([], 'r', false, 'CAD')).toBeNull()
})

it('a card charge in any home currency can be searched for', () => {
  const dinner = expense({ amount: 100, currency: 'GBP', homeCharge: { amount: 118.4, currency: 'EUR' } })
  expect(expenseMatches(dinner, '118.40')).toBe(true)
  expect(expenseMatches(dinner, '130')).toBe(false)
})

describe('the charges saved with an expense', () => {
  const both = { chargedUsd: 130, homeCharge: { amount: 118, currency: 'EUR' } }
  it('keeps the one not shown while the amount stands', () => {
    expect(chargesToSave(131, 'USD', both)).toEqual({ ...both, chargedUsd: 131 })
    expect(chargesToSave(119, 'EUR', both)).toEqual({ ...both, homeCharge: { amount: 119, currency: 'EUR' } })
    expect(chargesToSave(undefined, 'EUR', both)).toEqual({ chargedUsd: 130 })
    expect(chargesToSave(undefined, 'GBP', both)).toEqual(both)
  })
  it('drops it once the amount has changed', () => {
    expect(chargesToSave(131, 'USD', undefined)).toEqual({ chargedUsd: 131 })
    expect(chargesToSave(undefined, 'EUR', undefined)).toEqual({})
  })
})
