import type { Expense, Report } from './types'
import { cardCharge, currencyOf, displayDecimals, homeOf, inHome, isEntryDate, moneyDecimals, roundMoney } from './types'
import { businessAmount, personalPortion } from './mealAllowance'
import { parentBill } from './bill'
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
export function entryFingerprint(e: Expense, items: Expense[] = []): string {
  const contentOf = (x: Expense) => [
    x.date, x.category, x.amount, personalPortion(x), currencyOf(x.currency), x.chargedUsd ?? null, x.title, x.merchant, x.notes,
    // Only where there is one, so that earlier marks still match.
    ...(x.homeCharge ? [x.homeCharge.amount, x.homeCharge.currency] : []),
  ]
  const content = items.length === 0 ? contentOf(e) : [e, ...items].map(contentOf)
  return KIND + hash(JSON.stringify(content))
}

/** One expense in the expense system: a bill goes in whole, with what was split off it as lines inside. */
export interface Entry {
  expense: Expense
  items: Expense[]
}

/** A report's expenses as they are entered. An item whose currency was changed can't be added up with its bill, and stands alone. */
export function toEntries(expenses: Expense[]): Entry[] {
  const billOf = (e: Expense) => {
    const bill = parentBill(e, expenses)
    return bill && currencyOf(bill.currency) === currencyOf(e.currency) ? bill : undefined
  }
  return expenses
    .filter((e) => !billOf(e))
    .map((expense) => ({ expense, items: expenses.filter((e) => billOf(e) === expense) }))
}

/** What the company is given for a whole entry, without anything personal. */
function entryAmount({ expense, items }: Entry): number {
  return roundMoney(
    [expense, ...items].reduce((sum, e) => sum + businessAmount(e), 0),
    moneyDecimals(expense.currency),
  )
}

export function entryPersonal({ expense, items }: Entry): number {
  return roundMoney(
    [expense, ...items].reduce((sum, e) => sum + personalPortion(e), 0),
    moneyDecimals(expense.currency),
  )
}

export type EntryState = 'to-enter' | 'entered' | 'changed'

export function entryState({ expense: e, items }: Entry): EntryState {
  if (!e.enteredContent) return 'to-enter'
  // A mark made another way can't be compared, and is taken at its word.
  if (!e.enteredContent.startsWith(KIND)) return 'entered'
  return e.enteredContent === entryFingerprint(e, items) ? 'entered' : 'changed'
}

/** All of it is the person's own to pay, so the company's system gets nothing. */
export function isAllPersonal(entry: Entry): boolean {
  return entryPersonal(entry) !== 0 && entryAmount(entry) === 0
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
  /** What goes in the label's {currency}. */
  currency?: string
  value: string
}

export function labelOf({ label, currency }: EntryField): string {
  return currency ? t(label, { currency }) : t(label)
}

/** What a form asks for about one expense, in the order Oracle's does. Empty fields are left out, all but the first four. */
export function entryFields(entry: Entry, report: Report, profile: Profile): EntryField[] {
  const { expense: e, items } = entry
  const all = [e, ...items]
  const currency = currencyOf(e.currency)
  const home = homeOf(report)
  const homeAmountOf = (x: Expense) => {
    const spent = inHome(x, x.amount, report)
    return spent === null ? null : spent - (inHome(x, personalPortion(x), report) ?? 0)
  }
  // A bill that goes by the exchange rate is converted whole, not line by line
  // with each rounded. No figure when a line has neither a rate nor a charge.
  const parts = all.some((x) => cardCharge(x, home) !== null)
    ? all.map(homeAmountOf)
    : [homeAmountOf({ ...e, amount: all.reduce((sum, x) => sum + x.amount, 0), personalAmount: entryPersonal(entry) })]
  const businessHome =
    currency === home || parts.includes(null) ? null : parts.reduce<number>((sum, n) => sum + (n ?? 0), 0)
  const always: EntryField[] = [
    { label: 'Date', value: writeDate(e.date, profile.expenseSystem?.dateStyle ?? dateStyleOf()) },
    { label: 'Expense type', value: typeName(e.category, profile) },
    { label: 'Amount', value: all.every((x) => x.amount === 0) ? '' : writeAmount(entryAmount(entry), e.currency) },
    { label: 'Currency', value: currency },
  ]
  const others: EntryField[] = [
    { label: 'Amount in {currency}', currency: home, value: businessHome === null ? '' : writeAmount(businessHome, home) },
    { label: 'Merchant', value: e.merchant.trim() },
    { label: 'Description', value: e.title.trim() },
    { label: 'Mileage', value: e.mileage ? formatMileage(e.mileage, e.currency) : '' },
    { label: 'Notes', value: e.notes.trim() },
    { label: 'Project number', value: (report.projectNumber ?? '').trim() || profile.projectNumber },
    { label: 'Cost center', value: profile.costCenter.trim() },
  ]
  return [...always, ...others.filter((f) => f.value)]
}

/**
 * The lines a bill is itemized into, which add up to its amount: what is left
 * of the bill itself, then each item split off it. None for an expense nothing
 * was split off. A line that is all personal is not the company's, and left out.
 */
export function entryLines({ expense, items }: Entry, profile: Profile): EntryField[][] {
  if (items.length === 0) return []
  return [expense, ...items]
    .filter((e) => roundMoney(businessAmount(e), moneyDecimals(e.currency)) !== 0)
    .map((e) => {
      const line: EntryField[] = [
        { label: 'Date', value: writeDate(e.date, profile.expenseSystem?.dateStyle ?? dateStyleOf()) },
        { label: 'Expense type', value: typeName(e.category, profile) },
        { label: 'Amount', value: writeAmount(businessAmount(e), e.currency) },
        { label: 'Description', value: e.title.trim() },
      ]
      return line.filter((f) => f.value)
    })
}

/** The whole list as plain text, to send to the computer the expenses are typed on. */
export function entryListText(entries: Entry[], report: Report, profile: Profile): string {
  const blocks = entries.map((e, i) =>
    [
      t('Expense {at} of {total}', { at: i + 1, total: entries.length }),
      ...entryFields(e, report, profile).map((f) => `${labelOf(f)}: ${f.value || '—'}`),
      ...entryLines(e, profile).flatMap((line, n) => [
        '',
        t('Item {n}', { n: n + 1 }),
        ...line.map(({ label, value }) => `${t(label)}: ${value}`),
      ]),
    ].join('\n'),
  )
  return [report.name, ...blocks].join('\n\n')
}
