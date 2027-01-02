import { currentLanguage, localeOf, t, tn, type Key, type Out, runsRightToLeft } from './i18n'

/** The meals an allowance is made up of, as they are stored. */
export const MEALS = ['breakfast', 'lunch', 'dinner'] as const
export type Meal = (typeof MEALS)[number]

export interface Report {
  id: string
  name: string
  createdAt: number
  /** ISO date string yyyy-mm-dd — the trip's Day 1, used for PDF/timeline headers. */
  startDate?: string
  /** ISO date string yyyy-mm-dd — the trip's last day. */
  endDate?: string
  /** Per-day cap on reimbursable Meals spending; unset/0 disables the food-balance feature. */
  dailyMealAllowance?: number
  /**
   * Currency the allowance is in, as a three-letter code. Meals in another
   * currency are converted with `exchangeRates` before they are counted.
   * Added in 1.31.0. Unset, as in every earlier report, the allowance is read
   * as being in whatever currency a day's meals are in.
   */
  mealAllowanceCurrency?: string
  /**
   * Meals the company does not pay for on `startDate`, such as breakfast on the
   * day out. Each comes off that day's allowance. Added in 1.62.0. Unset, as in
   * every earlier report, the day has the whole daily allowance.
   */
  firstDayMealsOff?: Meal[]
  /** The same for `endDate`, such as dinner on the day home. */
  lastDayMealsOff?: Meal[]
  /**
   * What a meal comes to in the daily allowance, in its currency, where someone
   * entered it. A meal with no amount here is a third of `dailyMealAllowance`.
   */
  mealAmounts?: Partial<Record<Meal, number>>
  /**
   * Project number this report is charged to, picked from the saved list in
   * the profile. Unset falls back to the profile's default project number.
   */
  projectNumber?: string
  /**
   * FOREIGN→USD rate per non-USD currency used in this report, typed by the
   * person — 1 unit of that currency in US dollars (e.g. `{ EUR: 1.08 }`). It
   * counts for every date, and ahead of anything in `dailyRates`.
   */
  exchangeRates?: Record<string, number>
  /**
   * The currency this report's totals are in, as a three-letter code. Unset,
   * as in every report from before 1.63.0, it is US dollars.
   */
  homeCurrency?: string
  /**
   * Exchange rates for a home currency other than US dollars, typed by the
   * person: `{ 'GBP/EUR': 1.17 }` is 1 GBP = 1.17 EUR. Apart from
   * `exchangeRates`, whose numbers are always US dollars, and keyed by both
   * currencies so that going back to an earlier home currency finds its rates.
   * Not nested: salvage.ts reads records no deeper than this.
   */
  homeRates?: Record<string, number>
  /**
   * Exchange rates the app looked up (see rates.ts), each for one day:
   * `{ '2026-12-14 GBP/EUR': 1.17 }` is 1 GBP = 1.17 EUR on that day. Kept with
   * the report, so that its figures never move and need no connection. Not
   * nested, like `homeRates`. Added in 1.73.0.
   */
  dailyRates?: Record<string, number>
  /**
   * When a PDF or CSV of this report was last handed over (ms since the
   * epoch). Set by the app after an export the browser accepted; added in
   * 1.25.0, so a report saved earlier has none.
   */
  exportedAt?: number
  /**
   * A fingerprint of what that file held (see exportState.ts), to tell whether
   * the report has changed since. Added in 1.47.0; a report exported by an
   * earlier version has none.
   */
  exportedContent?: string
  /**
   * When the person marked this report as filed with their expense system
   * (ms since the epoch). Unset while the report is still open. Added in 1.25.0.
   */
  filedAt?: number
}

/** A drive in the person's own car. The expense's `amount` is `distance` times `rate`. */
export interface Mileage {
  distance: number
  unit: 'mi' | 'km'
  /** Paid per mile or kilometer, in the expense's currency. Typed by the person. */
  rate: number
}

export interface Expense {
  id: string
  reportId: string
  /**
   * Order of creation within the report. The timeline is sorted by date and
   * time; this only breaks ties between expenses with neither apart. Before
   * 1.25.0 it could be set by hand with the move arrows.
   */
  position: number
  title: string
  merchant: string
  amount: number
  currency: string
  /** ISO date string yyyy-mm-dd */
  date: string
  /**
   * Local time of day on the receipt, 24-hour "HH:MM", or blank/unset when
   * not known. Optional; added in 1.25.0. Orders expenses within a day.
   */
  time?: string
  category: string
  notes: string
  imageId?: string
  /** Pages 2+ of a multi-page receipt (e.g. an uploaded PDF); page 1 is `imageId`. */
  extraImageIds?: string[]
  createdAt: number
  /** Portion of `amount` the employee is personally covering (not reimbursable). */
  personalAmount?: number
  /**
   * What the card was charged for the whole of `amount`, in US dollars, as
   * typed from the card statement. Only for an expense in another currency,
   * where it is used instead of the report's exchange rate. Unset, as in every
   * expense from before 1.35.0, the rate applies.
   */
  chargedUsd?: number
  /**
   * The same for a report whose home currency is not US dollars: what the card
   * was charged, and in which currency. Counts only in a report with that home
   * currency. Added in 1.63.0.
   */
  homeCharge?: { amount: number; currency: string }
  /**
   * Set on an expense for driving, which needs no receipt. `amount` already
   * holds what it comes to, so every total counts it like any other expense.
   * Added in 1.57.0.
   */
  mileage?: Mileage
  /**
   * A fingerprint of what this expense held when it was marked as entered in
   * an expense system (see entry.ts), to tell whether it has changed since.
   * Unset while it is not marked. Added in 1.58.0.
   */
  enteredContent?: string
  /**
   * The expense this one was split off (see bill.ts): its receipt is this
   * one's too, as long as this one has none of its own. Added in 1.59.0.
   */
  billId?: string
}

export interface ReceiptImage {
  id: string
  blob: Blob
}

export const CATEGORIES = [
  'Meals',
  'Travel',
  'Lodging',
  'Transport',
  'Supplies',
  'Entertainment',
  'Other',
] as const

/** A currency as every total compares it: trimmed capitals, and US dollars when blank. */
export function currencyOf(currency: string): string {
  return currency.trim().toUpperCase() || 'USD'
}

const currencyDigits = new Map<string, number>()

/** How many decimals a currency is shown with: 2 for USD, 0 for JPY, 3 for KWD. */
export function displayDecimals(currency: string): number {
  let digits = currencyDigits.get(currency)
  if (digits === undefined) {
    try {
      digits = new Intl.NumberFormat('en-US', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2
    } catch {
      digits = 2 // Not a code: "€", saved by a version that took anything.
    }
    currencyDigits.set(currency, digits)
  }
  return digits
}

/** How many decimals an amount is kept to: two, or three where the currency has them (KWD, BHD). */
export function moneyDecimals(currency: string): number {
  return Math.max(2, displayDecimals(currencyOf(currency)))
}

/**
 * Drop what floating point adds to a sum or a product. 64.05 at a rate of 0.9
 * is exactly 57.645, but comes out as 57.644999999999996 and was rounded down.
 */
function withoutNoise(n: number): number {
  return Number(n.toPrecision(14))
}

/** Round to a number of decimals, halves away from zero, and never to -0. */
export function roundMoney(amount: number, decimals: number): number {
  const scale = 10 ** decimals
  return (Math.sign(amount) * Math.round(withoutNoise(Math.abs(amount) * scale))) / scale || 0
}

/** A saved amount as its field shows it: "86.20", not "86.2". One finer than the currency's cents is left as it is. */
export function amountText(amount: number, currency: string): string {
  const text = amount.toFixed(displayDecimals(currencyOf(currency)))
  // A saved 0 stays "0": "0.00" is what an empty field shows.
  return amount !== 0 && Number(text) === amount ? text : String(amount)
}

/** An amount as it is shown. `most` allows more decimals than the currency has, for a rate such as $0.725. */
export function formatMoney(amount: number, currency: string, out?: Out, most = 0): string {
  const code = currencyOf(currency)
  const decimals = Math.max(displayDecimals(code), most)
  const rounded = roundMoney(amount, decimals)
  try {
    const format = new Intl.NumberFormat(localeOf(out), {
      style: 'currency',
      currency: code,
      ...(most ? { maximumFractionDigits: decimals } : {}),
    })
    if (!runsRightToLeft(out ?? 'screen')) return format.format(rounded)
    // On a page of a PDF an amount is often drawn by itself, from left to right.
    // Written the way it is to look, and kept so among Arabic words.
    if (out === 'report') {
      const parts = format.formatToParts(rounded)
      const symbol = parts.find((part) => part.type === 'currency')?.value ?? code
      const number = parts.filter((part) => part.type !== 'currency').map((part) => part.value).join('')
      return `\u2066${symbol}\u00a0${number.replace(/[\s\u200e\u200f\u061c]/g, '')}\u2069`
    }
    // Among Arabic, "US$" set out from right to left reads "$US".
    return format
      .formatToParts(rounded)
      .map((part) => (part.type === 'currency' ? `\u2068${part.value}\u2069` : part.value))
      .join('')
  } catch {
    return `${code} ${most ? rounded : rounded.toFixed(2)}`
  }
}

/** An amount without its cents, for the small space over a bar. */
export function formatWhole(amount: number, currency: string): string {
  const code = currencyOf(currency)
  const rounded = roundMoney(amount, 0)
  try {
    return new Intl.NumberFormat(localeOf(), { style: 'currency', currency: code, minimumFractionDigits: 0, maximumFractionDigits: 0 })
      .formatToParts(rounded)
      .map((part) => (part.type === 'currency' && runsRightToLeft('screen') ? `\u2068${part.value}\u2069` : part.value))
      .join('')
  } catch {
    return `${code} ${rounded}`
  }
}

/**
 * Sum amounts per currency and format each separately, since expenses in a
 * report aren't necessarily all in the same currency and naively adding
 * raw numbers across currencies would produce a meaningless total.
 */
export function formatTotal(expenses: { amount: number; currency: string }[], out?: Out, home = 'USD'): string {
  if (expenses.length === 0) return formatMoney(0, home, out)
  const totals = new Map<string, number>()
  for (const e of expenses) {
    // Normalize case so "USD" and "usd" (e.g. from an older backup) merge
    // into one bucket instead of showing as two separate totals.
    const currency = currencyOf(e.currency)
    totals.set(currency, (totals.get(currency) ?? 0) + e.amount)
  }
  let shown = [...totals]
  // On screen a currency with nothing in it is left out: a receipt in pounds
  // still waiting for its amount put "+ £0.00" on every total. An exported
  // file keeps it, since its figures stay as they always were.
  if (out !== 'report') {
    const spent = shown.filter(([currency, amount]) => roundMoney(amount, moneyDecimals(currency)) !== 0)
    shown = spent.length > 0 ? spent : shown.slice(0, 1)
  }
  return shown.map(([currency, amount]) => formatMoney(amount, currency, out)).join(' + ')
}

const CURRENCY_CODE_RE = /^[A-Z]{3}$/

/** True for a currency code as it is stored: three capital letters, as in USD, EUR or GBP. */
export function isCurrencyCode(v: string): boolean {
  return CURRENCY_CODE_RE.test(v)
}

export const CURRENCY_CODE_MESSAGE = 'Enter the three-letter currency code, such as USD, EUR or GBP.' satisfies Key

/** The parts of a report that decide what its expenses are in its home currency. */
export type HomeFields = Pick<Report, 'exchangeRates' | 'homeCurrency' | 'homeRates' | 'dailyRates'>

/** The currency a report's totals are in: US dollars unless another was chosen. */
export function homeOf(report: HomeFields | undefined): string {
  return currencyOf(report?.homeCurrency ?? '')
}

/** The key in `homeRates` of the rate that turns `currency` into `home`. */
export function homeRateKey(currency: string, home: string): string {
  return `${currency}/${home}`
}

/** The key in `dailyRates` of the rate that turns `currency` into `home` on a day. */
export function dailyRateKey(date: string, currency: string, home: string): string {
  return `${date} ${homeRateKey(currency, home)}`
}

const usable = (rate: number | undefined) => (rate !== undefined && Number.isFinite(rate) && rate > 0 ? rate : null)

/** The rate the person typed for a currency, or null when there is none. */
export function typedRateOf(report: HomeFields | undefined, currency: string): number | null {
  const home = homeOf(report)
  if (currency === home) return 1
  return usable(home === 'USD' ? report?.exchangeRates?.[currency] : report?.homeRates?.[homeRateKey(currency, home)])
}

/**
 * What 1 unit of a currency is in the report's home currency on a day: the rate
 * typed for the report, or else the one looked up for that day. Null with neither.
 */
export function rateOf(report: HomeFields | undefined, currency: string, date: string | undefined): number | null {
  const typed = typedRateOf(report, currency)
  if (typed !== null || !date) return typed
  return usable(report?.dailyRates?.[dailyRateKey(date, currency, homeOf(report))])
}

export interface DailyRate {
  date: string
  currency: string
  rate: number
}

/** The looked-up rates that decide an amount on this report, each once, in order of date. */
export function dailyRatesUsed(report: HomeFields, expenses: Expense[]): DailyRate[] {
  const home = homeOf(report)
  const found = new Map<string, DailyRate>()
  for (const e of expenses) {
    const currency = currencyOf(e.currency)
    if (cardCharge(e, home) !== null || typedRateOf(report, currency) !== null) continue
    const rate = rateOf(report, currency, e.date)
    if (rate !== null) found.set(dailyRateKey(e.date, currency, home), { date: e.date, currency, rate })
  }
  return [...found].sort(([a], [b]) => (a < b ? -1 : 1)).map(([, rate]) => rate)
}

/** The report with the rate for a currency set, or taken away when it is null. */
export function withRate(report: Report, currency: string, rate: number | null): Report {
  const home = homeOf(report)
  const field = home === 'USD' ? 'exchangeRates' : 'homeRates'
  const key = home === 'USD' ? currency : homeRateKey(currency, home)
  const rates = { ...report[field] }
  if (rate === null) delete rates[key]
  else rates[key] = rate
  return { ...report, [field]: rates }
}

/** The parts of an expense that decide what it is in the home currency. */
export type Convertible = Pick<Expense, 'amount' | 'currency' | 'chargedUsd' | 'homeCharge'> & { date?: string }

/** The card charge entered for an expense in this home currency, as it is stored; undefined when there is none. */
export function storedCharge(e: Pick<Expense, 'chargedUsd' | 'homeCharge'>, home: string): number | undefined {
  if (home === 'USD') return e.chargedUsd
  return e.homeCharge && currencyOf(e.homeCharge.currency) === home ? e.homeCharge.amount : undefined
}

/**
 * The charges to save with an expense: the one typed for the home currency it
 * is saved in, and the one it had in another, which its screen didn't show.
 * `was` is the expense as stored, or undefined when that other charge no longer
 * holds because the amount or the currency changed.
 */
export function chargesToSave(
  typed: number | undefined,
  home: string,
  was: Pick<Expense, 'chargedUsd' | 'homeCharge'> | undefined,
): Pick<Expense, 'chargedUsd' | 'homeCharge'> {
  const other = was?.homeCharge && currencyOf(was.homeCharge.currency) !== home ? was.homeCharge : undefined
  const chargedUsd = home === 'USD' ? typed : was?.chargedUsd
  const homeCharge = home === 'USD' || typed === undefined ? other : { amount: typed, currency: home }
  return { ...(chargedUsd !== undefined ? { chargedUsd } : {}), ...(homeCharge ? { homeCharge } : {}) }
}

/**
 * What the card was charged for an expense in another currency than `home`, or
 * null when that was not entered. A value that cannot be a charge for it (it
 * has no amount, or only one of the two is a refund) is passed over.
 */
export function cardCharge(e: Convertible, home: string): number | null {
  const charged = storedCharge(e, home)
  if (charged === undefined || !Number.isFinite(charged) || currencyOf(e.currency) === home) return null
  return charged * e.amount > 0 ? charged : null
}

/**
 * `part` of an expense (all of it, or its personal portion) in the report's
 * home currency: that share of the card charge where one was entered,
 * otherwise converted with the rate for it (see rateOf). Null when there is neither.
 *
 * Rounded to what the home currency is shown with (none for JPY), so that the
 * figures on the page add up.
 */
export function inHome(e: Convertible, part: number, report: HomeFields | undefined): number | null {
  const home = homeOf(report)
  const currency = currencyOf(e.currency)
  if (currency === home) return part
  const charged = cardCharge(e, home)
  if (charged !== null) {
    return part === e.amount ? charged : roundMoney(withoutNoise((charged * part) / e.amount), displayDecimals(home))
  }
  const rate = rateOf(report, currency, e.date)
  return rate === null ? null : roundMoney(withoutNoise(part * rate), displayDecimals(home))
}

export interface HomeTotal {
  /** Sum of every expense that can be given in the home currency. */
  total: number
  /** Other currencies with an expense that has neither a card charge nor a usable rate, which `total` leaves out. */
  missingRates: string[]
  /**
   * What `total` leaves out, in words: "EUR", or "2 EUR expenses" when other
   * expenses in that currency have a card charge and so are in it.
   */
  leftOut: string[]
}

/**
 * Convert a mixed-currency report total to its home currency, with the rates
 * typed for the report and those looked up for each date. A currency with no rate is
 * excluded from the total and reported in `missingRates` rather than silently
 * treated as 1:1. An expense with its own card charge needs no rate.
 *
 * Each expense is rounded before it is added, because the PDF prints each one:
 * someone adding up its "In USD" column gets this total.
 */
export function homeTotal(expenses: Convertible[], report: HomeFields | undefined, out?: Out): HomeTotal {
  const home = homeOf(report)
  let total = 0
  const missing = new Map<string, number>()
  for (const e of expenses) {
    const converted = inHome(e, e.amount, report)
    if (converted === null) missing.set(currencyOf(e.currency), (missing.get(currencyOf(e.currency)) ?? 0) + 1)
    else total += converted
  }
  const missingRates = [...missing.keys()].sort()
  const charged = new Set(expenses.filter((e) => cardCharge(e, home) !== null).map((e) => currencyOf(e.currency)))
  const leftOut = missingRates.map((c) =>
    charged.has(c) ? tn(missing.get(c)!, '{n} {currency} expense', '{n} {currency} expenses', { currency: c }, out) : c,
  )
  return { total, missingRates, leftOut }
}

export function newId(): string {
  return crypto.randomUUID()
}

/** Today's date in the user's local timezone — not UTC, which would read as
 * tomorrow or yesterday for anyone west/east of UTC once local time crosses
 * a UTC day boundary while it's still the same calendar day locally. */
export function todayIso(): string {
  return isoDateOf(Date.now())
}

/** The local yyyy-mm-dd a moment (ms since the epoch) fell on. */
export function isoDateOf(ms: number): string {
  const d = new Date(ms)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

/**
 * Sort expenses by date (undated expenses last), then by time of day where
 * both have one, then by `position`, which is the order they were added in.
 * Within a day an expense with a time comes before one without: a receipt
 * with no time (a hotel folio, a parking ticket) is usually settled at the
 * end of the day.
 */
export function sortExpensesByDate(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) => {
    if (!a.date || !b.date) return Number(!a.date) - Number(!b.date) || a.position - b.position
    return compareIsoDates(a.date, b.date) || compareTimes(a.time, b.time) || a.position - b.position
  })
}

/** Order of two times of day: "HH:MM" earlier first, a missing time last. */
function compareTimes(a: string | undefined, b: string | undefined): number {
  const ta = timeMinutes(a)
  const tb = timeMinutes(b)
  if (ta === null || tb === null) return Number(ta === null) - Number(tb === null)
  return ta - tb
}

const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/

/** True for a time of day as a time field writes it: "HH:MM" or "HH:MM:SS", 24-hour. */
export function isTimeOfDay(v: string): boolean {
  return TIME_RE.test(v)
}

/** Minutes after midnight for a stored time, or null when there is none. */
function timeMinutes(v: string | undefined): number | null {
  const m = v ? TIME_RE.exec(v) : null
  return m ? Number(m[1]) * 60 + Number(m[2]) : null
}

/** A stored time shown in the person's own clock style ("7:05 PM" or "19:05"); blank when none. */
export function formatTime(v: string | undefined): string {
  const minutes = timeMinutes(v)
  if (minutes === null) return ''
  const d = new Date(2000, 0, 1, Math.floor(minutes / 60), minutes % 60)
  return d.toLocaleTimeString(localeOf(), { hour: 'numeric', minute: '2-digit' })
}

/**
 * Calendar order of two yyyy-mm-dd dates, compared as numbers. Compared as
 * text, which is the same for four-digit years, a five-digit year saved by an
 * earlier version (20266) came before 9999.
 */
export function compareIsoDates(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number)
  const [by, bm, bd] = b.split('-').map(Number)
  return ay - by || am - bm || ad - bd
}

/**
 * The years a date typed into the app may have. A date field is easy to
 * mistype: Chrome stores a year typed as two digits as 0026, takes years of up
 * to six digits, and keeps whatever was typed. Earlier versions saved such
 * dates, and a restore still takes them (see backup.ts); this is the check on
 * a date typed now. An expense report's receipts fall well inside it, and the
 * receipt scanner already keeps to 2000 to 2100.
 */
export const FIRST_ENTRY_YEAR = 1900
export const LAST_ENTRY_YEAR = 2099
export const ENTRY_YEAR_MESSAGE = 
  'Check the year in the date: it has to be between 1900 and 2099.' satisfies Key

/** True for a yyyy-mm-dd date with a year the app takes when one is typed. */
export function isEntryDate(iso: string): boolean {
  const match = /^(\d{4})-\d{2}-\d{2}$/.exec(iso)
  if (!match) return false
  const year = Number(match[1])
  return year >= FIRST_ENTRY_YEAR && year <= LAST_ENTRY_YEAR
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  // Set rather than passed to the constructor, which reads years 0 to 99 as
  // 1900 to 1999: a year saved as 0026 was shown, and counted, as 1926.
  const date = new Date(2000, m - 1, d)
  date.setFullYear(y, m - 1, d)
  return date
}

export function formatDate(iso: string, out?: Out): string {
  if (!iso) return '—'
  // A mistyped year from an earlier version (0026, 20266) is shown as it is
  // stored. Formatted, 0026 reads "Jul 22, 26", which passes for this year and
  // hides the mistake from the one person who can correct it.
  if (!isEntryDate(iso)) return iso
  return parseIsoDate(iso).toLocaleDateString(localeOf(out), { year: 'numeric', month: 'short', day: 'numeric' })
}

/** A date without its year when it is in the current year ("Dec 14"); with it otherwise. */
export function formatShortDate(iso: string, now: Date = new Date()): string {
  if (!iso) return ''
  if (!isEntryDate(iso)) return iso
  const d = parseIsoDate(iso)
  return d.toLocaleDateString(localeOf(), {
    month: 'short',
    day: 'numeric',
    ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }),
  })
}

/**
 * The days a report covers: its trip dates where set, otherwise the first and
 * last dates among its expenses. Either end may be blank.
 */
export function tripRange(report: Pick<Report, 'startDate' | 'endDate'>, expenses: { date: string }[]): {
  start: string
  end: string
} {
  const dated = expenses
    .map((e) => e.date)
    .filter(isEntryDate)
    .sort(compareIsoDates)
  const start = report.startDate && isEntryDate(report.startDate) ? report.startDate : (dated[0] ?? '')
  const end = report.endDate && isEntryDate(report.endDate) ? report.endDate : (dated[dated.length - 1] ?? start)
  return { start, end: end && start && compareIsoDates(end, start) < 0 ? start : end }
}

/** A trip's dates for a card: "Dec 14 – 17", "Nov 30 – Dec 3, 2025", or one day. Blank with no dates. */
export function formatTripRange(start: string, end: string, now: Date = new Date()): string {
  if (!start) return ''
  if (!end || end === start) return formatShortDate(start, now)
  const a = parseIsoDate(start)
  const b = parseIsoDate(end)
  // "24 dic – 27" is not how other languages write it: "24–27 dic" in Spanish.
  if (currentLanguage() !== 'en') {
    const year = a.getFullYear() === now.getFullYear() && b.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' as const }
    return new Intl.DateTimeFormat(localeOf(), { month: 'short', day: 'numeric', ...year }).formatRange(a, b)
  }
  const sameYear = a.getFullYear() === b.getFullYear()
  const thisYear = sameYear && a.getFullYear() === now.getFullYear()
  const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleDateString(localeOf(), opts)
  const first = fmt(a, { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })
  const second =
    sameYear && a.getMonth() === b.getMonth()
      ? fmt(b, { day: 'numeric' })
      : fmt(b, { month: 'short', day: 'numeric' })
  return `${first} – ${second}${thisYear ? '' : `, ${b.getFullYear()}`}`
}

/** Whole days from one yyyy-mm-dd date to another (positive when `to` is later). */
export function daysBetween(from: string, to: string): number {
  return Math.round((parseIsoDate(to).getTime() - parseIsoDate(from).getTime()) / MS_PER_DAY)
}

const MS_PER_DAY = 24 * 60 * 60 * 1000

/**
 * Map each distinct expense date to its "Day N" label. When the report has
 * a trip start date, Day N is the calendar offset from that date (Day 1 =
 * start date) — stable no matter which days actually have expenses. Falls
 * back to ranking by the expenses' own distinct dates (oldest = Day 1) for
 * reports created before trip dates existed. Expenses with no date aren't
 * given a day number.
 */
/**
 * How a day banner names its day. With a trip start date, an expense dated
 * before it gets a day number below 1, and the banner used to read "Day -254".
 * Those are labelled as before the trip instead; the number is kept for
 * ordering and colour.
 */
export function dayLabel(dayNumber: number, out?: Out): string {
  return dayNumber >= 1 ? t('Day {n}', { n: dayNumber }, out) : t('Pre-trip', undefined, out)
}

export function dayNumbersByDate(expenses: { date: string }[], tripStartDate?: string): Map<string, number> {
  const uniqueDates = [...new Set(expenses.map((e) => e.date).filter(Boolean))]
  const map = new Map<string, number>()
  // A trip start with a mistyped year, saved by an earlier version, numbered
  // the trip's days from that year: "Day 36526" with 0026 read as 1926. The
  // days are ranked instead, as for a report with no trip dates, until the
  // start is corrected.
  if (tripStartDate && isEntryDate(tripStartDate)) {
    const start = parseIsoDate(tripStartDate)
    for (const date of uniqueDates) {
      const offsetDays = Math.round((parseIsoDate(date).getTime() - start.getTime()) / MS_PER_DAY)
      map.set(date, offsetDays + 1)
    }
  } else {
    uniqueDates.sort(compareIsoDates)
    uniqueDates.forEach((date, i) => map.set(date, i + 1))
  }
  return map
}
