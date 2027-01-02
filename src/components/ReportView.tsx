import { Fragment, useEffect, useId, useRef, useState } from 'react'
import type { Meal, Report, Expense } from '../types'
import {
  cardCharge,
  CURRENCY_CODE_MESSAGE,
  currencyOf,
  ENTRY_YEAR_MESSAGE,
  formatMoney,
  formatTotal,
  homeOf,
  homeTotal,
  typedRateOf,
  dailyRatesUsed,
  withRate,
  formatDate,
  formatShortDate,
  formatTime,
  formatTripRange,
  isoDateOf,
  dayLabel,
  dayNumbersByDate,
  isCurrencyCode,
  isEntryDate,
  tripRange,
} from '../types'
import { getReport, updateReport as updateStoredReport, listExpenses, deleteReport, getImage, snapshotReport, restoreSnapshot } from '../db'
import { changedSinceExport } from '../exportState'
import { expenseMatches } from '../search'
import TripDayMeals, { amountsOf, draftsOf, type MealAmountDrafts } from './TripDayMeals'
import { foodUsedShare, formatFoodBalance, formatFoodShort, formatPersonalTotal, reportFoodBalance } from '../mealAllowance'
import { formatMileage } from '../mileage'
import { getProfile, keepProject, saveProfile, type Profile } from '../profile'
import { MAX_STRING_LENGTH } from '../backup'
import { billFor } from '../bill'
import { expenseIssues, ISSUE_LABEL } from '../readiness'
import { useModal } from '../hooks/useModal'
import { useScreen } from '../hooks/useScreen'
import { useDailyRates } from '../hooks/useDailyRates'
import { usePresence, DRAWER_EXIT_MS } from '../hooks/usePresence'
import Icon from './icons'
import CurrencySelect from './CurrencySelect'
import DrawerSection, { DrawerGroup, revealField } from './DrawerSection'
import ProjectSelect from './ProjectSelect'
import Details from './Details'
import { HeaderPlanes } from './decorative'
import { contrastText, dayColor, rgbToCss } from '../colors'
import { localeOf, t, tMaybe, tn, type Key } from '../i18n'
import Rich from './Rich'

interface Props {
  reportId: string
  onBack: () => void
  /** The form, for an expense typed in by hand, mileage or an email. */
  onAddExpense: () => void
  /** Open the camera for a receipt in this report. */
  onScan?: () => void
  /** Choose many photos or files for this report. */
  onAddMany?: () => void
  /** Open the trip summary, where the report is exported. */
  onExport?: () => void
  /** What was typed in the search to start with: the one an expense was opened from. */
  initialSearch?: string
  /** `search` is what was typed to find it, to come back to. */
  onEditExpense: (expenseId: string, search: string) => void
  /** The report was deleted; `undo` puts it back. */
  onDeleted: (message: string, undo: () => Promise<void>) => void
}

const HALF_DATE_MESSAGE = 'Finish the trip date, or clear all of it.' satisfies Key

/** A field holding something it can't read, such as a date with no day. Its value is then blank. */
const halfTyped = (field: { current: HTMLInputElement | null }) => !!field.current?.validity.badInput

export default function ReportView({ reportId, onBack, onAddExpense, onScan, onAddMany, onExport, initialSearch = '', onEditExpense, onDeleted }: Props) {
  const [report, setReport] = useState<Report | null>(null)
  // Each save replaces the whole record, so two saves started from the same
  // render (a rate and the meal allowance, both committed as the drawer
  // closes) used to have the second write put the first one's field back, and
  // a save here undid whatever another tab had changed. Saves run one after
  // another, each applied to the report as it is stored at that moment.
  const saveChain = useRef<Promise<void>>(Promise.resolve())
  const updateReport = (change: (latest: Report) => Report | null): Promise<void> => {
    const run = async () => {
      // Shown only once it is stored, so a failed save leaves the screen as
      // it was and the same edit can be tried again.
      const stored = await updateStoredReport(reportId, change)
      if (stored) setReport(stored)
      // Deleted in another tab: there is nothing left to show.
      else onBack()
    }
    const next = saveChain.current.then(run, run)
    saveChain.current = next.catch(() => {})
    return next
  }
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [thumbs, setThumbs] = useState<Map<string, string>>(new Map())
  const [renaming, setRenaming] = useState(false)
  const [nameDraft, setNameDraft] = useState('')
  const [searchOpen, setSearchOpen] = useState(initialSearch !== '')
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  // Not on coming back to a search: the keyboard would cover what it found.
  const [focusSearch, setFocusSearch] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  /** What the menu opens onto, when a button on the report asked for it. */
  const [menuOpenAt, setMenuOpenAt] = useState<'trip' | 'rates' | null>(null)
  const [tripStartDraft, setTripStartDraft] = useState('')
  const [tripEndDraft, setTripEndDraft] = useState('')
  const [mealAllowanceDraft, setMealAllowanceDraft] = useState('')
  const [mealAmountDrafts, setMealAmountDrafts] = useState<MealAmountDrafts>({})
  const [allowanceCurrencyDraft, setAllowanceCurrencyDraft] = useState('')
  // A trip date with a year outside what the app takes (see isEntryDate).
  const [tripDateError, setTripDateError] = useState<string | null>(null)
  const tripDateErrorId = useId()
  const [allowanceCurrencyBad, setAllowanceCurrencyBad] = useState(false)
  const allowanceCurrencyErrorId = useId()
  const projectHintId = useId()
  const tripStartInput = useRef<HTMLInputElement>(null)
  const tripEndInput = useRef<HTMLInputElement>(null)
  const allowanceInput = useRef<HTMLInputElement>(null)
  const allowanceCurrencyInput = useRef<HTMLInputElement>(null)
  // As on an expense, a date saved by an earlier version keeps saving while it
  // is left alone, even with a year that could not be typed now; only a date
  // typed here is held to the range. Otherwise an old mistyped start stopped a
  // correction to the end from saving.
  const tripDateOk = (draft: string, stored: string | undefined) => !draft || isEntryDate(draft) || draft === stored
  const tripStartBad = !!tripDateError && (halfTyped(tripStartInput) || !tripDateOk(tripStartDraft, report?.startDate))
  const tripEndBad = !!tripDateError && (halfTyped(tripEndInput) || !tripDateOk(tripEndDraft, report?.endDate))
  const [profile, setProfile] = useState<Profile>(() => getProfile())
  const [projectDraft, setProjectDraft] = useState('')
  const [exchangeRateDrafts, setExchangeRateDrafts] = useState<Record<string, string>>({})
  const thumbsRef = useRef<Map<string, string>>(new Map())
  // Fields in the drawer save when they lose focus. Closing it with Escape,
  // the backdrop or the close button used to remove the field without it
  // ever losing focus, so the edit was dropped. Blur it first.
  const closeMenu = () => {
    const active = document.activeElement
    if (active instanceof HTMLElement && menuRef.current?.contains(active)) active.blur()
    // Closing saves, and a trip date with a year that can't be used is not
    // saved. The message saying so closed with the menu, and reopening showed
    // the old date, so the change vanished without a word. Ask first; staying
    // leaves the menu open on the date.
    const startOk = tripDateOk(tripStartDraft, report?.startDate)
    if (!startOk || !tripDateOk(tripEndDraft, report?.endDate)) {
      const close = window.confirm(
        `${t(ENTRY_YEAR_MESSAGE)} ${t('Close the menu and keep the trip dates already saved?')}`,
      )
      if (!close) {
        setTripDateError(t(ENTRY_YEAR_MESSAGE))
        revealField((startOk ? tripEndInput : tripStartInput).current)
        return
      }
    }
    // The same for anything else typed here that was not saved.
    const inputs = Array.from(menuRef.current?.querySelectorAll('input') ?? [])
    const unread = inputs.find((field) => field.validity.badInput)
    const typedCurrency = allowanceCurrencyDraft.trim()
    if (unread || (typedCurrency && !isCurrencyCode(typedCurrency))) {
      const why = unread ? t("One of the fields has something in it that can't be read.") : t(CURRENCY_CODE_MESSAGE)
      if (!window.confirm(`${why} ${t('Close the menu and keep what was already saved?')}`)) {
        if (!unread) setAllowanceCurrencyBad(true)
        revealField(unread ?? allowanceCurrencyInput.current)
        return
      }
    }
    setMenuOpen(false)
    // A number typed without tapping Add, which every other field here would have saved.
    addProjectNumber()
  }
  const menuRef = useModal<HTMLDivElement>(menuOpen, () => closeMenu())
  // Kept on screen for the slide-out after menuOpen goes false; see usePresence.
  const menuShown = usePresence(menuOpen, DRAWER_EXIT_MS)
  const refresh = async () => {
    const r = await getReport(reportId)
    if (!r) {
      onBack()
      return
    }
    const list = await listExpenses(reportId)
    // Shown together: a report without its expenses reads as changed since
    // its export for a moment.
    setReport(r)
    setExpenses(list)

    const next = new Map<string, string>()
    for (const e of list) {
      if (!e.imageId) continue
      const existing = thumbsRef.current.get(e.imageId)
      if (existing) {
        next.set(e.imageId, existing)
      } else {
        const img = await getImage(e.imageId)
        if (img) next.set(e.imageId, URL.createObjectURL(img.blob))
      }
    }
    // Revoke thumbnails no longer in use
    for (const [id, url] of thumbsRef.current) {
      if (!next.has(id)) URL.revokeObjectURL(url)
    }
    thumbsRef.current = next
    setThumbs(next)
  }

  useEffect(() => {
    void refresh()
    return () => {
      for (const url of thumbsRef.current.values()) URL.revokeObjectURL(url)
      thumbsRef.current = new Map()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reportId])

  const home = homeOf(report ?? undefined)
  const totalDisplay = formatTotal(expenses, undefined, home)
  const personalTotal = formatPersonalTotal(expenses)

  // ---- Conversion to the home currency (see rateOf) ----

  const foreignCurrencies = [
    ...new Set(expenses.map((e) => currencyOf(e.currency)).filter((c) => c !== home)),
  ].sort()
  // The allowance's own currency needs a rate too: a meal in another currency
  // is converted to it through the home currency.
  const allowanceCurrency = report?.dailyMealAllowance ? (report.mealAllowanceCurrency ?? home) : home
  const rateCurrencies =
    allowanceCurrency === home ? foreignCurrencies : [...new Set([...foreignCurrencies, allowanceCurrency])].sort()
  const converted = homeTotal(expenses, report ?? undefined)
  const lookup = useDailyRates(report, expenses, updateReport)
  const dailyRates = report ? dailyRatesUsed(report, expenses) : []

  // ---- Search ----

  const query = searchQuery.trim()
  const searching = searchOpen && query.length > 0
  const visible = searching ? expenses.filter((e) => expenseMatches(e, query)) : expenses

  const toggleSearch = () => {
    if (searchOpen) setSearchQuery('')
    setFocusSearch(!searchOpen)
    setSearchOpen((v) => !v)
  }

  // ---- Day grouping ----
  // "Day N" is the calendar offset of an expense's date from the trip start
  // (or its rank among the report's dates), so it stays the same under
  // search. The list is in date and time order (listExpenses), so each date
  // is one run; a banner opens each run, and one "No date" banner opens the
  // undated expenses at the end.
  const dayNumberByDate = dayNumbersByDate(expenses, report?.startDate)
  const lastVisibleIndex = visible.length - 1

  // Set once the rename is saved or cancelled: taking the focused field off
  // the page can fire its blur, which would save again.
  const renameEnded = useRef(false)
  const startRename = () => {
    if (!report) return
    renameEnded.current = false
    setNameDraft(report.name)
    setRenaming(true)
  }

  const saveRename = async () => {
    if (!report || renameEnded.current) return
    renameEnded.current = true
    const name = nameDraft.trim()
    setRenaming(false)
    await updateReport((latest) => (name && name !== latest.name ? { ...latest, name } : null))
  }

  const cancelRename = () => {
    renameEnded.current = true
    setRenaming(false)
  }

  const openMenu = async (at: typeof menuOpenAt = null) => {
    // Read again: the fields save as a set when the menu closes, so filled from
    // what this screen last read they put back whatever another tab changed.
    const report = await getReport(reportId)
    if (!report) {
      onBack()
      return
    }
    setReport(report)
    // A report may have no trip dates (they are optional since 1.25.0, and
    // the card then shows its receipts' dates), so a blank stays blank
    // rather than turning into today the moment the menu is closed.
    setTripStartDraft(report.startDate ?? '')
    setTripEndDraft(report.endDate ?? '')
    setMealAllowanceDraft(report.dailyMealAllowance ? String(report.dailyMealAllowance) : '')
    setMealAmountDrafts(draftsOf(report.mealAmounts))
    // Blank for an allowance saved before 1.31.0, which has no currency and
    // keeps its reading until one is typed. A first allowance starts in the home currency.
    setAllowanceCurrencyDraft(report.mealAllowanceCurrency ?? (report.dailyMealAllowance ? '' : homeOf(report)))
    setTripDateError(null)
    setAllowanceCurrencyBad(false)
    // Re-read in case the saved project list was edited since this screen opened.
    setProfile(getProfile())
    setProjectDraft('')
    setExchangeRateDrafts({})
    setMenuOpenAt(at)
    setMenuOpen(true)
  }

  const saveExchangeRate = async (currency: string, { value, validity }: HTMLInputElement) => {
    // Something the field can't read arrives as blank. The rate stays; closing
    // the menu says so.
    if (!report || validity.badInput) return
    const rate = parseFloat(value)
    await updateReport((latest) =>
      // The home currency was changed in another tab, and this rate is for the old one.
      homeOf(latest) !== home
        ? null
        : // An empty/invalid entry clears the rate rather than storing 0/NaN —
          // that currency's total goes back to "missing" instead of $0.
          withRate(latest, currency, Number.isFinite(rate) && rate > 0 ? rate : null),
    )
  }

  /** The rates and card charges for the old one stay stored, for changing back. */
  const saveHome = async (next: string) => {
    setExchangeRateDrafts({})
    await updateReport((latest) => {
      const { homeCurrency: _old, ...rest } = latest
      return next === 'USD' ? rest : { ...rest, homeCurrency: next }
    })
  }

  const saveMealAmount = async (meal: Meal, { value, validity }: HTMLInputElement) => {
    // As for a rate: what the field can't read leaves the saved amount alone.
    if (validity.badInput) return
    await updateReport((latest) => {
      const { [meal]: amount } = amountsOf({ [meal]: value })
      if (amount === latest.mealAmounts?.[meal]) return null
      const { [meal]: _old, ...others } = latest.mealAmounts ?? {}
      return { ...latest, mealAmounts: amount === undefined ? others : { ...others, [meal]: amount } }
    })
  }

  const saveProjectNumber = async (projectNumber: string) => {
    if (!report) return
    await updateReport((latest) => ({ ...latest, projectNumber }))
  }

  /** Charges this report to the number typed in its menu, and keeps it for others. */
  const addProjectNumber = () => {
    if (!projectDraft.trim()) return
    // Read again, so that a profile changed in another tab is kept.
    const kept = keepProject(getProfile(), projectDraft)
    setProjectDraft('')
    // First: it needs no room in the small store the profile is in, which
    // throws when it is full (GlobalErrorToast says so).
    void saveProjectNumber(kept.code)
    saveProfile(kept.profile)
    setProfile(kept.profile)
  }

  const setFiled = async (filed: boolean) => {
    await updateReport((latest) => {
      if (filed) return { ...latest, filedAt: Date.now() }
      const { filedAt: _filed, ...rest } = latest
      return rest
    })
  }

  // A second tap took a second snapshot, after the delete had started, and its
  // Undo replaced the first one's: it put back the report without its photos,
  // or nothing at all.
  const deletingRef = useRef(false)
  const removeReport = async () => {
    if (!report || deletingRef.current) return
    deletingRef.current = true
    // Kept in memory until the toast's Undo has gone: a question before the
    // delete is answered by habit, an Undo after it by someone who can see
    // what went.
    try {
      const snapshot = await snapshotReport(report.id)
      await deleteReport(report.id)
      setMenuOpen(false)
      onDeleted(t('Deleted "{name}"', { name: report.name }), () => restoreSnapshot(snapshot))
    } catch (err) {
      deletingRef.current = false
      throw err
    }
  }

  const saveTripSettings = async () => {
    if (!report) return
    // One the field can't read arrives as blank, which would turn it off.
    const typedAllowance = Math.max(0, parseFloat(mealAllowanceDraft)) || 0
    const dailyMealAllowance = halfTyped(allowanceInput) ? (report.dailyMealAllowance ?? 0) : typedAllowance
    // Saved only as a code, or left as it was. No allowance, no currency to set.
    const typedCurrency = allowanceCurrencyDraft.trim().toUpperCase()
    const mealAllowanceCurrency = dailyMealAllowance && isCurrencyCode(typedCurrency) ? typedCurrency : undefined
    setAllowanceCurrencyBad(!!typedCurrency && !isCurrencyCode(typedCurrency))
    const withAllowance = (latest: Report): Report => ({
      ...latest,
      dailyMealAllowance,
      ...(mealAllowanceCurrency ? { mealAllowanceCurrency } : {}),
    })
    const allowanceChanged = (latest: Report) =>
      dailyMealAllowance !== (latest.dailyMealAllowance ?? 0) ||
      (mealAllowanceCurrency !== undefined && mealAllowanceCurrency !== latest.mealAllowanceCurrency)
    // A mistyped year is not saved, and the message stays until it is
    // corrected. The allowance beside it still saves.
    const unfinished = halfTyped(tripStartInput) || halfTyped(tripEndInput)
    const datesOk =
      !unfinished && tripDateOk(tripStartDraft, report.startDate) && tripDateOk(tripEndDraft, report.endDate)
    setTripDateError(datesOk ? null : t(unfinished ? HALF_DATE_MESSAGE : ENTRY_YEAR_MESSAGE))
    if (!datesOk) {
      await updateReport((latest) => (allowanceChanged(latest) ? withAllowance(latest) : null))
      return
    }
    const startDate = tripStartDraft
    // The end is held to the start only when both have years that can be
    // typed. An old start of 20266 would otherwise drag a corrected end with
    // it, and an old end of 0026 would be moved without anyone touching it.
    const endDate =
      isEntryDate(startDate) && isEntryDate(tripEndDraft) && tripEndDraft < startDate ? startDate : tripEndDraft
    setTripEndDraft(endDate)
    await updateReport((latest) =>
      startDate !== (latest.startDate ?? '') ||
      endDate !== (latest.endDate ?? '') ||
      allowanceChanged(latest)
        ? { ...withAllowance(latest), startDate, endDate }
        : null,
    )
  }

  const heading = useScreen(report && report.name)
  if (!report) return <p className="muted center">{t('Loading…')}</p>

  const range = tripRange(report, expenses)
  // An allowance from before 1.31.0 has no currency (see mealAllowance.ts),
  // so it is shown as the plain number that was typed.
  const allowance = !report.dailyMealAllowance
    ? ''
    : report.mealAllowanceCurrency
      ? formatMoney(report.dailyMealAllowance, report.mealAllowanceCurrency)
      : report.dailyMealAllowance.toLocaleString(localeOf())
  const details = [
    formatTripRange(range.start, range.end),
    allowance && t('Meals {amount}/day', { amount: allowance }),
    report.projectNumber ?? '',
  ].filter(Boolean)
  const changed = changedSinceExport(report, expenses)
  const status = report.filedAt
    ? t('Filed {date}', { date: formatShortDate(isoDateOf(report.filedAt)) })
    : changed
      ? t('Changed since export')
      : report.exportedAt
        ? t('Exported {date}', { date: formatShortDate(isoDateOf(report.exportedAt)) })
        : ''

  const addExpense = (
    <button type="button" className="btn ghost small with-icon" onClick={onAddExpense}>
      <Icon name="plus" size={16} /> {t('Add expense')}
    </button>
  )

  return (
    <>
      <header className="topbar">
        <button className="icon-btn" onClick={onBack} aria-label={t('Back to reports')}>
          <Icon name="chevron-left" size={22} />
        </button>
        {/* The report's name is the page heading below the bar, where it has
            the width to be read in full. In the bar it was cut to
            "Memphi…" on a 390px phone, and at 320px the bar wrapped. */}
        <HeaderPlanes />
        {expenses.length > 0 && (
          <button
            className="icon-btn"
            aria-label={searchOpen ? t('Close search') : t('Search expenses')}
            onClick={toggleSearch}
          >
            <Icon name={searchOpen ? 'close' : 'search'} size={20} />
          </button>
        )}
        <button className="btn primary small" onClick={onExport} disabled={expenses.length === 0}>
          {t('Export')}
        </button>
        <button className="icon-btn" aria-label={t('Report settings')} onClick={() => void openMenu()}>
          <Icon name="menu" size={20} />
        </button>
      </header>

      {menuShown && (
        <div className={`drawer-backdrop${menuOpen ? '' : ' is-closing'}`} onClick={closeMenu}>
          <div
            ref={menuRef}
            className="drawer"
            inert={!menuOpen || undefined}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-menu-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <h2 id="report-menu-title">{t('Report settings')}</h2>
              <button className="icon-btn" aria-label={t('Close menu')} onClick={closeMenu}>
                <Icon name="close" />
              </button>
            </div>

            <div className="drawer-section">
              <DrawerGroup title={t('Trip')}>
                <DrawerSection title={t('Trip dates')} value={formatTripRange(report.startDate ?? '', report.endDate ?? '') || t('Add')} open={menuOpenAt === 'trip'}>
                  <p className="muted">
                    {t("Sets Day 1 for this report's timeline and PDF. Left blank, the report uses the dates on its receipts.")}
                  </p>
                  <div className="field-grid">
                    <label className="field">
                      <span>{t('Trip start')}</span>
                      <input
                        ref={tripStartInput}
                        type="date"
                        aria-invalid={tripStartBad || undefined}
                        aria-describedby={tripStartBad ? tripDateErrorId : undefined}
                        value={tripStartDraft}
                        onChange={(e) => {
                          setTripStartDraft(e.target.value)
                          // As on save: an end saved with a mistyped year by an
                          // earlier version is not moved along with the start.
                          const start = e.target.value
                          if (isEntryDate(start) && isEntryDate(tripEndDraft) && tripEndDraft < start) {
                            setTripEndDraft(start)
                          }
                        }}
                        onBlur={() => void saveTripSettings()}
                      />
                    </label>
                    <label className="field">
                      <span>{t('Trip end')}</span>
                      <input
                        ref={tripEndInput}
                        type="date"
                        min={tripStartDraft || undefined}
                        aria-invalid={tripEndBad || undefined}
                        aria-describedby={tripEndBad ? tripDateErrorId : undefined}
                        value={tripEndDraft}
                        onChange={(e) => setTripEndDraft(e.target.value)}
                        onBlur={() => void saveTripSettings()}
                      />
                    </label>
                  </div>
                  {tripDateError && (
                    <div className="scan-banner warn" role="alert" id={tripDateErrorId}>
                      {tripDateError}
                    </div>
                  )}
                </DrawerSection>

                <DrawerSection
                  title={t('Daily meal allowance')}
                  value={allowance || t('Add')}
                  open={menuOpenAt === 'trip'}
                >
                  <div className="field-grid">
                    <label className="field">
                      <span>{t('Daily meal allowance')}</span>
                      <input
                        ref={allowanceInput}
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={mealAllowanceDraft}
                        onChange={(e) => setMealAllowanceDraft(e.target.value)}
                        onBlur={() => void saveTripSettings()}
                      />
                    </label>
                    <label className="field">
                      <span>{t('Allowance currency')}</span>
                      <input
                        ref={allowanceCurrencyInput}
                        maxLength={3}
                        autoCapitalize="characters"
                        autoCorrect="off"
                        placeholder={t('Not set')}
                        aria-invalid={allowanceCurrencyBad || undefined}
                        aria-describedby={allowanceCurrencyBad ? allowanceCurrencyErrorId : undefined}
                        value={allowanceCurrencyDraft}
                        onChange={(e) => setAllowanceCurrencyDraft(e.target.value.toUpperCase())}
                        onBlur={() => void saveTripSettings()}
                      />
                    </label>
                    <TripDayMeals
                      daily={mealAllowanceDraft}
                      currency={allowanceCurrencyDraft}
                      firstOff={report.firstDayMealsOff ?? []}
                      lastOff={report.lastDayMealsOff ?? []}
                      amounts={mealAmountDrafts}
                      onFirstOff={(change) =>
                        void updateReport((latest) => ({ ...latest, firstDayMealsOff: change(latest.firstDayMealsOff ?? []) }))
                      }
                      onLastOff={(change) =>
                        void updateReport((latest) => ({ ...latest, lastDayMealsOff: change(latest.lastDayMealsOff ?? []) }))
                      }
                      onAmount={(meal, value) => setMealAmountDrafts((drafts) => ({ ...drafts, [meal]: value }))}
                      onAmountBlur={(meal, input) => void saveMealAmount(meal, input)}
                    />
                  </div>
                  {allowanceCurrencyBad && (
                    <div className="scan-banner warn" role="alert" id={allowanceCurrencyErrorId}>
                      {t(CURRENCY_CODE_MESSAGE)}
                    </div>
                  )}
                </DrawerSection>

                <DrawerSection title={t('Project number')} value={report.projectNumber || profile.projectNumber || t('Add')}>
                  <p className="muted">
                    {t("Which project this report is charged to — it's printed on the PDF summary page.")}
                  </p>
                  {/* Also when the list is empty but this report still has a
                      number, so it can be changed or cleared. */}
                  {(profile.projects.length > 0 || !!report.projectNumber) && (
                    <div className="field-grid project-pick">
                      <ProjectSelect
                        value={report.projectNumber ?? ''}
                        projects={
                          report.projectNumber && !profile.projects.includes(report.projectNumber)
                            ? [...profile.projects, report.projectNumber]
                            : profile.projects
                        }
                        defaultProject={profile.projectNumber}
                        onChange={(value) => void saveProjectNumber(value)}
                        label={t('Charge to')}
                      />
                    </div>
                  )}
                  <form
                    className="project-add"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (!projectDraft.trim()) return
                      const menu = menuRef.current
                      addProjectNumber()
                      // On to the list, which has the number now. Add is off
                      // again, and the focus would be lost with it.
                      requestAnimationFrame(() => menu?.querySelector<HTMLElement>('.project-pick select')?.focus())
                    }}
                  >
                    <input
                      aria-label={t('Project number to add')}
                      aria-describedby={projectHintId}
                      maxLength={MAX_STRING_LENGTH}
                      placeholder="PRJ-42"
                      value={projectDraft}
                      onChange={(e) => setProjectDraft(e.target.value)}
                    />
                    <button type="submit" className="btn primary small" disabled={!projectDraft.trim()}>
                      {t('Add')}
                    </button>
                  </form>
                  <p className="muted" id={projectHintId}>
                    {t('A number you add here is saved for your other reports too.')}
                  </p>
                </DrawerSection>
              </DrawerGroup>

              <DrawerGroup title={t('Money')}>
                <DrawerSection title={t('Home currency')} value={home}>
                  <p className="muted">
                    {t("The currency of this report's totals, here and in the PDF and CSV. Each home currency has its own exchange rates and card charges, which are kept if you change it.")}
                  </p>
                  <CurrencySelect value={home} onChange={(next) => void saveHome(next)} />
                </DrawerSection>

                {rateCurrencies.length > 0 && (
                  <DrawerSection
                    title={t('Exchange rates')}
                    value={
                      converted.missingRates.length > 0
                        ? t('Missing: {currencies}', { currencies: converted.missingRates.join(', ') })
                        : formatMoney(converted.total, home)
                    }
                    due={converted.missingRates.length > 0}
                    open={menuOpenAt === 'rates'}
                  >
                    <p className="muted">
                      {profile.typedRatesOnly
                        ? t('Enter what 1 unit of each currency is in {currency}. An expense with a card charge uses that instead.', { currency: home })
                        : t("Each expense uses the rate for its date from Frankfurter (frankfurter.dev), based on central bank rates. To use one rate for the whole report, enter what 1 unit is in {currency}. An expense with a card charge uses that instead.", { currency: home })}
                    </p>
                    <div className="usd-total-display">
                      <strong>{formatMoney(converted.total, home)}</strong>
                      {converted.missingRates.length > 0 && (
                        <span className="usd-total-note">
                          {t('Excludes {currencies}: no rate set', { currencies: converted.leftOut.join(', ') })}
                        </span>
                      )}
                    </div>
                    <div className="field-grid">
                      {rateCurrencies.map((currency) => (
                        <label className="field" key={currency}>
                          <span>1 {currency} =</span>
                          <input
                            type="number"
                            inputMode="decimal"
                            step="0.0001"
                            min="0"
                            placeholder={profile.typedRatesOnly ? t('e.g. 1.08') : t('Automatic')}
                            // The stored rate until one is typed: shown blank, it
                            // was deleted when the field was left.
                            value={exchangeRateDrafts[currency] ?? String(typedRateOf(report, currency) ?? '')}
                            onChange={(e) => {
                              // Read now: React may run the function below after
                              // it has put the field's old value back.
                              const { value } = e.target
                              setExchangeRateDrafts((d) => ({ ...d, [currency]: value }))
                            }}
                            onBlur={(e) => void saveExchangeRate(currency, e.target)}
                          />
                        </label>
                      ))}
                    </div>
                    {dailyRates.length > 0 && (
                      <ul className="daily-rates">
                        {dailyRates.map(({ date, currency, rate }) => (
                          <li key={date + currency}>
                            <span>{formatShortDate(date)}</span>
                            <bdi dir="ltr">{`1 ${currency} = ${rate} ${home}`}</bdi>
                          </li>
                        ))}
                      </ul>
                    )}
                    {/* Asked for by hand, so also with the setting off or the report filed. */}
                    {lookup.needed && (
                      <button type="button" className="btn ghost small" aria-disabled={lookup.busy} onClick={() => !lookup.busy && lookup.lookUp()}>
                        {lookup.busy ? t('Looking up rates…') : t('Look up rates')}
                      </button>
                    )}
                    <p className="muted" role="status">
                      {!lookup.busy && lookup.problem === 'offline' && t("Couldn't get the rates. Check your connection and try again, or enter a rate.")}
                      {!lookup.busy && lookup.problem === 'none' && t('No published rate was found for every date. Enter a rate for what is missing.')}
                    </p>
                  </DrawerSection>
                )}
              </DrawerGroup>

              <DrawerGroup title={t('Report')}>
                <DrawerSection title={t('Status')} value={report.filedAt ? t('Filed {date}', { date: formatShortDate(isoDateOf(report.filedAt)) }) : t('Not filed')}>
                  <p className="muted">
                    {report.exportedAt
                      ? [
                          t('Last exported {when}.', {
                            when: new Date(report.exportedAt).toLocaleString(localeOf(), { dateStyle: 'medium', timeStyle: 'short' }),
                          }),
                          changed && t('The report has changed since, so export it again to include that.'),
                        ]
                          .filter(Boolean)
                          .join(' ')
                      : t('Not exported yet.')}{' '}
                    {t("Mark the report filed once it's in your expense system. Filed reports move to the bottom of the home screen.")}
                  </p>
                  <label className="toggle-row">
                    <input type="checkbox" checked={!!report.filedAt} onChange={(e) => void setFiled(e.target.checked)} />
                    <span>{t('Filed')}</span>
                  </label>
                </DrawerSection>

                <DrawerSection title={t('Delete')}>
                  <p className="muted">
                    {t("Removes this report with all its expenses and receipts. You can undo it for a few seconds afterwards; after that it's gone unless you have a backup.")}
                  </p>
                  <button type="button" className="btn ghost small danger-btn" onClick={() => void removeReport()}>
                    <Icon name="trash" size={16} /> {t('Delete report')}
                  </button>
                </DrawerSection>
              </DrawerGroup>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="search-bar">
          <Icon name="search" size={16} />
          <input
            autoFocus={focusSearch}
            type="text"
            inputMode="search"
            aria-label={t('Search expenses in this report')}
            placeholder={t('Search title, merchant, or amount…')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="icon-btn" aria-label={t('Clear search')} onClick={() => setSearchQuery('')}>
              <Icon name="close" size={14} />
            </button>
          )}
        </div>
      )}

      <section className="report-heading">
        {renaming ? (
          <form
            className="rename-form"
            onSubmit={(e) => {
              e.preventDefault()
              void saveRename()
            }}
          >
            {/* Capped like every other free-text field that reaches a stored
                record, at the app's limit on typed text, which is kept below
                what a restore accepts. */}
            <input
              autoFocus
              aria-label={t('Report name')}
              maxLength={MAX_STRING_LENGTH}
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              onBlur={() => void saveRename()}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && !e.nativeEvent.isComposing) cancelRename()
              }}
            />
          </form>
        ) : (
          // The heading holds a real button, so renaming needs no pointer; the
          // button inside a heading keeps the heading a heading.
          <h1 className="report-title" ref={heading} tabIndex={-1}>
            <button type="button" className="report-title-btn" onClick={startRename}>
              <bdi>{report.name}</bdi>
              <span className="report-title-edit" aria-hidden="true">
                <Icon name="edit" size={16} />
              </span>
              <span className="sr-only"> {t('(rename)')}</span>
            </button>
          </h1>
        )}
        {(details.length > 0 || status) && (
          <button type="button" className="report-details" onClick={() => void openMenu()}>
            <span>
              <Details parts={details} />
            </span>
            {status && <span className={`status-chip${report.filedAt ? ' filed' : changed ? ' due' : ''}`}>{status}</span>}
          </button>
        )}
        {/* A report made by a scan starts with neither, and nothing said that
            either could be set. */}
        {!report.startDate && !report.dailyMealAllowance && !report.filedAt && (
          <button type="button" className="report-add-trip" onClick={() => void openMenu('trip')}>
            <Icon name="plus" size={16} /> {t('Add trip dates and meal allowance')}
          </button>
        )}
      </section>

      <div className="report-summary-bar">
        <span>
          {searching
            ? tn(expenses.length, '{shown} of {n} match', '{shown} of {n} matches', { shown: visible.length })
            : tn(expenses.length, '{n} expense', '{n} expenses')}
        </span>
        <span className="report-summary-totals">
          <strong>{totalDisplay}</strong>
          {/* The figure the PDF prints for a report in more than one
              currency. It was only inside the menu, so a report in pounds and
              dollars showed "£14.20 + $0.00" here and nothing in dollars. */}
          {foreignCurrencies.length > 0 && (
            <button type="button" className="usd-line" onClick={() => void openMenu('rates')}>
              {converted.missingRates.length > 0 && lookup.busy
                ? t('Looking up rates…')
                : converted.missingRates.length > 0
                ? t('{home} total needs a rate for {currencies}', { home, currencies: converted.missingRates.join(', ') })
                : t('{amount} in {currency}', { amount: formatMoney(converted.total, home), currency: home })}
            </button>
          )}
        </span>
      </div>

      {personalTotal && (
        <div className="report-payback-bar">
          <span>
            <Rich
              text="Personal charges to repay: <b>{amount}</b>"
              params={{ amount: personalTotal }}
              tags={{ b: (words) => <strong>{words}</strong> }}
            />
          </span>
        </div>
      )}

      <main className="content">
        {expenses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Icon name="camera" size={52} />
            </div>
            <h2>{t('No expenses yet')}</h2>
            <p className="muted">{t('Scan your first receipt, or tap Add many to choose photos you already have.')}</p>
            <p className="start-actions">{addExpense}</p>
          </div>
        ) : searching && visible.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Icon name="search" size={52} />
            </div>
            <h2>{t('No matches')}</h2>
            <p className="muted">{t('Try a different title, merchant, or amount.')}</p>
          </div>
        ) : (
          <>
            {!searching && <p className="list-actions report-actions">{addExpense}</p>}
            <ol className="timeline">
              {visible.map((expense, index) => {
                const previous = visible[index - 1]
                const opensDay = !!expense.date && expense.date !== previous?.date
                const opensUndated = !expense.date && (index === 0 || !!previous?.date)
                const dayNumber = opensDay ? dayNumberByDate.get(expense.date) : undefined
                const foodBalance =
                  opensDay ? reportFoodBalance(report, expenses, expense.date) : null
                const issues = expenseIssues(expense, report, expenses)
                const thumb = thumbs.get(expense.imageId ?? billFor(expense, expenses)?.imageId ?? '')
                const time = formatTime(expense.time)
                const charged = cardCharge(expense, home)
                return (
                  <Fragment key={expense.id}>
                    {dayNumber !== undefined && (
                      <li
                        className="day-divider"
                        style={{
                          background: rgbToCss(dayColor(dayNumber)),
                          color: rgbToCss(contrastText(dayColor(dayNumber))),
                        }}
                      >
                        <div className="day-divider-top">
                          <h2 className="day-divider-label">{dayLabel(dayNumber)}</h2>
                          <span className="day-divider-date">{formatDate(expense.date)}</span>
                        </div>
                        {foodBalance && (
                          <>
                            <span className={`food-left${foodBalance.over ? ' over' : ''}`} title={formatFoodBalance(foodBalance)}>
                              <Icon name={foodBalance.over ? 'warning' : 'meal'} size={13} />
                              <span aria-hidden="true">{formatFoodShort(foodBalance)}</span>
                              <span className="sr-only">{formatFoodBalance(foodBalance)}</span>
                            </span>
                            {/* Along the bottom edge of the header: how much of the allowance is gone. */}
                            <span
                              className="food-used"
                              aria-hidden="true"
                              style={{ width: `${foodUsedShare(foodBalance) * 100}%` }}
                            />
                        </>
                      )}
                    </li>
                  )}
                  {opensUndated && (
                    <li className="day-divider undated">
                      <div className="day-divider-top">
                        <h2 className="day-divider-label">{t('No date')}</h2>
                        <span className="day-divider-date">{t('Add a date so it lands on the right day')}</span>
                      </div>
                    </li>
                  )}
                  <li className="timeline-item">
                    <div className="timeline-marker">
                      <span className="timeline-dot" />
                      {index !== lastVisibleIndex && <span className="timeline-line" />}
                    </div>

                    <div className="expense-card">
                      {/* The title is a real button, so opening an expense
                          needs no pointer. Its ::after is stretched across
                          the card (see styles.css), so the tap target is the
                          whole card. Moving and deleting live in the editor,
                          which the card opens: the row of arrows that used
                          to sit under every card took 40% of its height and
                          was easy to hit by accident. */}
                      <div className="expense-card-body">
                        {thumb ? (
                          <img className="expense-thumb" src={thumb} alt="" />
                        ) : (
                          <div className="expense-thumb placeholder">
                            <Icon name={expense.mileage ? 'car' : 'receipt'} size={22} />
                          </div>
                        )}
                        <div className="expense-info">
                          <h3>
                            <button type="button" className="expense-open" onClick={() => onEditExpense(expense.id, searching ? searchQuery : '')}>
                              <span className="expense-open-label">
                                {expense.title || expense.merchant || t('Untitled expense')}
                              </span>
                            </button>
                          </h3>
                          <p className="muted">{[time, tMaybe(expense.category), expense.mileage && formatMileage(expense.mileage, expense.currency)].filter(Boolean).join(' · ')}</p>
                          {issues.length > 0 && (
                            <p className="expense-flags">
                              {issues.map((issue) => (
                                <span key={issue} className="flag">
                                  {t(ISSUE_LABEL[issue])}
                                </span>
                              ))}
                            </p>
                          )}
                        </div>
                        <span className="expense-amount">
                          {formatMoney(expense.amount, expense.currency)}
                          {charged !== null && (
                            <span className="expense-charged">{t('{amount} charged', { amount: formatMoney(charged, home) })}</span>
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                </Fragment>
              )
            })}
          </ol>
          </>
        )}

        <div className="fab-pair">
          <button className="fab" onClick={() => onScan?.()}>
            <Icon name="camera" size={20} />
            {t('Scan receipt')}
          </button>
          <button className="fab second" onClick={() => onAddMany?.()}>
            <Icon name="image" size={20} />
            {t('Add many')}
          </button>
        </div>
      </main>
    </>
  )
}

