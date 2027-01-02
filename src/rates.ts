import type { Expense, Report } from './types'
import {
  cardCharge,
  currencyOf,
  dailyRateKey,
  daysBetween,
  homeOf,
  isCurrencyCode,
  isEntryDate,
  rateOf,
} from './types'
import { changedSinceExport } from './exportState'

// The one place the app asks another address for anything.
//
// Frankfurter (https://frankfurter.dev) gives the daily rates of central banks,
// free and without a key. A request holds two currency codes and a span of
// dates, and nothing else about an expense. docs/privacy.html section 6 says
// so, noNetwork.test.ts holds this file to it, and the Content-Security-Policy
// in vite.config.ts allows this address and no other.

const ADDRESS = 'https://api.frankfurter.dev/v2/rates'
const TIMEOUT_MS = 10_000
/** How old the latest published rate may be. Banks close for weekends and long holidays. */
const MOST_DAYS_OLD = 14
/** Dates further apart than this are asked for separately. */
const LONGEST_GAP = 31

/** The days each currency still needs a rate for, in order. */
export type Needed = Map<string, string[]>

/** What the report's figures need and have no rate for. Nothing for a day still to come. */
export function neededRates(report: Report, expenses: Expense[], today: string): Needed {
  const home = homeOf(report)
  const days = new Map<string, Set<string>>()
  const need = (currency: string, date: string) => {
    if (!isCurrencyCode(currency) || !isEntryDate(date) || date > today) return
    if (rateOf(report, currency, date) !== null) return
    days.set(currency, (days.get(currency) ?? new Set()).add(date))
  }
  if (!isCurrencyCode(home)) return new Map()
  const allowance = report.dailyMealAllowance && report.mealAllowanceCurrency ? currencyOf(report.mealAllowanceCurrency) : null
  for (const e of expenses) {
    const currency = currencyOf(e.currency)
    if (cardCharge(e, home) === null) need(currency, e.date)
    // A meal is counted in the allowance's currency, through the home currency.
    if (allowance && e.category === 'Meals' && currency !== allowance) need(allowance, e.date)
  }
  return new Map([...days].sort(([a], [b]) => (a < b ? -1 : 1)).map(([currency, dates]) => [currency, [...dates].sort()]))
}

/** A short text that changes when what is needed does. */
export function neededKey(report: Report, needed: Needed): string {
  return needed.size === 0 ? '' : JSON.stringify([report.id, homeOf(report), ...needed])
}

/**
 * Whether the app may look rates up for a report by itself. Not for one that is
 * filed, or unchanged since its export: its figures have to stay those of the
 * file someone was given.
 */
export function mayLookUp(report: Report, expenses: Expense[]): boolean {
  return !report.filedAt && (!report.exportedAt || changedSinceExport(report, expenses))
}

interface Observation {
  date: string
  rate: number
}

function isObservation(v: unknown, currency: string, home: string): v is Observation {
  if (typeof v !== 'object' || v === null) return false
  const { date, base, quote, rate } = v as Record<string, unknown>
  return (
    base === currency &&
    quote === home &&
    typeof date === 'string' &&
    isEntryDate(date) &&
    typeof rate === 'number' &&
    Number.isFinite(rate) &&
    rate > 0
  )
}

async function ask(currency: string, home: string, from: string, to: string): Promise<Observation[]> {
  const stop = new AbortController()
  const timer = setTimeout(() => stop.abort(), TIMEOUT_MS)
  try {
    const query = new URLSearchParams({ base: currency, quotes: home, from, to })
    const response = await fetch(`${ADDRESS}?${query}`, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: stop.signal,
    })
    // A currency or a date it has no rates for. Asking again would not help.
    if (response.status === 404 || response.status === 422) return []
    if (!response.ok) throw new Error(`Rates: ${response.status}`)
    const list: unknown = await response.json()
    if (!Array.isArray(list)) throw new Error('Rates: not a list')
    return list.filter((v) => isObservation(v, currency, home)).sort((a, b) => (a.date < b.date ? -1 : 1))
  } finally {
    clearTimeout(timer)
  }
}

/** The days, split where two are far apart, so that one old receipt doesn't ask for years. */
function spans(dates: string[]): string[][] {
  const groups: string[][] = []
  for (const date of dates) {
    const last = groups[groups.length - 1]
    if (last && daysBetween(last[last.length - 1], date) <= LONGEST_GAP) last.push(date)
    else groups.push([date])
  }
  return groups
}

export interface Found {
  /** As `dailyRates` holds them. */
  rates: Record<string, number>
  /** A request got no answer, so it is worth asking again. */
  failed: boolean
}

/** Looks the rates up. A day without a rate of its own gets the latest one published before it. */
export async function lookUpRates(needed: Needed, home: string): Promise<Found> {
  const rates: Record<string, number> = {}
  let failed = false
  await Promise.all(
    [...needed].flatMap(([currency, dates]) =>
      spans(dates).map(async (span) => {
        try {
          const found = await ask(currency, home, span[0], span[span.length - 1])
          for (const date of span) {
            const latest = found.filter((o) => o.date <= date).pop()
            if (latest && daysBetween(latest.date, date) <= MOST_DAYS_OLD) {
              rates[dailyRateKey(date, currency, home)] = latest.rate
            }
          }
        } catch {
          failed = true
        }
      }),
    ),
  )
  return { rates, failed }
}

/** The report with rates added that were looked up for `home`; null when none of them is for it any more. */
export function withDailyRates(report: Report, rates: Record<string, number>, home: string): Report | null {
  if (homeOf(report) !== home || Object.keys(rates).length === 0) return null
  // One already there stays, so that two tabs can't move a figure back and forth.
  return { ...report, dailyRates: { ...rates, ...report.dailyRates } }
}
