import { describe, expect, it } from 'vitest'
import changelog from '../CHANGELOG.md?raw'
import { ARTICLE_GROUPS, ARTICLES, articleById, NEWS, QUESTIONS } from './help'
import type { Key } from './i18n'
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

const CATALOGS: Record<string, Record<Key, string>> = { ar, de, es, fr, hi, it: italian, ja, ko, pt, 'pt-PT': ptPT, zh, 'zh-Hant': zhHant }

const TEXTS: Key[] = [
  ...ARTICLES.flatMap((a) => [...a.steps, ...(a.notes ?? [])]),
  ...QUESTIONS.map((q) => q.answer),
  ...NEWS.map((n) => n.text),
]
const named = (text: string) => [...text.matchAll(/<b>(.*?)<\/b>/g)].map((m) => m[1]).sort()

describe('Help', () => {
  it('names buttons and fields that the app has', () => {
    expect(TEXTS.flatMap(named).filter((name) => !(name in es))).toEqual([])
  })

  it.each(Object.entries(CATALOGS))('names them as the app does in %s', (_code, catalog) => {
    for (const text of TEXTS) expect(named(catalog[text])).toEqual(named(text).map((name) => catalog[name as Key]).sort())
  })

  it('gives every article an address of its own', () => {
    expect(new Set(ARTICLES.map((a) => a.id)).size).toBe(ARTICLES.length)
    for (const { id } of ARTICLES) expect(id).toMatch(/^[a-z-]+$/)
    expect(ARTICLE_GROUPS.every((g) => g.articles.length > 0)).toBe(true)
  })

  it('dates what is new as the changelog does, newest first, with articles that exist', () => {
    const number = (v: string) => v.split('.').reduce((sum, part) => sum * 1000 + Number(part), 0)
    for (const { version, date, article } of NEWS) {
      expect(changelog).toContain(`## [${version}] - ${date}\n`)
      if (article) expect(articleById(article)).toBeDefined()
    }
    const order = NEWS.map((n) => number(n.version))
    expect(order).toEqual([...order].sort((a, b) => b - a))
  })
})
