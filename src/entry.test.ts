import { beforeEach, describe, expect, it } from 'vitest'
import { dateStyleOf, entryFields, entryFingerprint, entryListText, entryState, isAllPersonal, labelOf, toEntries, entryLines, writeAmount, writeDate, type Entry } from './entry'
import { splitBill } from './bill'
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
const alone = (e: Expense): Entry => ({ expense: e, items: [] })
const values = (e: Expense, p = profile) => Object.fromEntries(entryFields(alone(e), report, p).map((f) => [labelOf(f), f.value]))

beforeEach(() => localStorage.clear())

describe('what is copied', () => {
  it("gives the amount in the report's home currency", () => {
    const euro: Report = { ...report, homeCurrency: 'EUR', homeRates: { 'GBP/EUR': 1.2 } }
    const inEuro = (e: Expense) => Object.fromEntries(entryFields(alone(e), euro, profile).map((f) => [labelOf(f), f.value]))
    const gbp = expense({ amount: 46.75, personalAmount: 12.5, currency: 'GBP', chargedUsd: 60 })
    expect(inEuro(gbp)).toMatchObject({ Amount: '34.25', 'Amount in EUR': '41.10' })
    expect(inEuro({ ...gbp, personalAmount: 0, homeCharge: { amount: 57, currency: 'EUR' } })['Amount in EUR']).toBe('57.00')
    expect(inEuro(expense({ currency: 'EUR' }))).not.toHaveProperty('Amount in EUR')
    // Marked before the card charge was typed.
    expect(entryState(alone({ ...gbp, enteredContent: entryFingerprint(gbp) }))).toBe('entered')
    expect(entryState(alone({ ...gbp, homeCharge: { amount: 57, currency: 'EUR' }, enteredContent: entryFingerprint(gbp) }))).toBe('changed')
  })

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
      alone(expense({ date: '', amount: 0, merchant: '', title: '' })),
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
    expect(isAllPersonal(alone(expense({ amount: 12.86, personalAmount: 12.86 })))).toBe(true)
    expect(isAllPersonal(alone(expense({ amount: -5, personalAmount: -5 })))).toBe(false)
    expect(isAllPersonal(alone(expense({ amount: 0 })))).toBe(false)
  })

  it('lists every expense as text', () => {
    const text = entryListText([alone(expense()), alone(expense({ title: 'Taxi' }))], report, profile)
    expect(text).toContain('Sample trip\n\nExpense 1 of 2\nDate: ')
    expect(text).toContain('\n\nExpense 2 of 2\n')
    expect(text).toContain('Cost center: CC-1')
  })
})

describe('the mark on an entered expense', () => {
  it('tells an expense changed since from one changed back', () => {
    const e = expense()
    expect(entryState(alone(e))).toBe('to-enter')
    const marked = { ...e, enteredContent: entryFingerprint(e) }
    expect(entryState(alone(marked))).toBe('entered')
    expect(entryState(alone({ ...marked, amount: 1 }))).toBe('changed')
    expect(entryState(alone({ ...marked, imageId: 'new' }))).toBe('entered')
    expect(entryState(alone({ ...marked, enteredContent: '2:other' }))).toBe('entered')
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

describe('a hotel bill with food split off it', () => {
  const hotel = expense({ id: 'h', title: 'Hotel', merchant: 'Sample Hotel', category: 'Lodging', amount: 560, imageId: 'i' })
  const { bill, items } = splitBill(hotel, [
    { title: 'Breakfast', date: '2026-12-07', category: 'Meals', amount: 18.1 },
    { title: '', date: '2026-12-08', category: 'Meals', amount: 22.2 },
  ])
  const taxi = expense({ id: 't', title: 'Taxi' })
  const entries = toEntries([bill, ...items, taxi])
  const named = { ...profile, expenseSystem: { types: {}, dateStyle: 'mdy' as const } }

  it('goes in as one expense for the full bill, with lines that add up to it', () => {
    expect(entries).toHaveLength(2)
    expect(Object.fromEntries(entryFields(entries[0], report, named).map((f) => [labelOf(f), f.value]))).toMatchObject({
      Amount: '560.00',
      'Expense type': 'Lodging',
    })
    const lines = entryLines(entries[0], named).map((line) => line.map((f) => f.value))
    expect(lines).toEqual([
      ['12/06/2026', 'Lodging', '519.70', 'Hotel'],
      ['12/07/2026', 'Meals', '18.10', 'Breakfast'],
      ['12/08/2026', 'Meals', '22.20', 'Sample Hotel'],
    ])
    expect(entryLines(entries[1], named)).toEqual([])
    expect(entryListText(entries, report, named)).toContain('\n\nItem 2\nDate: 12/07/2026\nExpense type: Meals\nAmount: 18.10')
  })

  it('leaves the personal part out of the amount and of its line', () => {
    const [entry] = toEntries([bill, { ...items[0], personalAmount: 18.1 }, { ...items[1], personalAmount: 2.2 }])
    expect(entryFields(entry, report, named).find((f) => f.label === 'Amount')?.value).toBe('539.70')
    expect(entryLines(entry, named).map((l) => l.find((f) => f.label === 'Amount')?.value)).toEqual(['519.70', '20.00'])
  })

  it('notices a changed item on a bill marked as entered', () => {
    const marked = { ...bill, enteredContent: entryFingerprint(bill, items) }
    expect(entryState({ expense: marked, items })).toBe('entered')
    expect(entryState({ expense: marked, items: [items[0], { ...items[1], amount: 1 }] })).toBe('changed')
    expect(entryState({ expense: marked, items: [items[0]] })).toBe('changed')
  })

  it('never hides an expense: not without its bill, in another currency, or in a loop', () => {
    expect(toEntries(items)).toHaveLength(2)
    expect(toEntries([bill, { ...items[0], currency: 'EUR' }])).toHaveLength(2)
    expect(toEntries([{ ...bill, billId: items[0].id }, items[0]])).toHaveLength(2)
    expect(toEntries([{ ...bill, billId: bill.id }])).toHaveLength(1)
  })

  it('gives no dollar amount when one line has no rate', () => {
    const gbp = [bill, ...items].map((e) => ({ ...e, currency: 'GBP' }))
    const usd = (r: Report) => entryFields(toEntries(gbp)[0], r, named).find((f) => labelOf(f) === 'Amount in USD')?.value
    expect(usd(report)).toBe('700.00')
    expect(usd({ ...report, exchangeRates: {} })).toBeUndefined()
  })
})
