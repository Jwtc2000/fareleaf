import { useEffect, useRef, useState } from 'react'
import type { Expense, Report } from '../types'
import { formatMoney } from '../types'
import { getReport, listExpenses, updateExpense } from '../db'
import {
  dateStyleOf,
  entryFields,
  entryFingerprint,
  entryLines,
  entryListText,
  entryPersonal,
  entryState,
  isAllPersonal,
  labelOf,
  toEntries,
  writeDate,
  type Entry,
  type EntryField,
} from '../entry'
import { DATE_STYLES, getProfile, MAX_TYPE_NAME, saveProfile, type DateStyle, type ExpenseSystem, type Profile } from '../profile'
import { copyText } from '../share'
import Icon from './icons'
import { HeaderPlanes } from './decorative'
import { useScreen } from '../hooks/useScreen'
import { t, tMaybe, tn } from '../i18n'

/** A second tap this soon after the next expense came up was meant for the last one. */
const DOUBLE_TAP_MS = 400

interface Props {
  reportId: string
  onBack: () => void
}

/** A report's expenses one at a time, to copy into Oracle or another system that takes them by hand. */
export default function EntryScreen({ reportId, onBack }: Props) {
  const heading = useScreen(t('Copy to expense system'))
  const [stored, setStored] = useState<{ report: Report; expenses: Expense[] } | null>(null)
  const [at, setAt] = useState(0)
  const [profile, setProfile] = useState<Profile>(() => getProfile())
  // Lines copied for the expense showing, which also says how far along it is.
  const [copied, setCopied] = useState<string[]>([])
  const [message, setMessage] = useState<{ text: string; bad?: boolean; spoken?: boolean } | null>(null)
  // Open for someone who has not set it up, and then left as they put it.
  const [setupOpen] = useState(() => !getProfile().expenseSystem)
  const markedAt = useRef(-Infinity)
  const leave = useRef(onBack)
  leave.current = onBack

  useEffect(() => {
    let cancelled = false
    void Promise.all([getReport(reportId), listExpenses(reportId)]).then(([report, all]) => {
      if (cancelled) return
      if (!report) return leave.current()
      const first = toEntries(all).filter((e) => !isAllPersonal(e)).findIndex((e) => entryState(e) !== 'entered')
      setStored({ report, expenses: all })
      setAt(Math.max(0, first))
    })
    return () => {
      cancelled = true
    }
  }, [reportId])

  if (!stored) return <p className="muted center">{t('Loading…')}</p>

  const { report, expenses } = stored
  const entries = toEntries(expenses)
  const toCopy = entries.filter((e) => !isAllPersonal(e))
  const allPersonal = entries.length - toCopy.length
  const entry = toCopy[at] as Entry | undefined
  const expense = entry?.expense
  const left = toCopy.filter((e) => entryState(e) !== 'entered').length

  const show = (index: number) => {
    setAt(index)
    setCopied([])
    setMessage(null)
  }

  const copy = async (label: string, value: string) => {
    const ok = await copyText(value)
    if (ok) setCopied((was) => [...was.filter((l) => l !== label), label])
    setMessage(ok ? { text: t('Copied'), spoken: true } : { text: t("Couldn't copy. Type it in instead."), bad: true })
  }

  const mark = async (entered: boolean) => {
    if (!entry || !expense || performance.now() - markedAt.current < DOUBLE_TAP_MS) return
    markedAt.current = Infinity
    let saved: Expense | undefined
    try {
      // What was on screen is what was entered, even if another tab has changed it since.
      saved = await updateExpense(expense.id, (latest) => {
        const { enteredContent: _was, ...rest } = latest
        return entered ? { ...rest, enteredContent: entryFingerprint(expense, entry.items) } : rest
      })
    } catch {
      setMessage({ text: t("Couldn't save that. Please try again."), bad: true })
      markedAt.current = -Infinity
      return
    }
    markedAt.current = performance.now()
    // Deleted in another tab: it goes from the list here too.
    const next = expenses.flatMap((e) => (e.id !== expense.id ? e : (saved ?? [])))
    setStored({ report, expenses: next })
    const rows = toEntries(next).filter((e) => !isAllPersonal(e))
    const isLeft = (e: Entry) => entryState(e) !== 'entered'
    const after = rows.findIndex((e, i) => i > at && isLeft(e))
    const onward = after >= 0 ? after : rows.findIndex(isLeft)
    show(entered && onward >= 0 ? onward : Math.min(at, Math.max(0, rows.length - 1)))
  }

  const setSystem = (change: (was: ExpenseSystem) => ExpenseSystem) => {
    // Read again, so that a profile changed in another tab is kept.
    const latest = getProfile()
    const next = { ...latest, expenseSystem: change(profile.expenseSystem ?? { types: {} }) }
    setProfile(next)
    setCopied([])
    try {
      saveProfile(next)
    } catch {
      setMessage({ text: t("Couldn't save that. Please try again."), bad: true })
    }
  }

  const sendList = async () => {
    const text = entryListText(toCopy, report, profile)
    if (navigator.share) {
      try {
        await navigator.share({ title: report.name, text })
        return
      } catch (err) {
        if ((err as DOMException).name === 'AbortError') return
      }
    }
    const ok = await copyText(text)
    setMessage(
      ok
        ? { text: t('List copied. Paste it into an email or a note.') }
        : { text: t("Couldn't copy the list. Export the report as a PDF instead."), bad: true },
    )
  }

  const personal = entry ? entryPersonal(entry) : 0
  const state = entry && entryState(entry)
  const lines = entry ? entryLines(entry, profile) : []
  const categories = [...new Set(toCopy.flatMap((e) => [e.expense, ...e.items].map((x) => x.category)))].filter(Boolean)

  const fieldRow = (field: EntryField, of = '') => {
    const { label, value } = field
    return (
      <li key={label}>
        <button type="button" className="entry-field" disabled={!value} onClick={() => void copy(of + label, value)}>
          <span className="entry-label">{labelOf(field)}</span>
          <bdi className="entry-value">{value || '—'}</bdi>
          {copied.includes(of + label) && <span className="entry-copied">{t('Copied')}</span>}
        </button>
      </li>
    )
  }

  return (
    <>
      <header className="topbar">
        <button className="icon-btn" onClick={onBack} aria-label={t('Back')}>
          <Icon name="chevron-left" size={22} />
        </button>
        <h1 ref={heading} tabIndex={-1}>{t('Copy to expense system')}</h1>
        <HeaderPlanes />
      </header>

      <main className="content entry">
        {!entry || !expense ? (
          <p className="muted">{t('There are no expenses to copy in this report.')}</p>
        ) : (
          <>
            <p className="muted">{t('Tap a line to copy it, then paste it into Oracle or whichever system you use.')}</p>
            {left === 0 && (
              <p className="scan-banner success" role="status">
                {t('Every expense is entered. Attach the PDF, then mark the report filed in its menu.')}
              </p>
            )}

            <section className="entry-card" aria-labelledby="entry-at">
              <div className="entry-head">
                <h2 id="entry-at" aria-live="polite">
                  {t('Expense {at} of {total}', { at: at + 1, total: toCopy.length })}
                </h2>
                {state === 'entered' && <span className="entry-state">{t('Entered')}</span>}
                {state === 'changed' && <span className="flag">{t('Changed since you entered it')}</span>}
                {left > 0 && (
                  <span className="muted entry-left">{tn(left, '{n} expense left to enter', '{n} expenses left to enter')}</span>
                )}
              </div>
              <ul className="entry-fields">
                {entryFields(entry, report, profile).map((field) => fieldRow(field))}
              </ul>
              {lines.length > 0 && (
                <p className="muted entry-note">
                  {t('Itemize this expense into the lines below. They add up to its amount.')}
                </p>
              )}
              {lines.map((line, i) => (
                <div role="group" aria-label={t('Item {n}', { n: i + 1 })} key={i}>
                  <h3 className="entry-line">{t('Item {n}', { n: i + 1 })}</h3>
                  <ul className="entry-fields">{line.map((field) => fieldRow(field, `${i}:`))}</ul>
                </div>
              ))}
              {personal !== 0 && (
                <p className="muted entry-note">
                  {t('Your personal part, {amount}, is left out.', { amount: formatMoney(personal, expense.currency) })}
                </p>
              )}
            </section>

            <p className={message?.spoken ? 'sr-only' : `entry-message${message?.bad ? ' bad' : ''}`} role="status">
              {message?.text}
            </p>

            <div className="entry-actions">
              <button type="button" className="btn ghost" disabled={at === 0} onClick={() => show(at - 1)}>
                {t('Previous')}
              </button>
              {state === 'entered' ? (
                <button type="button" className="btn ghost entry-mark" onClick={() => void mark(false)}>
                  {t('Not entered yet')}
                </button>
              ) : (
                <button type="button" className="btn primary entry-mark" onClick={() => void mark(true)}>
                  {t('Mark entered')}
                </button>
              )}
              <button type="button" className="btn ghost" disabled={at >= toCopy.length - 1} onClick={() => show(at + 1)}>
                {t('Next')}
              </button>
            </div>

            <section className="entry-send">
              <p className="muted">{t('Typing on another computer? Send yourself the list and copy from there.')}</p>
              <button type="button" className="btn ghost small" onClick={() => void sendList()}>
                {t('Send the list')}
              </button>
            </section>

            <details className="entry-setup" open={setupOpen}>
              <summary>
                {t('Match your expense system')} <Icon name="chevron-down" size={18} />
              </summary>
              <p className="muted">{t('Type each name as its list of expense types has it. They are kept for every report.')}</p>
              {categories.map((category) => (
                <label key={category} className="field">
                  <span>{tMaybe(category)}</span>
                  <input
                    type="text"
                    maxLength={MAX_TYPE_NAME}
                    placeholder={tMaybe(category)}
                    value={profile.expenseSystem?.types[category] ?? ''}
                    onChange={(e) => {
                      const name = e.target.value
                      setSystem((was) => ({ ...was, types: { ...was.types, [category]: name } }))
                    }}
                  />
                </label>
              ))}
              <label className="field">
                <span>{t('How it writes dates')}</span>
                <select
                  value={profile.expenseSystem?.dateStyle ?? dateStyleOf()}
                  onChange={(e) => {
                    const dateStyle = e.target.value as DateStyle
                    setSystem((was) => ({ ...was, dateStyle }))
                  }}
                >
                  {DATE_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {writeDate('2026-12-31', style)}
                    </option>
                  ))}
                </select>
              </label>
            </details>

            {allPersonal > 0 && (
              <p className="muted">
                {tn(
                  allPersonal,
                  '{n} expense is all personal, so it is not listed here.',
                  '{n} expenses are all personal, so they are not listed here.',
                )}
              </p>
            )}
          </>
        )}
      </main>
    </>
  )
}
