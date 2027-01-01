import type { Expense, Mileage } from './types'
import { currencyOf, displayDecimals, formatMoney, roundMoney } from './types'
import { currentLanguage, localeOf, type Out } from './i18n'

/** Decimals a distance and a rate may be typed with, so that what a report prints multiplies out to its amount. */
export const DISTANCE_DECIMALS = 2
export const RATE_DECIMALS = 4

/** What a drive comes to: distance times rate, rounded as the currency is shown, so the total adds up on the page. */
export function mileageAmount(distance: number, rate: number, currency: string): number {
  return roundMoney(distance * rate, displayDecimals(currencyOf(currency)))
}

/** A distance or rate as typed, or null unless it is more than zero and has no more decimals than it may. */
export function typedQuantity(text: string, decimals: number): number | null {
  const n = Number(text.trim() || NaN)
  return Number.isFinite(n) && n > 0 && roundMoney(n, decimals) === n ? n : null
}

/** "42 mi × $0.725": how the amount of a mileage expense was worked out. */
export function formatMileage({ distance, unit, rate }: Mileage, currency: string, out?: Out): string {
  const locale = localeOf(out)
  const far = new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: unit === 'mi' ? 'mile' : 'kilometer',
    maximumFractionDigits: DISTANCE_DECIMALS,
  }).format(distance)
  const each = formatMoney(rate, currency, out, RATE_DECIMALS)
  // Each part keeps its own direction among Arabic.
  return out !== 'report' && currentLanguage() === 'ar' ? `\u2068${far}\u2069 × \u2068${each}\u2069` : `${far} × ${each}`
}

/** The newest mileage expense, or the newest in one unit: its rate is the one to offer again. */
export function lastMileage(expenses: Expense[], unit?: Mileage['unit']): (Expense & { mileage: Mileage }) | null {
  return expenses
    .filter((e): e is Expense & { mileage: Mileage } => !!e.mileage && (!unit || e.mileage.unit === unit))
    .reduce<(Expense & { mileage: Mileage }) | null>((a, b) => (!a || b.createdAt > a.createdAt ? b : a), null)
}

/** Miles where roads are signed in miles, going by the device's region. */
export function usualUnit(device: string = navigator.language): Mileage['unit'] {
  return /^en$|-(US|GB|LR)\b/i.test(device) ? 'mi' : 'km'
}
