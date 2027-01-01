import { describe, expect, it } from 'vitest'
import { expenseIssues, rateIssueLines } from './readiness'
import type { Expense } from './types'

function expense(overrides: Partial<Expense> = {}): Expense {
  return {
    id: 'e',
    reportId: 'r',
    position: 0,
    title: 't',
    merchant: 'm',
    amount: 10,
    currency: 'USD',
    date: '2026-12-14',
    category: 'Meals',
    notes: '',
    createdAt: 1,
    imageId: 'img',
    ...overrides,
  }
}

describe('expenseIssues', () => {
  it('finds nothing wrong with a complete expense', () => {
    expect(expenseIssues(expense(), {})).toEqual([])
  })

  it('names what is missing', () => {
    expect(expenseIssues(expense({ imageId: undefined, date: '', amount: 0, currency: 'CAD' }), {})).toEqual([
      'no-receipt',
      'no-date',
      'no-amount',
      'no-rate',
    ])
  })

  it('asks for no receipt for a drive', () => {
    const drive = expense({ imageId: undefined, mileage: { distance: 42, unit: 'mi', rate: 0.725 } })
    expect(expenseIssues(drive, {})).toEqual([])
  })

  it('counts a set rate, whatever the case of the code', () => {
    expect(expenseIssues(expense({ currency: 'cad' }), { exchangeRates: { CAD: 0.72 } })).toEqual([])
  })
})

describe('rateIssueLines', () => {
  it('asks for no rate where the card charge was entered', () => {
    const charged = expense({ currency: 'EUR', chargedUsd: 12.1 })
    expect(expenseIssues(charged, {})).toEqual([])
    expect(rateIssueLines({}, [charged])).toEqual([])
    expect(rateIssueLines({}, [charged, expense({ id: 'b', currency: 'EUR' })])).toEqual([
      'EUR has no exchange rate, so the USD total leaves out 1 EUR expense',
    ])
  })

  it('is empty for a report ready to go', () => {
    expect(rateIssueLines({}, [expense()])).toEqual([])
  })

  it('says when an allowance with no currency is counted against foreign meals', () => {
    const line = 'The meal allowance has no currency set. Add one in the report menu'
    const report = { exchangeRates: { CAD: 0.72 }, dailyMealAllowance: 60 }
    expect(rateIssueLines(report, [expense({ currency: 'CAD' })])).toEqual([line])
    expect(rateIssueLines(report, [expense()])).toEqual([])
    expect(rateIssueLines({ ...report, mealAllowanceCurrency: 'USD' }, [expense({ currency: 'CAD' })])).toEqual([])
  })
})
