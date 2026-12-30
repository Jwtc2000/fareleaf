import { describe, expect, it } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LANGUAGES, type Language } from './i18n'

/*
 * The README exists once for each language of the app. Nobody here reads all
 * of them, so a language left out of a menu, a link to nowhere or a figure
 * that only the English page was corrected in would go unseen.
 */

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (path: string) => readFileSync(join(root, path), 'utf-8')

const codes = Object.keys(LANGUAGES) as Language[]
const pageOf = (code: Language) => (code === 'en' ? 'README.md' : `translations/README.${code}.md`)
const translated = codes.filter((code) => code !== 'en')

/** Every link and picture that points into the repository, as [file, heading]. */
function localLinks(page: string): [string, string | undefined][] {
  return [...read(page).matchAll(/(?:\]\(|(?:href|src|srcset)=")(\.{1,2}\/[^)"#]+)(?:#([^)"]+))?/g)].map((m) => [
    normalize(join(dirname(page), m[1])),
    m[2],
  ])
}

const anchors = (page: string) =>
  [...read(page).matchAll(/^#+ (.+)$/gm)].map((m) =>
    m[1]
      .toLowerCase()
      .replace(/[^\w\- ]/g, '')
      .replace(/ /g, '-'),
  )

describe('the README in every language', () => {
  it('has one page for each language of the app, and no others', () => {
    const pages = readdirSync(join(root, 'translations')).filter((f) => f !== 'README.md')
    expect(pages.sort()).toEqual(translated.map((code) => `README.${code}.md`).sort())
  })

  it.each(codes)('%s opens with a menu of all the languages', (code) => {
    const page = pageOf(code)
    const menu = read(page).split('</p>')[0]
    const entries = [...menu.matchAll(/<(?:a href="([^"]+)"|b)>([^<]+)<\/(?:a|b)>/g)]
    expect(entries.map((m) => m[2])).toEqual(Object.values(LANGUAGES))
    const targets = entries.map((m) => (m[1] ? normalize(join(dirname(page), m[1])) : page))
    expect(targets).toEqual(codes.map(pageOf))
  })

  it.each([...codes.map(pageOf), 'translations/README.md'])('%s links only to files and headings that exist', (page) => {
    const links = localLinks(page)
    expect(links.length).toBeGreaterThan(3)
    for (const [file, heading] of links) {
      expect(existsSync(join(root, file)), file).toBe(true)
      if (heading) expect(anchors(file), `${file}#${heading}`).toContain(heading)
    }
  })

  // The translations are a courtesy. Each has to lead to the texts that count.
  it.each(translated)('%s links the license and the three policies', (code) => {
    const text = read(pageOf(code))
    expect(text).toContain('](../LICENSE)')
    for (const page of ['terms', 'privacy', 'consumer-health-data']) {
      expect(text).toContain(`](https://fareleaf.com/docs/${page}.html)`)
    }
  })
})
