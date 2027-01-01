import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { chosenLanguage, deviceLanguage, exportLanguage, LANGUAGES, loadExportLanguage, localeFor, setExportLanguage, setLanguage, startLanguage, t, tMaybe, tn } from './i18n'
import { ar } from './languages/ar'
import { de } from './languages/de'
import { es } from './languages/es'
import { fr } from './languages/fr'
import { hi } from './languages/hi'
import { it as italian } from './languages/it'
import { ja } from './languages/ja'
import { ko } from './languages/ko'
import { pt } from './languages/pt'
import { ptPT } from './languages/pt-PT'
import { zh } from './languages/zh'
import { zhHant } from './languages/zh-Hant'
import { CATEGORIES, dayLabel, formatDate, formatMoney, formatTotal, formatTripRange, homeTotal } from './types'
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

const CATALOGS = { ar, de, es, fr, hi, it: italian, ja, ko, pt, 'pt-PT': ptPT, zh, 'zh-Hant': zhHant }

it('every language in the menu is tested here', () => {
  expect(['en', ...Object.keys(CATALOGS)].sort()).toEqual(Object.keys(LANGUAGES).sort())
})

describe.each(Object.entries(CATALOGS))('the %s catalog', (code, catalog) => {
  it('keeps every {name} and <mark> of the English, and leaves nothing blank', () => {
    const wrong = Object.entries(catalog).filter(([key, text]) => {
      if (!text.trim()) return true
      if (code !== 'ar') return marks(key).join() !== marks(text).join()
      // One text, or four with {n} in all but the first. 1 and 2 are words.
      const forms = text.split(' | ')
      const others = (s: string) => marks(s).filter((m) => m !== '{n}').join()
      if (forms.some((form) => others(form) !== others(key))) return true
      return forms.length !== 1 && (forms.length !== 4 || forms.slice(1).some((form) => !marks(form).includes('{n}')))
    })
    expect(wrong).toEqual([])
  })

  // Agreeing counts only if the sentence names the button that does it.
  it('calls the button by its own name in the sentence that says what it agrees to', () => {
    const [, sentence] = Object.entries(catalog).find(([key]) => key.startsWith('By tapping <b>I Agree</b>'))!
    expect(sentence).toContain(`<b>${catalog['I Agree']}</b>`)
  })
})

describe('which language', () => {
  it('takes the first of the device languages the app has', () => {
    expect(deviceLanguage(['fr-CA', 'en-US'])).toBe('fr')
    expect(deviceLanguage(['nl-NL', 'es-419', 'en'])).toBe('es')
    expect(deviceLanguage(['nl-NL'])).toBe('en')
    expect(deviceLanguage([])).toBe('en')
  })

  it('gives each reader the characters they use, and Portugal its own Portuguese', () => {
    const expected = {
      zh: ['zh', 'zh-CN', 'zh-SG', 'zh-Hans-HK', 'zh-Hans-TW'],
      'zh-Hant': ['zh-TW', 'zh-HK', 'zh-MO', 'zh-Hant', 'zh-Hant-US', 'zh-hant-tw'],
      pt: ['pt', 'pt-BR', 'pt-US'],
      'pt-PT': ['pt-PT', 'pt-pt', 'pt-AO', 'pt-MZ'],
    }
    for (const [lang, tags] of Object.entries(expected)) for (const tag of tags) expect([tag, deviceLanguage([tag, 'fr'])]).toEqual([tag, lang])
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
    // English has nothing to load, so it is done first.
    await Promise.all([setLanguage('es'), setLanguage('en')])
    expect(chosenLanguage()).toBe('en')
    expect(t('Save')).toBe('Save')
  })
})

describe('dates and amounts', () => {
  it("keeps the device's own way unless the language differs from it", () => {
    expect(localeFor('es', true, 'es-MX')).toBeUndefined()
    expect(localeFor('en', false, 'nl-NL')).toBeUndefined()
    expect(localeFor('es', true, 'en-US')).toBe('es-US')
    expect(localeFor('en', true, 'fr-FR')).toBe('en-FR')
    expect(localeFor('fr', true, 'en')).toBe('fr')
  })

  it('follow the version of a language that is on screen', () => {
    for (const [lang, device] of [['zh', 'zh-CN'], ['zh-Hant', 'zh-TW'], ['pt', 'pt-BR'], ['pt-PT', 'pt-PT']] as const) {
      expect(localeFor(lang, true, device)).toBeUndefined()
    }
    expect(localeFor('zh', true, 'zh-TW')).toBe('zh-Hans-TW')
    expect(localeFor('zh-Hant', true, 'en-US')).toBe('zh-Hant-US')
    expect(localeFor('pt', true, 'pt-PT')).toBe('pt-BR')
    expect(localeFor('pt-PT', true, 'pt-BR')).toBe('pt-PT')
    expect(localeFor('pt-PT', true, 'en-US')).toBe('pt-PT')
  })
})

describe('Arabic', () => {
  beforeEach(() => setLanguage('ar'))
  const bare = (text: string) => text.replace(/[\u200e\u200f\u061c\u2066-\u2069]/g, '')

  it('turns the page around, and any other language turns it back', async () => {
    const page = { dir: '', lang: '' }
    vi.stubGlobal('document', { documentElement: page })
    await setLanguage('ar')
    expect(page).toEqual({ dir: 'rtl', lang: 'ar' })
    await setLanguage('en')
    expect(page).toEqual({ dir: 'ltr', lang: 'en' })
  })

  it('has a form for each kind of number', () => {
    const count = (n: number) => tn(n, '{n} expense', '{n} expenses')
    expect([1, 2, 3, 10, 11, 99, 100, 0].map(count)).toEqual([
      'مصروف واحد', 'مصروفان', '3 مصروفات', '10 مصروفات', '11 مصروفًا', '99 مصروفًا', '100 مصروف', '0 مصروف',
    ])
    expect(tn(3, '{n} expense', '{n} expenses', undefined, 'report')).toBe('3 expenses')
  })

  it('has such texts only where tn picks one by the number', () => {
    const files = import.meta.glob<string>('./**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })
    const source = Object.values(files).join('\n').replace(/\(\s+/g, '(')
    const counted = Object.entries(ar).filter(
      ([key, text]) => text.includes(' | ') || (marks(key).includes('{n}') && !marks(text).includes('{n}')),
    )
    expect(counted.length).toBeGreaterThan(20)
    for (const [key] of counted) {
      expect(source).not.toContain(`t('${key}'`)
      expect(source).not.toContain(`t("${key}"`)
    }
  })

  it('dates by the calendar on receipts, in the digits the form fields use', () => {
    for (const device of ['ar-SA', 'ar-EG', 'ar-SA-u-ca-islamic-nu-arab', 'en-US', 'ar', '!']) {
      const locale = localeFor('ar', true, device)
      expect(new Date(2026, 11, 14).toLocaleDateString(locale)).toMatch(/2026/)
      expect((1234.5).toLocaleString(locale)).toBe('1,234.5')
    }
    expect(localeFor('en', true, 'ar-SA')).toBe('en-SA')
    expect(bare(formatDate('2026-12-14'))).toMatch(/14.*ديسمبر.*2026/)
  })

  it('keeps "US$" in one piece, on screen only', () => {
    expect(bare(formatMoney(1234.5, 'USD'))).toMatch(/^1,234\.50\sUS\$$/)
    expect(formatMoney(1234.5, 'USD')).toContain('\u2068US$\u2069')
    expect(formatMoney(1234.5, 'USD', 'report')).toBe('$1,234.50')
  })

  it('sets a value apart from the words around it, but not in a name that is kept', () => {
    expect(t('Open {report}', { report: 'Lisbon 2026' })).toBe('فتح \u2068Lisbon 2026\u2069')
    expect(makeReportFor('2026-12-14', []).name).not.toMatch(/[\u2066-\u2069]/)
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
    expect(CATEGORIES.map((c) => tMaybe(c))).toEqual(CATEGORIES.map((c) => es[c]))
    expect(tMaybe('Kilometraje')).toBe('Kilometraje')
    expect(tMaybe('constructor')).toBe('constructor')
  })
})

/** Whoever approves a report may not read the language of the person who made it. */
describe('what leaves the app', () => {
  const report = { ...SAMPLE_REPORT, exchangeRates: {} }
  const exported = () => ({
    csv: buildExpenseCsv(SAMPLE_REPORT, SAMPLE_EXPENSES, ''),
    totals: reportTotals(SAMPLE_REPORT, SAMPLE_EXPENSES),
    withoutRates: reportTotals(report, SAMPLE_EXPENSES),
    leftOut: homeTotal(SAMPLE_EXPENSES, {}, 'report').leftOut,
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
    for (const lang of Object.keys(CATALOGS) as (keyof typeof CATALOGS)[]) {
      await setLanguage(lang)
      const { name } = makeReportFor('2026-12-14', [])
      if (lang === 'es') expect(name).toBe('Gastos, diciembre de 2026')
      expect(name).toContain('2026')
      expect(name.startsWith(newReportPrefix())).toBe(true)
    }
  })
})

describe('the language of exported files', () => {
  const codes = Object.keys(CATALOGS) as (keyof typeof CATALOGS)[]
  const csv = () => buildExpenseCsv(SAMPLE_REPORT, SAMPLE_EXPENSES, 'PRJ-1').split('\r\n')

  afterEach(async () => {
    setExportLanguage('en')
    await loadExportLanguage()
  })

  it('is English until another is picked, whatever the app is in, and is remembered', async () => {
    await setLanguage('de')
    expect(exportLanguage()).toBe('en')
    setExportLanguage('fr')
    expect(exportLanguage()).toBe('fr')
    expect(localStorage.getItem('br.exportLanguage')).toBe('fr')
    setExportLanguage('en')
    expect(localStorage.getItem('br.exportLanguage')).toBeNull()
  })

  it.each(codes)('in %s changes the headings and categories of a CSV, and nothing else', async (code) => {
    const [, ...english] = csv()
    setExportLanguage(code)
    await loadExportLanguage()
    const [headings, ...rows] = csv()
    const text = CATALOGS[code]
    expect(headings.split(',')).toEqual(
      (['Date', 'Title', 'Merchant', 'Category', 'Amount', 'Personal Amount', 'Currency', 'Notes', 'Amount in {currency}', 'Personal Amount in {currency}', 'Report Name', 'Project Number', 'Exchange Rate to {currency}'] as const).map((h) => text[h].replace('{currency}', 'USD')),
    )
    expect(rows).toEqual(
      english.map((row, i) => row.replace(`,${SAMPLE_EXPENSES[i].category},`, `,${text[SAMPLE_EXPENSES[i].category as 'Meals']},`)),
    )
  })

  it.each(codes)('in %s names the home currency in the headings, with no invisible marks', async (code) => {
    setExportLanguage(code)
    await loadExportLanguage()
    const headings = buildExpenseCsv({ ...SAMPLE_REPORT, homeCurrency: 'EUR' }, SAMPLE_EXPENSES, '').split('\r\n')[0]
    expect(headings.match(/EUR/g)).toHaveLength(3)
    expect(headings.replace('\ufeff', '')).not.toMatch(/USD|[{}\u2066-\u2069]/)
  })

  it('leaves the screen alone, and the screen leaves it alone', async () => {
    setExportLanguage('ar')
    await loadExportLanguage()
    expect(t('Day {n}', { n: 2 })).toBe('Day 2')
    expect(formatMoney(5, 'USD')).toBe('$5.00')
    await setLanguage('es')
    expect(dayLabel(2)).toBe('Día 2')
    expect(dayLabel(2, 'report')).toBe('اليوم 2')
    // Set down as it is to look, because the PDF often draws an amount by itself.
    expect(formatMoney(-1234.5, 'USD', 'report').replace(/[\u2066\u2069]/g, '')).toBe('US$\u00a0-1,234.50')
  })
})
