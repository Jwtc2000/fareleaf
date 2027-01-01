// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { resetFakeIndexedDB } from '../test/idb-reset'
import { getProfile, saveProfile } from '../profile'
import type { Expense } from '../types'

const writeText = vi.fn()

const expense = (id: string, over: Partial<Expense> = {}): Expense => ({
  id,
  reportId: 'r1',
  position: 0,
  title: id,
  merchant: 'Example Kitchen',
  amount: 20,
  currency: 'USD',
  date: '2026-12-06',
  category: 'Meals',
  notes: '',
  createdAt: 1,
  ...over,
})

async function open(expenses: Expense[], onBack = vi.fn()) {
  const db = await import('../db')
  await db.saveReport({ id: 'r1', name: 'Sample trip', createdAt: 1 })
  await db.saveExpenses(expenses)
  const { default: EntryScreen } = await import('./EntryScreen')
  render(<EntryScreen reportId="r1" onBack={onBack} />)
  return db
}

beforeEach(() => {
  resetFakeIndexedDB()
  localStorage.clear()
  writeText.mockReset().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
})
afterEach(cleanup)

describe('copying expenses into an expense system', () => {
  it('copies the line that is tapped, and says so', async () => {
    await open([expense('a', { amount: 1020.5, personalAmount: 20 })])
    fireEvent.click(await screen.findByRole('button', { name: /^Amount/ }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith('1000.50'))
    expect(await screen.findByRole('button', { name: /^Amount.*Copied/ })).toBeInTheDocument()
    expect(screen.getByText(/Your personal part, \$20\.00/)).toBeInTheDocument()
  })

  it('says when the browser would not copy', async () => {
    writeText.mockRejectedValue(new Error('no'))
    await open([expense('a')])
    fireEvent.click(await screen.findByRole('button', { name: /^Merchant/ }))
    expect(await screen.findByText("Couldn't copy. Type it in instead.")).toBeInTheDocument()
  })

  it('goes on to the next one when marked, and starts there when opened again', async () => {
    const db = await open([expense('a'), expense('b', { position: 1 }), expense('c', { position: 2 })])
    fireEvent.click(await screen.findByRole('button', { name: 'Mark entered' }))
    expect(await screen.findByText('Expense 2 of 3')).toBeInTheDocument()
    expect((await db.getExpense('a'))?.enteredContent).toBeTruthy()
    cleanup()
    const { default: EntryScreen } = await import('./EntryScreen')
    render(<EntryScreen reportId="r1" onBack={vi.fn()} />)
    expect(await screen.findByText('Expense 2 of 3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Not entered yet' }))
    await waitFor(async () => expect((await db.getExpense('a'))?.enteredContent).toBeUndefined())
  })

  // The button for the next expense comes up under the same finger.
  it('takes a double tap as one, and leaves the next expense unmarked', async () => {
    const db = await open([expense('a'), expense('b', { position: 1 })])
    fireEvent.click(await screen.findByRole('button', { name: 'Mark entered' }))
    fireEvent.click(screen.getByRole('button', { name: 'Mark entered' }))
    expect(await screen.findByText('Expense 2 of 2')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Mark entered' }))
    await new Promise((r) => setTimeout(r, 450))
    expect((await db.getExpense('b'))?.enteredContent).toBeUndefined()
    fireEvent.click(screen.getByRole('button', { name: 'Mark entered' }))
    expect(await screen.findByText(/^Every expense is entered/)).toBeInTheDocument()
  })

  it('shows one changed since it was entered, and is done when all are entered', async () => {
    await open([expense('a', { enteredContent: '1:older' })])
    expect(await screen.findByText('Changed since you entered it')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Mark entered' }))
    expect(await screen.findByText(/^Every expense is entered/)).toBeInTheDocument()
  })

  it('keeps the names typed for its expense types, with the rest of the profile', async () => {
    saveProfile({ name: 'Sample Person', employeeId: '', costCenter: '', projectNumber: '', projects: [] })
    await open([expense('a')])
    fireEvent.change(await screen.findByLabelText('Meals'), { target: { value: 'Meals-Dinner' } })
    expect(screen.getByRole('button', { name: /^Expense type.*Meals-Dinner/ })).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('How it writes dates'), { target: { value: 'month' } })
    expect(screen.getByRole('button', { name: /^Date.*06-Dec-2026/ })).toBeInTheDocument()
    expect(getProfile()).toMatchObject({ name: 'Sample Person', expenseSystem: { types: { Meals: 'Meals-Dinner' }, dateStyle: 'month' } })
  })

  it('leaves out an expense that is all personal', async () => {
    await open([expense('a'), expense('b', { personalAmount: 20 })])
    expect(await screen.findByText('Expense 1 of 1')).toBeInTheDocument()
    expect(screen.getByText(/1 expense is all personal/)).toBeInTheDocument()
  })

  it('goes back when the report is gone', async () => {
    const onBack = vi.fn()
    const { default: EntryScreen } = await import('./EntryScreen')
    render(<EntryScreen reportId="missing" onBack={onBack} />)
    await waitFor(() => expect(onBack).toHaveBeenCalled())
  })
})

it('shows a split bill as one expense with its lines, and marks it once', async () => {
  const db = await open([
    expense('hotel', { amount: 541.9, category: 'Lodging', merchant: 'Sample Hotel' }),
    expense('food', { amount: 18.1, billId: 'hotel', position: 1 }),
  ])
  expect(await screen.findByText('Expense 1 of 1')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Amount560.00' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Amount18.10' }))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith('18.10'))
  expect(await screen.findAllByText('Copied', { selector: '.entry-copied' })).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: 'Mark entered' }))
  expect(await screen.findByText('Entered')).toBeInTheDocument()
  await db.saveExpense({ ...(await db.getExpense('food'))!, amount: 20 })
  cleanup()
  const { default: EntryScreen } = await import('./EntryScreen')
  render(<EntryScreen reportId="r1" onBack={vi.fn()} />)
  expect(await screen.findByText('Changed since you entered it')).toBeInTheDocument()
})
