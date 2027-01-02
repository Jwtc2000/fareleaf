import { useEffect, useRef, useState } from 'react'
import type { Expense, Report } from '../types'
import {
  daysBetween,
  formatDate,
  formatMoney,
  formatShortDate,
  formatTripRange,
  formatWhole,
  homeOf,
  homeTotal,
  isEntryDate,
  parseIsoDate,
  tripRange,
} from '../types'
import { getReport, listExpenses, updateReport } from '../db'
import { exportReportPdf } from '../pdf'
import { exportReportCsv } from '../csv'
import { contentFingerprint } from '../exportState'
import { expensesToCheck, mealsByDay, shareOf, spendingByCategory, spendingByDay, summaryTotal } from '../tripSummary'
import { foodUsedShare, formatFoodBalance, formatFoodShort, formatPersonalTotal } from '../mealAllowance'
import { ISSUE_LABEL, rateIssueLines } from '../readiness'
import { dayColor, rgbToCss } from '../colors'
import type { OwnLogo } from '../ownLogo'
import { driftArt, SCENES } from '../pdfArt'
import { pdfThemeOf, withPdfTheme, type PdfThemeId } from '../pdfThemes'
import { getProfile, saveProfile } from '../profile'
import { useDailyRates } from '../hooks/useDailyRates'
import { useKeepClear } from '../hooks/useKeepClear'
import { useScreen } from '../hooks/useScreen'
import { scrollToTop } from '../scroller'
import { exportLanguage, LANGUAGES, localeOf, t, tMaybe, tn } from '../i18n'
import Bars, { useColumns, type BarRow } from './Bars'
import Cover, { coverColor, sceneFor } from './Cover'
import ExportLanguageSelect from './ExportLanguageSelect'
import Icon from './icons'
import PdfThemeSelect, { PagePreview, pdfThemeName, Scene } from './PdfThemeSelect'
import Rich from './Rich'

interface Props {
  reportId: string
  onBack: () => void
  /** The report is exported and filed: nothing is left to do on it. */
  onFinished: () => void
  /** Open the screen for copying the expenses into an expense system. */
  onCopy: () => void
  onEditExpense: (expenseId: string) => void
}

type Kind = 'pdf' | 'csv'

/** Expenses to check that are listed; the rest are counted. */
const MOST_LISTED = 4

/** What a trip came to and what is still missing, and then the PDF or CSV of it. */
export default function TripSummary({ reportId, onBack, onFinished, onCopy, onEditExpense }: Props) {
  const [stored, setStored] = useState<{ report: Report; expenses: Expense[] } | null>(null)
  const [profile, setProfile] = useState(() => getProfile())
  const [exporting, setExporting] = useState<Kind | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const [done, setDone] = useState<Kind | null>(null)
  // Drawn again when the language of the files is picked, which is kept outside React.
  const [, setLanguagePicked] = useState(0)
  const save = async (change: (latest: Report) => Report | null) => {
    const next = await updateReport(reportId, change)
    if (next) setStored((was) => (was ? { ...was, report: next } : was))
    // Deleted in another tab: there is nothing left to show.
    else onBack()
    return !!next
  }
  const lookup = useDailyRates(stored?.report, stored?.expenses ?? [], save)
  const look = useRef<HTMLHeadingElement>(null)
  const leave = useRef(onBack)
  leave.current = onBack
  const heading = useScreen(stored && t('Trip summary'))
  const bar = useKeepClear()

  useEffect(() => {
    let cancelled = false
    void Promise.all([getReport(reportId), listExpenses(reportId)]).then(([report, expenses]) => {
      if (cancelled) return
      // Deleted in another tab, or its address opened with nothing in it to export.
      if (!report || expenses.length === 0) leave.current()
      else setStored({ report, expenses })
    })
    return () => {
      cancelled = true
    }
  }, [reportId])

  const theme = pdfThemeOf(profile)
  const report = stored?.report
  const expenses = stored?.expenses ?? []
  const dayRows = report ? dayBars(report, expenses) : []
  const mealRows = report ? mealBars(report, expenses) : []
  const dayColumns = useColumns(dayRows)
  const mealColumns = useColumns(mealRows) && mealRows.length <= 5

  if (!report) return <p className="muted center">{t('Loading…')}</p>

  const doExport = async (kind: Kind) => {
    setProblem(null)
    setExporting(kind)
    const exportedContent = contentFingerprint(report, expenses)
    try {
      const handedOver = await (kind === 'pdf' ? exportReportPdf(report, expenses) : exportReportCsv(report, expenses))
      // Recorded only when the browser took the file, so "Exported" on the
      // home screen means there is a file somewhere, not that one was built.
      if (handedOver && (await save((latest) => ({ ...latest, exportedAt: Date.now(), exportedContent })))) {
        setDone(kind)
        scrollToTop()
      }
    } catch {
      // A swallowed export error looks identical to success; surface it so the
      // user doesn't walk away believing they have a file they don't.
      setProblem(t("Couldn't create the {file} — please try again.", { file: kind.toUpperCase() }))
    } finally {
      setExporting(null)
    }
  }

  const pickTheme = (next: PdfThemeId) => {
    // Read again, so that a profile changed in another tab is kept.
    const changed = withPdfTheme(getProfile(), next)
    setProfile(changed)
    try {
      saveProfile(changed)
      setProblem(null)
    } catch {
      setProblem(t("Couldn't save that. Please try again."))
    }
  }

  const alert = problem && (
    <div className="report-export-error" role="alert">
      <Icon name="warning" size={14} />
      <span>{problem}</span>
      <button className="icon-btn" aria-label={t('Dismiss')} onClick={() => setProblem(null)}>
        <Icon name="close" size={14} />
      </button>
    </div>
  )

  if (done) {
    return (
      <Finish
        kind={done}
        theme={theme}
        logo={profile.logo}
        report={report}
        expenses={expenses}
        exporting={exporting}
        alert={alert}
        onExport={(kind) => void doExport(kind)}
        onFiled={() => save((latest) => ({ ...latest, filedAt: Date.now() }))}
        onClose={onBack}
        onFinished={onFinished}
      />
    )
  }

  const home = homeOf(report)
  const total = summaryTotal(report, expenses)
  const { leftOut } = homeTotal(expenses, report)
  const personal = formatPersonalTotal(expenses)
  const range = tripRange(report, expenses)
  // The trip's length, as the dates above it say. It used to count the days
  // with a receipt, so a week read "Dec 28 – Jan 3" and then "3 days".
  const days = range.start ? Math.max(1, daysBetween(range.start, range.end || range.start) + 1) : 0
  const categories = spendingByCategory(report, expenses)
  const largest = Math.max(0, ...categories.map((c) => c.amount))
  const check = expensesToCheck(report, expenses)
  // One more line than the limit is shown rather than counted.
  const listed = check.length > MOST_LISTED + 1 ? check.slice(0, MOST_LISTED) : check
  const settings = rateIssueLines(report, expenses)
  const note = lookup.busy ? <p className="muted" role="status">{t('Looking up rates…')}</p> : leftOut.length > 0 && (
    <p className="muted">{t('Excludes {currencies}: no rate set', { currencies: leftOut.join(', ') })}</p>
  )

  return (
    <>
      <Cover
        theme={theme}
        back={
          <button className="icon-btn" onClick={onBack} aria-label={t('Back')}>
            <Icon name="chevron-left" size={22} />
          </button>
        }
      >
        <h1 ref={heading} tabIndex={-1}>
          <span className="sr-only">{t('Trip summary')}:</span>{' '}
          <bdi>{report.name}</bdi>
        </h1>
        {range.start && <p>{formatTripRange(range.start, range.end)}</p>}
        <p className={`cover-total${total.length > 11 ? ' long' : ''}`}>{total}</p>
        <p>
          {[tn(expenses.length, '{n} expense', '{n} expenses'), days > 0 && tn(days, '{n} day', '{n} days')]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </Cover>

      <main className="content summary">
        {check.length + settings.length > 0 ? (
          <section className="summary-check" aria-labelledby="summary-check">
            <h2 id="summary-check">
              <Icon name="warning" size={16} /> {t('Before you export')}
            </h2>
            <ul>
              {listed.map(({ expense, issues }) => (
                <li key={expense.id}>
                  <button type="button" onClick={() => onEditExpense(expense.id)}>
                    <span>
                      <strong>{issues.map((issue) => t(ISSUE_LABEL[issue])).join(' · ')}</strong>{' '}
                      <small>
                        <bdi>
                          {[
                            expense.title || expense.merchant || tMaybe(expense.category),
                            formatShortDate(expense.date),
                            formatMoney(expense.amount, expense.currency),
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </bdi>
                      </small>
                    </span>
                    <Icon name="chevron-right" size={18} />
                  </button>
                </li>
              ))}
              {check.length > listed.length && (
                <li>
                  <button type="button" onClick={onBack}>
                    {tn(check.length - listed.length, '{n} more expense to check', '{n} more expenses to check')}
                    <Icon name="chevron-right" size={18} />
                  </button>
                </li>
              )}
              {settings.map((line) => (
                <li key={line}>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="summary-ok">
            {t(
              expenses.some((e) => e.mileage)
                ? 'Every expense has a date and an amount, and every one but mileage has a receipt.'
                : 'Every expense has a date, an amount and a receipt.',
            )}
          </p>
        )}

        {dayRows.length > 0 && (
          <section className="summary-card">
            <h2>{t('By day')}</h2>
            <Bars rows={dayRows} columns={dayColumns} />
            {note}
          </section>
        )}

        {categories.length > 0 && (
          <section className="summary-card">
            <h2>{t('By category')}</h2>
            <Bars
              rows={categories.map(({ category, amount }) => ({
                key: category,
                name: tMaybe(category),
                figure: formatMoney(amount, home),
                share: shareOf(amount, largest),
              }))}
            />
            {note}
          </section>
        )}

        {mealRows.length > 0 && (
          <section className="summary-card">
            <h2>{t('Meal allowance')}</h2>
            <Bars rows={mealRows} columns={mealColumns} of />
          </section>
        )}

        {personal && (
          <p className="summary-card">
            <span>
              <Rich
                text="Personal charges to repay: <b>{amount}</b>"
                params={{ amount: personal }}
                tags={{ b: (words) => <strong>{words}</strong> }}
              />
            </span>
          </p>
        )}

        <section className="summary-card" onChange={() => setLanguagePicked((n) => n + 1)}>
          <h2 ref={look} tabIndex={-1}>
            {t('The look of your PDF')}
          </h2>
          <PdfThemeSelect value={theme} logo={profile.logo} onChange={pickTheme} />
          <ExportLanguageSelect />
        </section>
      </main>

      <div className="summary-bar" ref={bar}>
        {alert}
        <p className="summary-look">
          <span>
            {t('{theme} theme, in {language}', { theme: pdfThemeName(theme), language: LANGUAGES[exportLanguage()] })}
          </span>
          <button
            type="button"
            onClick={() => {
              look.current?.focus({ preventScroll: true })
              look.current?.scrollIntoView({ block: 'start' })
            }}
          >
            {t('Change')}
          </button>
        </p>
        <button className="btn primary" disabled={exporting !== null} onClick={() => void doExport('pdf')}>
          {exporting === 'pdf' ? t('Exporting PDF…') : t('Export as PDF')}
        </button>
        <div className="summary-others">
          <button className="btn ghost" disabled={exporting !== null} onClick={() => void doExport('csv')}>
            {exporting === 'csv' ? t('Exporting CSV…') : t('Export as CSV')}
          </button>
          <button className="btn ghost" disabled={exporting !== null} onClick={onCopy}>
            {t('Copy to expense system')}
          </button>
        </div>
      </div>
    </>
  )
}

/** A date as the name of a bar. One with a mistyped year is given as it is stored. */
function dateNames(date: string): Pick<BarRow, 'name' | 'weekday' | 'fullName'> {
  if (!date) return { name: t('No date') }
  if (!isEntryDate(date)) return { name: date }
  const day = parseIsoDate(date)
  // No year: the trip's own dates are at the top of the screen.
  return {
    name: day.toLocaleDateString(localeOf(), { month: 'short', day: 'numeric' }),
    weekday: day.toLocaleDateString(localeOf(), { weekday: 'short' }),
    fullName: formatDate(date),
  }
}

function dayBars(report: Report, expenses: Expense[]): BarRow[] {
  const home = homeOf(report)
  const days = spendingByDay(report, expenses)
  const largest = Math.max(0, ...days.map((d) => d.amount))
  return days.map(({ date, dayNumber, amount }) => ({
    key: date,
    ...dateNames(date),
    figure: formatWhole(amount, home),
    fullFigure: formatMoney(amount, home),
    share: shareOf(amount, largest),
    color: dayNumber === undefined ? 'var(--muted)' : rgbToCss(dayColor(dayNumber)),
  }))
}

function mealBars(report: Report, expenses: Expense[]): BarRow[] {
  return mealsByDay(report, expenses).map(({ date, balance }) => ({
    key: date,
    ...dateNames(date),
    figure: formatFoodShort(balance),
    fullFigure: formatFoodBalance(balance),
    share: foodUsedShare(balance),
    over: balance.over,
  }))
}

interface FinishProps {
  kind: Kind
  theme: PdfThemeId
  logo?: OwnLogo
  report: Report
  expenses: Expense[]
  exporting: Kind | null
  alert: React.ReactNode
  onExport: (kind: Kind) => void
  onFiled: () => Promise<boolean>
  onClose: () => void
  onFinished: () => void
}

/** After an export: the report is done, and filing it is the one thing left. */
function Finish({ kind, theme, logo, report, expenses, exporting, alert, onExport, onFiled, onClose, onFinished }: FinishProps) {
  const heading = useScreen(t('Your report is ready'))
  const words = useKeepClear()
  const scene = sceneFor(theme)
  const total = summaryTotal(report, expenses)
  const other: Kind = kind === 'pdf' ? 'csv' : 'pdf'
  const label = (which: Kind) =>
    exporting === which
      ? t(which === 'pdf' ? 'Exporting PDF…' : 'Exporting CSV…')
      : t(which === 'pdf' ? 'Export as PDF' : 'Export as CSV')
  const ground = scene && rgbToCss(SCENES[scene].ground[2])
  return (
    <main
      className="finish"
      style={{
        background: ground
          ? `linear-gradient(${coverColor(theme)}, ${rgbToCss(SCENES[scene].sky[0])} 55%, ${ground})`
          : coverColor(theme),
      }}
    >
      {scene && (
        <>
          <svg className="finish-sun" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            {[186, 150, 112].map((r, i) => (
              <circle key={r} cx="195" cy="300" r={r} fill={rgbToCss(SCENES[scene].disc)} opacity={[0.08, 0.16, 1][i]} />
            ))}
          </svg>
          <svg className="finish-drift" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <Scene shapes={driftArt(scene, 390, 844)} />
          </svg>
        </>
      )}
      <button className="icon-btn" aria-label={t('Close')} onClick={onClose}>
        <Icon name="close" size={22} />
      </button>
      <div className="finish-page">
        <PagePreview id={theme} logo={logo} />
      </div>
      <div className="finish-words" ref={words}>
        <h1 ref={heading} tabIndex={-1}>
          {t('Your report is ready')}
        </h1>
        <p role="status">
          {report.filedAt
            ? t('Filed. The report is now at the bottom of the home screen.')
            : kind === 'pdf'
              ? tn(expenses.length, '{n} expense in one PDF. The total is {total}.', '{n} expenses in one PDF. The total is {total}.', { total })
              : tn(expenses.length, '{n} expense in one CSV. The total is {total}.', '{n} expenses in one CSV. The total is {total}.', { total })}
        </p>
        {alert}
        <div className="finish-actions">
          {report.filedAt ? (
            <button className="btn primary" onClick={onFinished}>
              {t('Done')}
            </button>
          ) : (
            <button className="btn primary" disabled={exporting !== null} onClick={() => void onFiled()}>
              {t('Mark as filed')}
            </button>
          )}
          <button className="btn" disabled={exporting !== null} onClick={() => onExport(kind)}>
            {exporting === kind ? label(kind) : t('Export again')}
          </button>
          <button className="btn" disabled={exporting !== null} onClick={() => onExport(other)}>
            {label(other)}
          </button>
        </div>
      </div>
    </main>
  )
}
