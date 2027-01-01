import { describe, expect, it } from 'vitest'
import { currencyUsedIn } from './capture'
import { formatMileage, lastMileage, mileageAmount, typedQuantity, usualUnit } from './mileage'
import type { Expense } from './types'

const drive = (id: string, createdAt: number, unit: 'mi' | 'km', currency = 'USD'): Expense => ({
  id, reportId: 'r', position: 0, title: 't', merchant: '', amount: 1, currency, date: '', category: 'Transport', notes: '', createdAt,
  mileage: { distance: 1, unit, rate: 1 },
})

describe('mileage', () => {
  it('rounds to what the currency is shown with, halves up', () => {
    expect(mileageAmount(42, 0.725, 'USD')).toBe(30.45)
    expect(mileageAmount(10.2, 0.725, 'USD')).toBe(7.4) // 7.395
    expect(mileageAmount(37, 15.5, 'JPY')).toBe(574) // 573.5
  })

  it('takes only numbers above zero with few enough decimals', () => {
    expect(typedQuantity('0.725', 4)).toBe(0.725)
    expect(typedQuantity(' 12.5 ', 2)).toBe(12.5)
    for (const bad of ['', '0', '-3', 'x', '1e999', '1.234']) expect(typedQuantity(bad, 2)).toBeNull()
  })

  it('shows the whole rate, not one rounded to cents', () => {
    expect(formatMileage({ distance: 1042.5, unit: 'mi', rate: 0.725 }, 'USD', 'report')).toBe('1,042.5 mi × $0.725')
    expect(formatMileage({ distance: 80, unit: 'km', rate: 0.3 }, 'EUR', 'report')).toBe('80 km × €0.30')
  })

  it('finds the newest drive, by unit when asked', () => {
    const list = [drive('a', 1, 'km'), drive('b', 3, 'mi'), drive('c', 2, 'km')]
    expect(lastMileage(list)?.id).toBe('b')
    expect(lastMileage(list, 'km')?.id).toBe('c')
    expect(lastMileage([])).toBeNull()
  })

  it('starts in miles only where roads are signed in miles', () => {
    expect(['en-US', 'en-GB', 'es-US', 'en'].map(usualUnit)).toEqual(['mi', 'mi', 'mi', 'mi'])
    expect(['en-CA', 'de-DE', 'fr', 'ja-JP'].map(usualUnit)).toEqual(['km', 'km', 'km', 'km'])
  })

  it("does not set the currency of the report's next receipt", () => {
    expect(currencyUsedIn([{ ...drive('a', 1, 'km', 'EUR'), mileage: undefined }, drive('b', 2, 'mi', 'USD')], 'r')).toBe('EUR')
  })
})
