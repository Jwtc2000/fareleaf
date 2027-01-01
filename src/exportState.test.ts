import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { changedSinceExport, contentFingerprint } from './exportState'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from './test/sampleReport'
import type { Expense, Report } from './types'

const exported: Report = {
  ...SAMPLE_REPORT,
  exportedAt: Date.now(),
  exportedContent: contentFingerprint(SAMPLE_REPORT, SAMPLE_EXPENSES),
}
const first = SAMPLE_EXPENSES[0]
const withFirst = (change: Partial<Expense>) => [{ ...first, ...change }, ...SAMPLE_EXPENSES.slice(1)]

describe('changedSinceExport', () => {
  it('is false right after an export, in any order, and when a report is filed', () => {
    expect(changedSinceExport(exported, SAMPLE_EXPENSES)).toBe(false)
    expect(changedSinceExport(exported, [...SAMPLE_EXPENSES].reverse())).toBe(false)
    expect(changedSinceExport({ ...exported, filedAt: 1 }, SAMPLE_EXPENSES)).toBe(false)
  })

  it.each<[string, Partial<Expense>]>([
    ['title', { title: 'Other' }],
    ['merchant', { merchant: 'Other' }],
    ['amount', { amount: first.amount + 1 }],
    ['currency', { currency: 'CAD' }],
    ['date', { date: '2026-09-20' }],
    ['time', { time: '23:59' }],
    ['category', { category: 'Supplies' }],
    ['notes', { notes: 'Something new' }],
    ['personal amount', { personalAmount: 1.23 }],
    ['card charge', { chargedUsd: 4.56 }],
    ['mileage', { mileage: { distance: 10, unit: 'mi', rate: 0.7 } }],
    ['photo', { imageId: 'new-photo' }],
    ['extra pages', { extraImageIds: ['new-page'] }],
  ])('notices a changed %s', (_, change) => {
    expect(changedSinceExport(exported, withFirst(change))).toBe(true)
  })

  it('matches again once every meal is ticked again', () => {
    const report = { ...exported, firstDayMealsOff: [], lastDayMealsOff: [], mealAmounts: { breakfast: 12 } }
    expect(changedSinceExport(report, SAMPLE_EXPENSES)).toBe(false)
  })

  it.each<[string, Partial<Report>]>([
    ['name', { name: 'Other' }],
    ['first day', { startDate: '2026-09-01' }],
    ['last day', { endDate: '2026-09-30' }],
    ['allowance', { dailyMealAllowance: 51 }],
    ['allowance currency', { mealAllowanceCurrency: 'CAD' }],
    ['meal on the first day', { firstDayMealsOff: ['breakfast'] }],
    ['meal on the last day', { lastDayMealsOff: ['dinner'] }],
    ['project number', { projectNumber: 'PRJ-SAMPLE-8' }],
    ['exchange rate', { exchangeRates: { GBP: 1.5 } }],
    ['home currency', { homeCurrency: 'EUR' }],
  ])('notices a changed %s', (_, change) => {
    expect(changedSinceExport({ ...exported, ...change }, SAMPLE_EXPENSES)).toBe(true)
  })

  it('notices an added or deleted expense, and matches again once that is undone', () => {
    expect(changedSinceExport(exported, SAMPLE_EXPENSES.slice(1))).toBe(true)
    expect(changedSinceExport(exported, [...SAMPLE_EXPENSES, { ...first, id: 'added' }])).toBe(true)
    expect(changedSinceExport(exported, [...SAMPLE_EXPENSES.slice(1), first])).toBe(false)
  })

  it('takes blank and unset as the same', () => {
    const bare: Expense = { ...first, time: undefined, personalAmount: undefined, extraImageIds: undefined, imageId: undefined }
    const report: Report = { id: 'r', name: 'R', createdAt: 1 }
    const saved = { ...report, exportedAt: 1, exportedContent: contentFingerprint(report, [bare]) }
    expect(
      changedSinceExport({ ...saved, startDate: '', endDate: '', exchangeRates: {}, dailyMealAllowance: 0, projectNumber: '' }, [
        { ...bare, time: '', personalAmount: 0, extraImageIds: [] },
      ]),
    ).toBe(false)
  })

  it('goes by when an expense was added for a report exported by an earlier version', () => {
    const old: Report = { ...SAMPLE_REPORT, exportedAt: 5000 }
    expect(changedSinceExport(old, [{ ...first, createdAt: 4000 }])).toBe(false)
    expect(changedSinceExport(old, [{ ...first, createdAt: 6000 }])).toBe(true)
    // A fingerprint of a kind this version can't make says nothing either.
    expect(changedSinceExport({ ...old, exportedContent: '2:abc' }, [{ ...first, createdAt: 4000 }])).toBe(false)
  })

  it('is false for a report never exported', () => {
    expect(changedSinceExport(SAMPLE_REPORT, SAMPLE_EXPENSES)).toBe(false)
  })

  // Pins how a fingerprint is made. If this fails, every report people have
  // exported would read as changed: raise KIND in exportState.ts.
  it('still matches the fingerprint in the 1.47.0 backup file', () => {
    const file = JSON.parse(readFileSync(new URL('./test/fixtures/backups/v1.47.0.json', import.meta.url), 'utf-8')) as {
      reports: Report[]
      expenses: Expense[]
    }
    const report = file.reports.find((r) => r.exportedContent)!
    const expenses = file.expenses.filter((e) => e.reportId === report.id)
    expect(contentFingerprint(report, expenses)).toBe(report.exportedContent)
  })
})
