import { describe, expect, it } from 'vitest'
import { hashForView, parentView, viewFromHash, type View } from './navigation'

describe('screens in the address bar', () => {
  const views: View[] = [
    { name: 'reports' },
    { name: 'report', reportId: 'r-1' },
    { name: 'summary', reportId: 'r-1' },
    { name: 'included' },
    { name: 'help' },
    { name: 'news' },
    { name: 'article', articleId: 'scan' },
    { name: 'entry', reportId: 'r-1' },
    { name: 'expense', reportId: 'r-1', expenseId: 'e-2' },
    { name: 'expense', reportId: 'r-1' },
    { name: 'expense' },
  ]

  it.each(views)('reads back what it writes: %o', (view) => {
    expect(viewFromHash(hashForView(view))).toEqual(view)
  })

  it('opens the report list for an address it does not know', () => {
    expect(viewFromHash('')).toEqual({ name: 'reports' })
    expect(viewFromHash('#/report/')).toEqual({ name: 'reports' })
    expect(viewFromHash('#/somewhere/else')).toEqual({ name: 'reports' })
  })

  it('opens Help for an article it does not have', () => {
    expect(viewFromHash('#/help/long-gone')).toEqual({ name: 'help' })
  })

  it('goes up one level at a time', () => {
    expect(parentView({ name: 'expense', reportId: 'r-1', expenseId: 'e-2' })).toEqual({ name: 'report', reportId: 'r-1' })
    expect(parentView({ name: 'summary', reportId: 'r-1' })).toEqual({ name: 'report', reportId: 'r-1' })
    expect(parentView({ name: 'included' })).toEqual({ name: 'reports' })
    expect(parentView({ name: 'article', articleId: 'scan' })).toEqual({ name: 'help' })
    expect(parentView({ name: 'help' })).toEqual({ name: 'reports' })
    expect(parentView({ name: 'expense' })).toEqual({ name: 'reports' })
    expect(parentView({ name: 'report', reportId: 'r-1' })).toEqual({ name: 'reports' })
  })
})
