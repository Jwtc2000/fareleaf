// @vitest-environment jsdom
import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Expense, Report } from '../types'

const { updateReport } = vi.hoisted(() => ({ updateReport: vi.fn() }))
vi.mock('../db', () => ({ updateReport }))

import { useDailyRates } from './useDailyRates'

const report: Report = { id: 'r', name: 'Trip', createdAt: 1 }
const expenses: Expense[] = [
  { id: 'e', reportId: 'r', position: 0, title: 'Lunch', merchant: 'Cafe', amount: 10, currency: 'EUR', date: '2026-12-14', category: 'Meals', notes: '', createdAt: 1 },
]
const good = () => ({ ok: true, status: 200, json: async () => [{ date: '2026-12-14', base: 'EUR', quote: 'USD', rate: 1.17 }] })
const fetched = vi.fn()

beforeEach(() => {
  localStorage.clear()
  updateReport.mockReset()
  fetched.mockReset()
  fetched.mockImplementation(async () => good())
  vi.stubGlobal('fetch', fetched)
})
afterEach(() => vi.unstubAllGlobals())

describe('looking up the rates of a report on screen', () => {
  it('asks once and saves the answer with the report', async () => {
    const save = vi.fn(async (_change: (latest: Report) => Report | null) => {})
    const { result, rerender } = renderHook(() => useDailyRates(report, expenses, save))
    await waitFor(() => expect(save).toHaveBeenCalled())
    expect(save.mock.calls[0][0](report)?.dailyRates).toEqual({ '2026-12-14 EUR/USD': 1.17 })
    // Exported while the answer was on its way.
    expect(save.mock.calls[0][0]({ ...report, exportedAt: 9 })).toBeNull()
    rerender()
    await waitFor(() => expect(result.current.busy).toBe(false))
    expect(fetched).toHaveBeenCalledTimes(1)
  })

  it('asks nothing when turned off or for a filed report, except by hand', async () => {
    localStorage.setItem('br.profile', JSON.stringify({ typedRatesOnly: true }))
    const save = vi.fn(async () => {})
    const { result } = renderHook(() => useDailyRates(report, expenses, save))
    renderHook(() => useDailyRates({ ...report, filedAt: 5 }, expenses, save))
    expect(fetched).not.toHaveBeenCalled()
    expect(result.current.needed).toBe(true)
    await act(async () => result.current.lookUp())
    expect(fetched).toHaveBeenCalledTimes(1)
  })

  it('says when there was no answer, and asks again once back online', async () => {
    fetched.mockRejectedValueOnce(new TypeError('offline'))
    const save = vi.fn(async () => {})
    const { result } = renderHook(() => useDailyRates(report, expenses, save))
    await waitFor(() => expect(result.current.problem).toBe('offline'))
    expect(fetched).toHaveBeenCalledTimes(1)
    await act(async () => void window.dispatchEvent(new Event('online')))
    await waitFor(() => expect(save).toHaveBeenCalled())
  })

  // The report screen leaves for the home screen when a save finds its report
  // deleted. An answer that came late would have taken someone away from where
  // they had gone meanwhile.
  it('saves without the screen once that is gone', async () => {
    let answer = (_: unknown) => {}
    fetched.mockImplementation(() => new Promise((resolve) => (answer = resolve)))
    const save = vi.fn(async () => {})
    const { unmount } = renderHook(() => useDailyRates(report, expenses, save))
    unmount()
    await act(async () => answer(good()))
    await waitFor(() => expect(updateReport).toHaveBeenCalled())
    expect(save).not.toHaveBeenCalled()
  })
})
