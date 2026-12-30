import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { chosenLanguage, deviceLanguage, LANGUAGES, localeFor, setLanguage, startLanguage, t, tMaybe, tn } from './i18n'
import { es } from './languages/es'
import { fr } from './languages/fr'
import { CATEGORIES, dayLabel, formatDate, formatMoney, formatTotal, formatTripRange, usdTotal } from './types'
import { reportTotals } from './reportTotals'
import { contentFingerprint } from './exportState'
import { formatFoodBalance, reportFoodBalance } from './mealAllowance'
import { buildExpenseCsv } from './csv'
import { makeReportFor, newReportPrefix } from './filing'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from './test/sampleReport'

beforeEach(() => localStorage.clear())
afterEach(async () => {
  vi.unstubAllGlobals()
  await setLanguage('en')
  localStorage.clear()
})

const marks = (text: string) => [...text.matchAll(/\{\w+\}|<\/?\w+>/g)].map((m) => m[0]).sort()

describe.each([
  ['es', es],
  ['fr', fr],
])('the %s catalog', (_code, catalog) => {
  it('keeps every {name} and <mark> of the English, and leaves nothing blank', () => {
    const wrong = Object.entries(catalog).filter(
      ([key, text]) => !text.trim() || marks(key).join() !== marks(text).join(),
    )
    expect(wrong).toEqual([])
  })
})

describe('which language', () => {
  it('takes the first of the device languages the app has', () => {
    expect(deviceLanguage(['fr-CA', 'en-US'])).toBe('fr')
    expect(deviceLanguage(['ja-JP', 'es-419', 'en'])).toBe('es')
    expect(deviceLanguage(['ja-JP'])).toBe('en')
    expect(deviceLanguage([])).toBe('en')
  })

  it('a choice wins over the device, and is forgotten when given up', async () => {
    vi.stubGlobal('navigator', { language: 'fr-FR', languages: ['fr-FR'] })
    await startLanguage()
    expect(t('Save')).toBe(fr.Save)
    await setLanguage('es')
    expect(chosenLanguage()).toBe('es')
    await startLanguage()
    expect(t('Save')).toBe(es.Save)
    await setLanguage(null)
    expect(chosenLanguage()).toBeNull()
    expect(t('Save')).toBe(fr.Save)
  })

  it('passes over a stored value that is not a language', () => {
    for (const value of ['xx', 'toString', '']) {
      localStorage.setItem('br.language', value)
      expect(chosenLanguage()).toBeNull()
    }
  })

  it('keeps the last one picked when two load at once', async () => {
    await Promise.all([setLanguage('es'), setLanguage('fr')])
    expect(t('Save')).toBe(fr.Save)
  })
})

describe('dates and amounts', () => {
  it("keeps the device's own way unless the language differs from it", () => {
    expect(localeFor('es', true, 'es-MX')).toBeUndefined()
    expect(localeFor('en', false, 'ja-JP')).toBeUndefined()
    expect(localeFor('es', true, 'en-US')).toBe('es-US')
    expect(localeFor('en', true, 'fr-FR')).toBe('en-FR')
    expect(localeFor('fr', true, 'en')).toBe('fr')
  })
})

describe('trip dates', () => {
  it('are written the way each language writes a range', async () => {
    const now = new Date(2026, 11, 30)
    expect(formatTripRange('2026-12-24', '2026-12-27', now)).toBe('Dec 24 – 27')
    await setLanguage('es')
    expect(formatTripRange('2026-12-24', '2026-12-27', now)).toMatch(/^24\s?[–-]\s?27 (de )?dic/)
    await setLanguage('fr')
    expect(formatTripRange('2025-11-30', '2025-12-03', now)).toMatch(/30 nov\..*3 déc\. 2025/)
  })
})

describe('text', () => {
  it('fills in values without reading them as text of its own', async () => {
    expect(t('Open {report}', { report: '{report} $& <b>' })).toBe('Open {report} $& <b>')
    await setLanguage('es')
    expect(t('Open {report}', { report: 'Denver' })).toBe('Abrir Denver')
  })

  it('counts by the rule of the language', async () => {
    expect(tn(0, '{n} expense', '{n} expenses')).toBe('0 expenses')
    await setLanguage('fr')
    expect(tn(0, '{n} expense', '{n} expenses')).toBe('0 dépense')
    expect(tn(2, '{n} expense', '{n} expenses')).toBe('2 dépenses')
  })

  it("translates the app's own categories and leaves any other alone", async () => {
    await setLanguage('es')
    expect(CATEGORIES.map(tMaybe)).toEqual(CATEGORIES.map((c) => es[c]))
    expect(tMaybe('Kilometraje')).toBe('Kilometraje')
    expect(tMaybe('constructor')).toBe('constructor')
  })
})

/** Whoever approves a report may not read the language of the person who made it. */
describe('what leaves the app', () => {
  const report = { ...SAMPLE_REPORT, exchangeRates: {} }
  const exported = () => ({
    csv: buildExpenseCsv(SAMPLE_REPORT, SAMPLE_EXPENSES),
    totals: reportTotals(SAMPLE_REPORT, SAMPLE_EXPENSES),
    withoutRates: reportTotals(report, SAMPLE_EXPENSES),
    leftOut: usdTotal(SAMPLE_EXPENSES, {}, 'report').leftOut,
    money: formatMoney(1234.5, 'EUR', 'report'),
    total: formatTotal(SAMPLE_EXPENSES, 'report'),
    date: formatDate('2026-12-14', 'report'),
    days: [dayLabel(1, 'report'), dayLabel(0, 'report')],
    food: SAMPLE_EXPENSES.filter((e) => e.date).map((e) => {
      const balance = reportFoodBalance(SAMPLE_REPORT, SAMPLE_EXPENSES, e.date)
      return balance && formatFoodBalance(balance, 'report')
    }),
    fingerprint: contentFingerprint(SAMPLE_REPORT, SAMPLE_EXPENSES),
  })

  it.each(Object.keys(LANGUAGES) as (keyof typeof LANGUAGES)[])('is the same with the app in %s', async (lang) => {
    const english = exported()
    await setLanguage(lang)
    expect(exported()).toEqual(english)
  })

  it('a report the app names is named in the language, and known by it', async () => {
    await setLanguage('es')
    const { name } = makeReportFor('2026-12-14')
    expect(name).toBe('Gastos, diciembre de 2026')
    expect(name.startsWith(newReportPrefix())).toBe(true)
  })
})
