import { useCallback, useEffect, useRef, useState } from 'react'
import type { Expense, Report } from '../types'
import { homeOf, todayIso } from '../types'
import { updateReport } from '../db'
import { getProfile } from '../profile'
import { lookUpRates, mayLookUp, neededKey, neededRates, withDailyRates } from '../rates'

export interface DailyRates {
  /** Waiting for an answer. */
  busy: boolean
  /** The last time got no answer, or had no rate to give. */
  problem: 'offline' | 'none' | null
  /** Rates are missing that could be looked up. */
  needed: boolean
  /** Ask now, also for a report whose figures are left alone otherwise. */
  lookUp: () => void
}

/**
 * Looks up the exchange rates a report on screen still needs, and saves them
 * with it. `save` applies a change to the report as it is stored.
 */
export function useDailyRates(
  report: Report | null | undefined,
  expenses: Expense[],
  save: (change: (latest: Report) => Report | null) => Promise<unknown>,
): DailyRates {
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<DailyRates['problem']>(null)
  const needed = report ? neededRates(report, expenses, todayIso()) : null
  const key = report && needed ? neededKey(report, needed) : ''
  const latest = useRef({ report, needed, save })
  latest.current = { report, needed, save }
  /** What is being asked for, or was asked for and answered. Not asked twice by itself. */
  const asked = useRef('')
  const onScreen = useRef(true)
  useEffect(() => {
    onScreen.current = true
    return () => {
      onScreen.current = false
    }
  }, [])

  const run = useCallback(async (what: string) => {
    const { report: from, needed: wanted } = latest.current
    if (!from || !wanted || wanted.size === 0) return
    asked.current = what
    setBusy(true)
    setProblem(null)
    const home = homeOf(from)
    const { rates, failed } = await lookUpRates(wanted, home)
    try {
      // Exported or filed while the answer was on its way: its figures stay
      // those of the file.
      const add = (stored: Report) =>
        stored.exportedAt === from.exportedAt && stored.filedAt === from.filedAt ? withDailyRates(stored, rates, home) : null
      if (Object.keys(rates).length > 0) {
        // Left the screen meanwhile, or even deleted: what came is still saved
        // where there is a report, but no screen is to act on it.
        if (onScreen.current && latest.current.report?.id === from.id) await latest.current.save(add)
        else await updateReport(from.id, add)
      }
    } catch {
      // Storage is full or blocked. The next visit asks again.
    }
    // Something else was asked for since, and its answer is what counts.
    if (!onScreen.current || asked.current !== what) return
    if (failed) asked.current = ''
    setBusy(false)
    const wantedDays = [...wanted.values()].reduce((sum, dates) => sum + dates.length, 0)
    setProblem(failed ? 'offline' : Object.keys(rates).length < wantedDays ? 'none' : null)
  }, [])

  const allowed = !!report && key !== '' && !getProfile().typedRatesOnly && mayLookUp(report, expenses)
  useEffect(() => {
    if (!allowed) return
    const start = () => {
      if (asked.current !== key && navigator.onLine !== false) void run(key)
    }
    start()
    window.addEventListener('online', start)
    return () => window.removeEventListener('online', start)
  }, [allowed, key, run])

  return { busy, problem: key === '' ? null : problem, needed: key !== '', lookUp: () => void run(key) }
}
