import type { Expense, Report } from './types'
import { currencyOf, dailyRatesUsed, homeOf, storedCharge } from './types'

// Which way of making the fingerprint wrote it. Raise it with any change to
// what goes in below: a fingerprint of another kind can't be compared, and
// without this every report exported earlier would read as changed.
const KIND = '1:'

/**
 * A short fingerprint of everything in a report that its PDF or CSV shows,
 * kept as `exportedContent` when one is exported. A fingerprint rather than a
 * "changed" flag, so that undoing a change, or typing the old value back,
 * makes the report match its file again.
 *
 * Blank and unset count as the same, because saving a form can turn one into
 * the other. Expenses are taken in id order, not the order they are given in.
 */
export function contentFingerprint(report: Report, expenses: Expense[]): string {
  const rates = Object.entries(report.exchangeRates ?? {}).sort(([a], [b]) => (a < b ? -1 : 1))
  const home = homeOf(report)
  const homeRates = Object.entries(report.homeRates ?? {})
    .filter(([key]) => key.endsWith(`/${home}`))
    .sort(([a], [b]) => (a < b ? -1 : 1))
  const charges = expenses
    .flatMap((e) => (storedCharge(e, home) === undefined ? [] : [[e.id, storedCharge(e, home)!] as const]))
    .sort(([a], [b]) => (a < b ? -1 : 1))
  const mealsOff = [
    ...(report.firstDayMealsOff ?? []).map((meal) => ['first', meal] as const),
    ...(report.lastDayMealsOff ?? []).map((meal) => ['last', meal] as const),
  ]
  const dailyRates = dailyRatesUsed(report, expenses).map(({ date, currency, rate }) => [date, currency, rate])
  const content = [
    report.name,
    report.startDate || '',
    report.endDate || '',
    report.dailyMealAllowance || 0,
    // The currency of an allowance means nothing without the allowance.
    (report.dailyMealAllowance && report.mealAllowanceCurrency) || '',
    report.projectNumber || '',
    rates,
    [...expenses]
      .sort((a, b) => (a.id < b.id ? -1 : 1))
      .map((e) => [
        e.id,
        e.title,
        e.merchant,
        e.amount,
        currencyOf(e.currency),
        e.date,
        e.time || '',
        e.category,
        e.notes,
        e.personalAmount || 0,
        e.chargedUsd ?? null,
        // A replaced photo is saved under a new id.
        [e.imageId || '', ...(e.extraImageIds ?? [])],
        // Only where there is some, so that a report without any keeps the
        // fingerprint it was exported with.
        ...(e.mileage ? [[e.mileage.distance, e.mileage.unit, e.mileage.rate]] : []),
      ]),
    // Only where a meal comes off a day, so that a report without any keeps
    // the fingerprint it was exported with. The amount of a meal nobody took
    // off shows nowhere.
    ...(report.dailyMealAllowance && mealsOff.length > 0
      ? [{ mealsOff: mealsOff.map(([day, meal]) => [day, meal, report.mealAmounts?.[meal] ?? null]) }]
      : []),
    // Only for another home currency than US dollars, so that every other
    // report keeps the fingerprint it was exported with.
    ...(home === 'USD' ? [] : [[home, homeRates, charges]]),
    // Only where a looked-up rate counts, for the same reason.
    ...(dailyRates.length > 0 ? [{ dailyRates }] : []),
  ]
  return KIND + hash(JSON.stringify(content))
}

/** 53-bit hash (cyrb53). It only has to notice a change, not resist anyone. */
export function hash(text: string): string {
  let a = 0xdeadbeef
  let b = 0x41c6ce57
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i)
    a = Math.imul(a ^ c, 2654435761)
    b = Math.imul(b ^ c, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36)
}

/**
 * Whether the report differs from the file last exported. A report exported
 * before `exportedContent` existed only shows an expense added since.
 */
export function changedSinceExport(report: Report, expenses: Expense[]): boolean {
  const { exportedAt, exportedContent } = report
  if (!exportedAt) return false
  if (exportedContent?.startsWith(KIND)) return exportedContent !== contentFingerprint(report, expenses)
  return expenses.some((e) => e.createdAt > exportedAt)
}
