import { useSyncExternalStore } from 'react'
import type { Key } from './languages/es'
import { prefersReducedMotion } from './hooks/usePresence'

/**
 * The language of the app's screens.
 *
 * English is written where it is used: t('Save expense') is both the English
 * text and the key its translations are filed under (src/languages/). Every
 * catalog has to hold every key, or the type check fails.
 *
 * Only what is on screen changes. Records are stored as they always were (a
 * category stays "Meals"), and an exported PDF or CSV stays in English,
 * because whoever approves it may not read the language of the person who made
 * it. Text shared by both takes an `Out` saying which one it is for.
 */
export const LANGUAGES = {
  en: 'English',
  ar: 'العربية',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  pt: 'Português (Brasil)',
  'pt-PT': 'Português (Portugal)',
  hi: 'हिन्दी',
  ja: '日本語',
  ko: '한국어',
  zh: '简体中文',
  'zh-Hant': '繁體中文',
} as const
export type Language = keyof typeof LANGUAGES
export type { Key }

/** Written from right to left. The page mirrors with it; see the end of styles.css. */
const RIGHT_TO_LEFT: ReadonlySet<Language> = new Set(['ar'])

/** Languages whose own code doesn't say how they are written. */
const PAGE_TAG: Partial<Record<Language, string>> = { zh: 'zh-Hans' }

export type Out = 'screen' | 'report'
export type Params = Record<string, string | number>

// Fetched only when needed: someone who reads English downloads none into
// the running app. All are in the service worker's cache, so they work offline.
const CATALOGS: Record<Exclude<Language, 'en'>, () => Promise<Record<Key, string>>> = {
  ar: () => import('./languages/ar').then((m) => m.ar),
  de: () => import('./languages/de').then((m) => m.de),
  es: () => import('./languages/es').then((m) => m.es),
  fr: () => import('./languages/fr').then((m) => m.fr),
  it: () => import('./languages/it').then((m) => m.it),
  pt: () => import('./languages/pt').then((m) => m.pt),
  'pt-PT': () => import('./languages/pt-PT').then((m) => m.ptPT),
  hi: () => import('./languages/hi').then((m) => m.hi),
  ja: () => import('./languages/ja').then((m) => m.ja),
  ko: () => import('./languages/ko').then((m) => m.ko),
  zh: () => import('./languages/zh').then((m) => m.zh),
  'zh-Hant': () => import('./languages/zh-Hant').then((m) => m.zhHant),
}

const LANGUAGE_KEY = 'br.language'

let language: Language = 'en'
let catalog: Record<Key, string> | null = null
let locale: string | undefined
const listeners = new Set<() => void>()

const isLanguage = (v: string | null | undefined): v is Language => !!v && Object.prototype.hasOwnProperty.call(LANGUAGES, v)

/** The language picked in the menu, or null to go by the device. */
export function chosenLanguage(): Language | null {
  try {
    const stored = localStorage.getItem(LANGUAGE_KEY)
    return isLanguage(stored) ? stored : null
  } catch {
    return null
  }
}

// Where a language comes in two versions, the tags that ask for the second.
// The rest get the first: Brazil's Portuguese, and simplified Chinese.
const SECOND_VERSIONS: [RegExp, Language][] = [
  [/^zh-(hant\b|(tw|hk|mo)\b)/i, 'zh-Hant'],
  // Portugal, and the countries that write as it does.
  [/^pt-(pt|ao|cv|gw|mo|mz|st|tl)\b/i, 'pt-PT'],
]

/** The first of the device's languages that the app has; English with none. */
export function deviceLanguage(preferred: readonly string[] = navigator.languages ?? [navigator.language]): Language {
  for (const tag of preferred) {
    const second = SECOND_VERSIONS.find(([asksFor]) => asksFor.test(tag))
    if (second) return second[1]
    const base = tag.toLowerCase().split('-')[0]
    if (isLanguage(base)) return base
  }
  return 'en'
}

/**
 * How dates and amounts are written, as a locale for Intl. Undefined, the
 * device's own way, unless the app is in another language than the device:
 * then that language, in the device's region ("es-US" writes $1,234.50).
 */
export function localeFor(lang: Language, chosen: boolean, device: string = navigator.language): string | undefined {
  const base = device.toLowerCase().split('-')[0]
  if (base === lang.split('-')[0] && deviceLanguage([device]) === lang && lang !== 'ar') return undefined
  // A device in a language the app lacks keeps its own dates, as it always has.
  if (lang === 'en' && !chosen) return undefined
  // A phone in Arabic may write 1448 for the year, or ٢٥ for 25. Receipts are
  // dated by the other calendar, and the app's own numbers and form fields
  // use these digits, so both are asked for.
  const asWritten = lang === 'ar' ? '-u-ca-gregory-nu-latn' : ''
  // Two versions of one language are told apart by a script or by a region.
  if (lang === 'pt-PT') return lang
  if (lang === 'pt' && base === 'pt') return 'pt-BR'
  const written = PAGE_TAG[lang] ?? lang
  try {
    const { region } = new Intl.Locale(device)
    return (region ? `${written}-${region}` : written) + asWritten
  } catch {
    return lang + asWritten
  }
}

/** The language on screen now. */
export const currentLanguage = (): Language => language

/** Clears the page out, and returns what brings it back. */
async function fadePage(): Promise<() => void> {
  const page = typeof document === 'undefined' ? undefined : document.body
  if (typeof page?.animate !== 'function' || prefersReducedMotion()) return () => {}
  const out = page.animate({ opacity: [1, 0] }, { duration: 130, easing: 'ease-in', fill: 'forwards' })
  // A page out of sight has its animations stopped, and must change anyway.
  await Promise.race([out.finished.catch(() => {}), new Promise((done) => setTimeout(done, 400))])
  return () => {
    page.animate({ opacity: [0, 1] }, { duration: 220, easing: 'ease-out' })
    out.cancel()
  }
}

let latestLoad = 0
/** False when another language was picked before this one was shown. */
async function use(lang: Language, chosen: boolean, fade = false): Promise<boolean> {
  const load = ++latestLoad
  const next = lang === 'en' ? null : await CATALOGS[lang]()
  // Another was picked while this one was loading. That one is kept, not this.
  if (load !== latestLoad) return false
  // To or from Arabic everything changes sides at once, the open menu too.
  if (fade && RIGHT_TO_LEFT.has(lang) !== RIGHT_TO_LEFT.has(language)) {
    const bringBack = await fadePage()
    if (load === latestLoad) apply()
    bringBack()
  } else apply()
  return load === latestLoad

  function apply() {
    language = lang
    catalog = next
    locale = localeFor(lang, chosen)
    if (typeof document !== 'undefined') {
      document.documentElement.lang = PAGE_TAG[lang] ?? lang
      document.documentElement.dir = RIGHT_TO_LEFT.has(lang) ? 'rtl' : 'ltr'
    }
    for (const tell of listeners) tell()
  }
}

/** Load the language to start in. Never rejects: without its text the app opens in English. */
export async function startLanguage(): Promise<void> {
  const chosen = chosenLanguage()
  await use(chosen ?? deviceLanguage(), chosen !== null).catch(() => false)
}

/** Change language now and remember it on this device; null goes back to the device's own. Not part of a backup. */
export async function setLanguage(choice: Language | null): Promise<void> {
  if (!(await use(choice ?? deviceLanguage(), choice !== null, true))) return
  try {
    if (choice) localStorage.setItem(LANGUAGE_KEY, choice)
    else localStorage.removeItem(LANGUAGE_KEY)
  } catch {
    // Storage is full or blocked: the choice lasts until the next reload.
  }
}

/** The locale to give Intl. A report's figures and dates keep to the device's own. */
export function localeOf(out: Out = 'screen'): string | undefined {
  return out === 'screen' ? locale : undefined
}

// One pass, so a report named "{n}" is shown as it is.
const fill = (text: string, params?: Params) =>
  params ? text.replace(/\{(\w+)\}/g, (whole, name: string) => (Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : whole)) : text

// Kept as part of a report's name, so it gets no invisible marks.
const STORED: Key = 'Expenses, {month}'

/**
 * Values to go into a text. In a right-to-left one each is set apart with
 * invisible marks (Unicode's isolates): without them "Lisbon 2026" or an
 * amount pulls the words and full stops beside it to its own other side.
 */
export function setApart(params?: Params, key?: Key): Params | undefined {
  if (!params || !RIGHT_TO_LEFT.has(language) || key === STORED) return params
  return Object.fromEntries(
    Object.entries(params).map(([name, value]) => [name, typeof value === 'string' ? `\u2068${value}\u2069` : value]),
  )
}

/** `key` in the app's language, with each {name} in it replaced from `params`. */
export function t(key: Key, params?: Params, out: Out = 'screen'): string {
  if (out === 'report') return fill(key, params)
  return fill(catalog?.[key] || key, setApart(params, key))
}

// The forms a translation of `many` may hold, split by " | ".
const FORMS: Intl.LDMLPluralRule[] = ['two', 'few', 'many', 'other']

/**
 * `one` or `many` by the language's own rule for the number `n`, which fills
 * {n}. French has 0 as "one". Arabic words change for 2, for 3 to 10, for 11
 * to 99 and for 100, so its text for `many` may hold those four in turn.
 */
export function tn(n: number, one: Key, many: Key, params?: Params, out: Out = 'screen'): string {
  const lang = out === 'screen' ? language : 'en'
  const rule = new Intl.PluralRules(lang).select(n)
  const values = { n, ...params }
  const forms = rule === 'one' || out === 'report' ? undefined : catalog?.[many].split(' | ')
  if (!forms || forms.length === 1) return t(rule === 'one' ? one : many, values, out)
  return fill(forms[FORMS.indexOf(rule)] ?? forms[forms.length - 1], setApart(values, many))
}

/** Text that may or may not be the app's own, such as a category from an old backup: translated if it is. */
export function tMaybe(text: string): string {
  return catalog && Object.prototype.hasOwnProperty.call(catalog, text) ? catalog[text as Key] : text
}

/** Draw again when the language changes, and say which it is now. */
export function useLanguage(): Language {
  return useSyncExternalStore(
    (tell) => {
      listeners.add(tell)
      return () => listeners.delete(tell)
    },
    () => language,
  )
}
