import { useSyncExternalStore } from 'react'
import type { Key } from './languages/es'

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
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  pt: 'Português (Brasil)',
  hi: 'हिन्दी',
  ja: '日本語',
  ko: '한국어',
  zh: '简体中文',
} as const
export type Language = keyof typeof LANGUAGES
export type { Key }

export type Out = 'screen' | 'report'
export type Params = Record<string, string | number>

// Fetched only when needed: someone who reads English downloads none into
// the running app. All are in the service worker's cache, so they work offline.
const CATALOGS: Record<Exclude<Language, 'en'>, () => Promise<Record<Key, string>>> = {
  de: () => import('./languages/de').then((m) => m.de),
  es: () => import('./languages/es').then((m) => m.es),
  fr: () => import('./languages/fr').then((m) => m.fr),
  it: () => import('./languages/it').then((m) => m.it),
  pt: () => import('./languages/pt').then((m) => m.pt),
  hi: () => import('./languages/hi').then((m) => m.hi),
  ja: () => import('./languages/ja').then((m) => m.ja),
  ko: () => import('./languages/ko').then((m) => m.ko),
  zh: () => import('./languages/zh').then((m) => m.zh),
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

/** The first of the device's languages that the app has; English with none. */
export function deviceLanguage(preferred: readonly string[] = navigator.languages ?? [navigator.language]): Language {
  for (const tag of preferred) {
    // The Chinese here is in simplified characters. A reader of traditional
    // ones gets the next language on their list, and can still pick it.
    if (/^zh(-hant|-(tw|hk|mo)\b)/i.test(tag)) continue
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
  if (base === lang) return undefined
  // A device in a language the app lacks keeps its own dates, as it always has.
  if (lang === 'en' && !chosen) return undefined
  try {
    const { region } = new Intl.Locale(device)
    return region ? `${lang}-${region}` : lang
  } catch {
    return lang
  }
}

/** The language on screen now. */
export const currentLanguage = (): Language => language

let latestLoad = 0
async function use(lang: Language, chosen: boolean): Promise<void> {
  const load = ++latestLoad
  const next = lang === 'en' ? null : await CATALOGS[lang]()
  // Another language was picked while this one was loading.
  if (load !== latestLoad) return
  language = lang
  catalog = next
  locale = localeFor(lang, chosen)
  if (typeof document !== 'undefined') document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang
  for (const tell of listeners) tell()
}

/** Load the language to start in. Never rejects: without its text the app opens in English. */
export async function startLanguage(): Promise<void> {
  const chosen = chosenLanguage()
  await use(chosen ?? deviceLanguage(), chosen !== null).catch(() => {})
}

/** Change language now and remember it on this device; null goes back to the device's own. Not part of a backup. */
export async function setLanguage(choice: Language | null): Promise<void> {
  await use(choice ?? deviceLanguage(), choice !== null)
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

/** `key` in the app's language, with each {name} in it replaced from `params`. */
export function t(key: Key, params?: Params, out: Out = 'screen'): string {
  return fill((out === 'screen' && catalog?.[key]) || key, params)
}

/** `one` or `many` by the language's own rule for the number `n`, which fills {n}. French has 0 as "one". */
export function tn(n: number, one: Key, many: Key, params?: Params, out: Out = 'screen'): string {
  const lang = out === 'screen' ? language : 'en'
  const single = new Intl.PluralRules(lang).select(n) === 'one'
  return t(single ? one : many, { n, ...params }, out)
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
