import { beforeEach, describe, expect, it } from 'vitest'
import { dateStyleOf, entryFields, entryFingerprint, entryListText, entryState, isAllPersonal, writeAmount, writeDate } from './entry'
import { cleanExpenseSystem, getProfile, saveProfile, type Profile } from './profile'
import type { Expense, Report } from './types'

const report: Report = { id: 'r', name: 'Sample trip', createdAt: 1, exchangeRates: { GBP: 1.25 }, projectNumber: 'P-1' }
const profile: Profile = { name: '', employeeId: '', costCenter: 'CC-1', projectNumber: 'P-0', projects: [] }
const expense = (over: Partial<Expense> = {}): Expense => ({
  id: 'e',
  reportId: 'r',
  position: 0,
  title: 'Client dinner',
  merchant: 'Example Kitchen',
  amount: 1234.5,
  currency: 'USD',
  date: '2026-12-06',
  category: 'Meals',
  notes: '',
  createdAt: 1,
  ...over,
})
const values = (e: Expense, p = profile) => Object.fromEntries(entryFields(e, report, p).map((f) => [f.label, f.value]))

beforeEach(() => localStorage.clear())

describe('what is copied', () => {
  it('writes an amount without a currency sign or thousands mark', () => {
    expect(writeAmount(1234.5, 'USD', 'en-US')).toBe('1234.50')
    expect(writeAmount(1234.5, 'EUR', 'de-DE')).toBe('1234,50')
    expect(writeAmount(13320, 'JPY', 'en-US')).toBe('13320')
    expect(writeAmount(12.5, 'JPY', 'en-US')).toBe('12.50')
    expect(writeAmount(1.234, 'KWD', 'en-US')).toBe('1.234')
    expect(writeAmount(-5, 'USD', 'ar-EG')).toBe('-5.00')
  })

  it('writes dates the way the system wants them', () => {
    expect(writeDate('2026-12-06', 'mdy')).toBe('12/06/2026')
    expect(writeDate('2026-12-06', 'dmy')).toBe('06/12/2026')
    expect(writeDate('2026-12-06', 'dots')).toBe('06.12.2026')
    expect(writeDate('2026-12-06', 'month')).toBe('06-Dec-2026')
    expect(writeDate('2026-12-06', 'ymd')).toBe('2026-12-06')
    expect(writeDate('', 'mdy')).toBe('')
    expect(writeDate('0026-12-06', 'mdy')).toBe('0026-12-06')
  })

  it('starts with the way the region writes dates', () => {
    expect(['en-US', 'en-GB', 'de-DE', 'ja-JP'].map((l) => dateStyleOf(l))).toEqual(['mdy', 'dmy', 'dots', 'ymd'])
  })

  it('leaves out the personal part, in the currency and in US dollars', () => {
    const v = values(expense({ amount: 46.75, personalAmount: 12.5, currency: 'gbp' }))
    expect(v).toMatchObject({ Amount: '34.25', Currency: 'GBP', 'Amount in USD': '42.81' })
  })

  it("uses the card's own charge where there is one", () => {
    expect(values(expense({ amount: 10, currency: 'GBP', chargedUsd: 13 }))['Amount in USD']).toBe('13.00')
  })

  it('keeps the first four fields when they are empty, and drops the rest', () => {
    const fields = entryFields(
      expense({ date: '', amount: 0, merchant: '', title: '' }),
      { ...report, projectNumber: undefined },
      { ...profile, projectNumber: '', costCenter: '' },
    )
    expect(fields.map((f) => f.label)).toEqual(['Date', 'Expense type', 'Amount', 'Currency'])
    expect(fields[2].value).toBe('')
  })

  it('shows how a drive was worked out', () => {
    const drive = expense({ merchant: '', amount: 30.45, mileage: { distance: 42, unit: 'mi', rate: 0.725 } })
    expect(values(drive)).toMatchObject({ Amount: '30.45', Mileage: '42 mi × $0.725' })
  })

  it("uses the expense system's own name for a category", () => {
    const named = { ...profile, expenseSystem: { types: { Meals: ' Meals-Dinner ' } } }
    expect(values(expense(), named)['Expense type']).toBe('Meals-Dinner')
    expect(values(expense({ category: 'toString' }), named)['Expense type']).toBe('toString')
  })

  it('knows an expense that is all personal from a refund', () => {
    expect(isAllPersonal(expense({ amount: 12.86, personalAmount: 12.86 }))).toBe(true)
    expect(isAllPersonal(expense({ amount: -5, personalAmount: -5 }))).toBe(false)
    expect(isAllPersonal(expense({ amount: 0 }))).toBe(false)
  })

  it('lists every expense as text', () => {
    const text = entryListText([expense(), expense({ title: 'Taxi' })], report, profile)
    expect(text).toContain('Sample trip\n\nExpense 1 of 2\nDate: ')
    expect(text).toContain('\n\nExpense 2 of 2\n')
    expect(text).toContain('Cost Center: CC-1')
  })
})

describe('the mark on an entered expense', () => {
  it('tells an expense changed since from one changed back', () => {
    const e = expense()
    expect(entryState(e)).toBe('to-enter')
    const marked = { ...e, enteredContent: entryFingerprint(e) }
    expect(entryState(marked)).toBe('entered')
    expect(entryState({ ...marked, amount: 1 })).toBe('changed')
    expect(entryState({ ...marked, imageId: 'new' })).toBe('entered')
    expect(entryState({ ...marked, enteredContent: '2:other' })).toBe('entered')
  })

  // Kept with people's expenses: another way of making it needs another KIND.
  it('is made the same way in every version', () => {
    expect(entryFingerprint(expense())).toMatchInlineSnapshot(`"1:32mcv1yf8p"`)
  })
})

describe('the names kept in the profile', () => {
  it('come back as saved, and are absent when there are none', () => {
    saveProfile({ ...profile, expenseSystem: { types: { Meals: 'Food' }, dateStyle: 'month' } })
    expect(getProfile().expenseSystem).toEqual({ types: { Meals: 'Food' }, dateStyle: 'month' })
    saveProfile({ ...profile, expenseSystem: { types: { Meals: '' } } })
    expect('expenseSystem' in getProfile()).toBe(false)
  })

  it('drop what cannot be used', () => {
    expect(cleanExpenseSystem('x')).toBeUndefined()
    expect(cleanExpenseSystem({ types: { Meals: 5, Travel: 'T'.repeat(500) }, dateStyle: 'odd' })).toEqual({
      types: { Travel: 'T'.repeat(200) },
    })
  })
})
