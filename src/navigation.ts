import { articleById } from './help'

/**
 * Which screen is showing, and how it is written in the address bar. Each
 * screen has its own history entry, so the browser's Back (and Android's back
 * gesture) goes back one screen instead of leaving the app, and a reload stays
 * on the report or expense that was open.
 *
 * The hash is used rather than a path: the app is served from a static host
 * that knows only index.html, and the service worker's
 * navigation fallback covers the root alone.
 */
export type View =
  | { name: 'reports' }
  | { name: 'report'; reportId: string }
  /** What a trip came to, and the files to export from it. */
  | { name: 'summary'; reportId: string }
  /** A report's expenses one at a time, to copy into an expense system. */
  | { name: 'entry'; reportId: string }
  /**
   * An expense: an existing one when `expenseId` is set, otherwise a new one.
   * A new expense with no `reportId` was started from the home screen; the
   * editor picks its report from the receipt's date.
   */
  | { name: 'expense'; reportId?: string; expenseId?: string }
  /**
   * Many receipts being added together. What it shows lives in memory, so
   * after a reload its address opens the report list instead.
   */
  | { name: 'import' }
  /** What the app can do, all of it free. */
  | { name: 'included' }
  /** How-to articles and common questions, one article, and what is new. */
  | { name: 'help' }
  | { name: 'article'; articleId: string }
  | { name: 'news' }

/** How deep each screen sits, so a move reads as going in or coming back out. */
export const DEPTH: Record<View['name'], number> = {
  reports: 0,
  report: 1,
  import: 1,
  included: 1,
  help: 1,
  news: 2,
  summary: 2,
  entry: 3,
  article: 3,
  expense: 3,
}

const ID = '([A-Za-z0-9_-]+)'
const ROUTES: [RegExp, (m: RegExpExecArray) => View][] = [
  [new RegExp(`^#/report/${ID}/expense/${ID}$`), (m) => ({ name: 'expense', reportId: m[1], expenseId: m[2] })],
  [new RegExp(`^#/report/${ID}/new$`), (m) => ({ name: 'expense', reportId: m[1] })],
  [new RegExp(`^#/report/${ID}/copy$`), (m) => ({ name: 'entry', reportId: m[1] })],
  [new RegExp(`^#/report/${ID}/export$`), (m) => ({ name: 'summary', reportId: m[1] })],
  [new RegExp(`^#/report/${ID}$`), (m) => ({ name: 'report', reportId: m[1] })],
  [/^#\/new$/, () => ({ name: 'expense' })],
  [/^#\/included$/, () => ({ name: 'included' })],
  [/^#\/help$/, () => ({ name: 'help' })],
  [/^#\/whats-new$/, () => ({ name: 'news' })],
  // An article since taken out opens the list of them.
  [new RegExp(`^#/help/${ID}$`), (m) => (articleById(m[1]) ? { name: 'article', articleId: m[1] } : { name: 'help' })],
]

/** The screen an address names; the report list for anything else. */
export function viewFromHash(hash: string): View {
  for (const [re, make] of ROUTES) {
    const m = re.exec(hash)
    if (m) return make(m)
  }
  return { name: 'reports' }
}

export function hashForView(view: View): string {
  switch (view.name) {
    case 'reports':
      return '#/'
    case 'report':
      return `#/report/${view.reportId}`
    case 'entry':
      return `#/report/${view.reportId}/copy`
    case 'summary':
      return `#/report/${view.reportId}/export`
    case 'included':
      return '#/included'
    case 'help':
      return '#/help'
    case 'news':
      return '#/whats-new'
    case 'article':
      return `#/help/${view.articleId}`
    case 'import':
      return '#/add'
    case 'expense':
      if (!view.reportId) return '#/new'
      return view.expenseId ? `#/report/${view.reportId}/expense/${view.expenseId}` : `#/report/${view.reportId}/new`
  }
}

/** The screen one level up from this one. */
export function parentView(view: View): View {
  if (view.name === 'expense' && view.reportId) return { name: 'report', reportId: view.reportId }
  if (view.name === 'entry' || view.name === 'summary') return { name: 'report', reportId: view.reportId }
  if (view.name === 'article' || view.name === 'news') return { name: 'help' }
  return { name: 'reports' }
}

export function sameView(a: View | undefined, b: View | undefined): boolean {
  return !!a && !!b && hashForView(a) === hashForView(b)
}
