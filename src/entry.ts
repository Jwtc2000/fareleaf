import type { Expense, Report } from './types'
import { currencyOf, displayDecimals, inUsd, isEntryDate, moneyDecimals, roundMoney } from './types'
import { businessAmount, personalPortion } from './mealAllowance'
import { formatMileage } from './mileage'
import { hash } from './exportState'
import type { DateStyle, Profile } from './profile'
import { t, tMaybe, type Key } from './i18n'

/*
 * Copying a report into an expense system, such as Oracle, that takes expenses
 * only by hand. What is copied goes into someone else's form, so dates and
 * amounts are written plainly: no currency sign, no thousands mark.
 */

// Which way of making the fingerprint wrote it; see exportState.ts.
const KIND = '1:'

/**
 * A short fingerprint of what an expense system is given for an expense, kept
 * when it is marked as entered. The report's exchange rate is not in it:
 * adding one later does not change an amount entered in euros.
 */
export function entryFingerprint(e: Expense): string {
  const content = [e.date, e.category, e.amount, personalPortion(e), currencyOf(e.currency), e.chargedUsd ?? null, e.title, e.merchant, e.notes]
  return KIND + hash(JSON.stringify(content))
}

export type EntryState = 'to-enter' | 'entered' | 'changed'

export function entryState(e: Expense): EntryState {
  if (!e.enteredContent) return 'to-enter'
  // A mark made another way can't be compared, and is taken at its word.
  if (!e.enteredContent.startsWith(KIND)) return 'entered'
  return e.enteredContent === entryFingerprint(e) ? 'entered' : 'changed'
}

/** All of it is the person's own to pay, so the company's system gets nothing. */
export function isAllPersonal(e: Expense): boolean {
  return personalPortion(e) !== 0 && roundMoney(businessAmount(e), moneyDecimals(e.currency)) === 0
}

/** The way a region writes dates, from how it writes one in figures. */
export function dateStyleOf(locale?: string): DateStyle {
  const parts = new Intl.DateTimeFormat(locale, { year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(
    new Date(2026, 11, 31),
  )
  const order = parts.filter((p) => p.type === 'day' || p.type === 'month' || p.type === 'year').map((p) => p.type)
  if (order[0] === 'year') return 'ymd'
  if (order[0] === 'month') return 'mdy'
  return parts.some((p) => p.type === 'literal' && p.value.includes('.')) ? 'dots' : 'dmy'
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function writeDate(iso: string, style: DateStyle): string {
  // A mistyped year from an earlier version stays as stored, as on screen.
  if (!isEntryDate(iso)) return iso
  const [y, m, d] = iso.split('-')
  switch (style) {
    case 'mdy':
      return `${m}/${d}/${y}`
    case 'dmy':
      return `${d}/${m}/${y}`
    case 'dots':
      return `${d}.${m}.${y}`
    case 'month':
      return `${d}-${MONTHS[Number(m) - 1]}-${y}`
    case 'ymd':
      return iso
  }
}

/** "1234.50", with the decimal mark of the device's region and the decimals the currency has. */
export function writeAmount(amount: number, currency: string, locale?: string): string {
  const kept = moneyDecimals(currency)
  const shown = displayDecimals(currencyOf(currency))
  const rounded = roundMoney(amount, kept)
  const decimals = roundMoney(rounded, shown) === rounded ? shown : kept
  const mark = new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === 'decimal')?.value
  return rounded.toFixed(decimals).replace('.', mark === ',' ? ',' : '.')
}

/** The expense system's name for a category, or the app's own where none was given. */
export function typeName(category: string, profile: Profile): string {
  const types = profile.expenseSystem?.types ?? {}
  return (Object.prototype.hasOwnProperty.call(types, category) && types[category].trim()) || tMaybe(category)
}

export interface EntryField {
  label: Key
  value: string
}

/** What a form asks for about one expense, in the order Oracle's does. Empty fields are left out, all but the first four. */
export function entryFields(e: Expense, report: Report, profile: Profile): EntryField[] {
  const currency = currencyOf(e.currency)
  const usd = currency === 'USD' ? null : inUsd(e, e.amount, report.exchangeRates)
  const personalUsd = usd === null ? 0 : (inUsd(e, personalPortion(e), report.exchangeRates) ?? 0)
  const always: EntryField[] = [
    { label: 'Date', value: writeDate(e.date, profile.expenseSystem?.dateStyle ?? dateStyleOf()) },
    { label: 'Expense type', value: typeName(e.category, profile) },
    { label: 'Amount', value: e.amount === 0 ? '' : writeAmount(businessAmount(e), e.currency) },
    { label: 'Currency', value: currency },
  ]
  const others: EntryField[] = [
    { label: 'Amount in USD', value: usd === null ? '' : writeAmount(usd - personalUsd, 'USD') },
    { label: 'Merchant', value: e.merchant.trim() },
    { label: 'Description', value: e.title.trim() },
    { label: 'Mileage', value: e.mileage ? formatMileage(e.mileage, e.currency) : '' },
    { label: 'Notes', value: e.notes.trim() },
    { label: 'Project number', value: (report.projectNumber ?? '').trim() || profile.projectNumber },
    { label: 'Cost Center', value: profile.costCenter.trim() },
  ]
  return [...always, ...others.filter((f) => f.value)]
}

/** The whole list as plain text, to send to the computer the expenses are typed on. */
export function entryListText(expenses: Expense[], report: Report, profile: Profile): string {
  const blocks = expenses.map((e, i) =>
    [
      t('Expense {at} of {total}', { at: i + 1, total: expenses.length }),
      ...entryFields(e, report, profile).map(({ label, value }) => `${t(label)}: ${value || '—'}`),
    ].join('\n'),
  )
  return [report.name, ...blocks].join('\n\n')
}
