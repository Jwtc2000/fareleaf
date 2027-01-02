import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import TripDayMeals, { amountsOf, draftsOf, type MealAmountDrafts } from './TripDayMeals'
import type { Meal, Expense, Report } from '../types'
import {
  CURRENCY_CODE_MESSAGE,
  ENTRY_YEAR_MESSAGE,
  compareIsoDates,
  daysBetween,
  formatMoney,
  formatShortDate,
  formatTime,
  formatTotal,
  homeOf,
  formatTripRange,
  isCurrencyCode,
  isEntryDate,
  isoDateOf,
  newId,
  todayIso,
  tripRange,
} from '../types'
import {
  isPrivateWindowError,
  listHiddenExpenses,
  listReports,
  listExpenses,
  recoverHiddenExpenses,
  saveReport,
  getReport,
} from '../db'
import { changedSinceExport } from '../exportState'
import { makeRecoveredReport } from '../filing'
import { salvageBackup } from '../salvage'
import {
  BACKED_UP_EVENT,
  backupResult,
  shareBackupAgain,
  exportBackup,
  validateBackup,
  commitBackup,
  lastBackupAt,
  backupIsStale,
  dismissBackupWarning,
  addedSinceBackup,
  backupNudgeDue,
  MAX_STRING_LENGTH,
  BackupTooLargeError,
  type BackupPlan,
} from '../backup'
import CurrencySelect from './CurrencySelect'
import { addProject, getProfile, newReportHome, removeProject, saveProfile, type Profile } from '../profile'
import { expenseMatches } from '../search'
import { dropDraft, listDrafts, type KeptDraft } from '../draftStore'
import { feedbackHref } from '../feedback'
import { canShareFromPhone, inWebKitTab, shouldInstallFirst } from '../welcome'
import { useModal } from '../hooks/useModal'
import { useScreen } from '../hooks/useScreen'
import { usePresence, DRAWER_EXIT_MS } from '../hooks/usePresence'
import Icon from './icons'
import DrawerSection, { DrawerGroup } from './DrawerSection'
import MealsTodayCard from './MealsTodayCard'
import ProjectSelect from './ProjectSelect'
import RestoreSheet, { notRecovered } from './RestoreSheet'
import Details from './Details'
import { HeaderPlanes, SeasonGreeting } from './decorative'
import { LogoTitle } from './LogoTitle'
import { applySeason, decorationsOn, setDecorations } from '../season'
import { currentLanguage, LANGUAGES, localeOf, t, tn } from '../i18n'
import { chosenTheme } from '../theme'
import LanguageSelect from './LanguageSelect'
import ThemeSelect from './ThemeSelect'
import PdfLogoPicker from './PdfLogoPicker'
import PdfThemeSelect, { pdfThemeName } from './PdfThemeSelect'
import { pdfThemeOf, withPdfTheme } from '../pdfThemes'

interface ReportSummary {
  report: Report
  count: number
  totalDisplay: string
  /** Different from the PDF or CSV last exported. */
  changed: boolean
  /** The trip's first and last day: its dates, or its receipts'. */
  start: string
  end: string
}

interface Props {
  /** Changes when an Undo puts records back, so the list is read again. */
  dataVersion?: number
  onOpenReport: (id: string) => void
  /** `search` is what was typed to find it, to come back to. */
  onEditExpense: (reportId: string, expenseId: string, search: string) => void
  /** The search to start with: the one a result was opened from. */
  initialSearch?: string
  /** Open the camera for a receipt that files itself by date. */
  onScan?: () => void
  /** Choose many photos or files, each filed by its date. */
  onAddMany?: () => void
  onPasteEmail?: () => void
  /** Open the page that lists everything the app does. */
  onIncluded?: () => void
  onHelp?: () => void
  onNews?: () => void
  /** Open the editor on a receipt that wasn't saved. */
  onContinueDraft?: (id: string, reportId?: string) => void
}

/** Newest trip first; a report with no dates at all by when it was made. */
function byTrip(a: ReportSummary, b: ReportSummary): number {
  if (a.start && b.start) return compareIsoDates(b.start, a.start) || b.report.createdAt - a.report.createdAt
  if (a.start || b.start) return a.start ? 1 : -1
  return b.report.createdAt - a.report.createdAt
}

/** What a card says about where the report stands, if anything. */
function reportStatus({ report, count, end, changed }: ReportSummary): { text: string; tone: 'filed' | 'done' | 'due' } | null {
  if (report.filedAt) return { text: t('Filed {date}', { date: formatShortDate(isoDateOf(report.filedAt)) }), tone: 'filed' }
  if (changed) return { text: t('Changed since export'), tone: 'due' }
  if (report.exportedAt) return { text: t('Exported {date}', { date: formatShortDate(isoDateOf(report.exportedAt)) }), tone: 'done' }
  if (count > 0 && end && isEntryDate(end)) {
    const ago = daysBetween(end, todayIso())
    if (ago >= 1) return {
        text: ago === 1 ? t('Not exported · ended yesterday') : t('Not exported · ended {n} days ago', { n: ago }),
        tone: 'due',
      }
  }
  return null
}

/** The daily meal allowance suggested in someone's very first report. */
const FIRST_ALLOWANCE = '75'

/**
 * The meal allowance settings of the newest report that had one, to start a new
 * report with. Blank for someone whose reports have none, who does without.
 */
function lastAllowance(summaries: ReportSummary[]): {
  amount: string
  currency: string
  firstOff: Meal[]
  lastOff: Meal[]
  amounts: MealAmountDrafts
} {
  const latest = [...summaries]
    .filter((s) => (s.report.dailyMealAllowance ?? 0) > 0)
    .sort((a, b) => b.report.createdAt - a.report.createdAt)[0]
  return {
    // The first amount is in US dollars, and means nothing in another currency.
    amount: latest ? String(latest.report.dailyMealAllowance) : summaries.length === 0 && homeOf(getProfile()) === 'USD' ? FIRST_ALLOWANCE : '',
    currency: latest ? latest.report.mealAllowanceCurrency || 'USD' : homeOf(getProfile()),
    firstOff: latest?.report.firstDayMealsOff ?? [],
    lastOff: latest?.report.lastDayMealsOff ?? [],
    amounts: draftsOf(latest?.report.mealAmounts),
  }
}

/** What bringing hidden expenses back did, naming the ones whose photo is gone. */
export function recoveredNote(moved: Expense[], photoLost: Expense[], reportName: string): { text: string; ok: boolean } {
  const n = moved.length
  const back = tn(
    n,
    'Brought back {n} expense, in a new report called "{report}".',
    'Brought back {n} expenses, in a new report called "{report}".',
    { report: reportName },
  )
  if (photoLost.length === 0) return { text: back, ok: true }
  const names = photoLost.slice(0, 3).map((e) => e.title || e.merchant || t('Untitled expense'))
  const more = photoLost.length - names.length
  const params = {
    titles: more > 0 ? t('{list} and {n} more', { list: names.join(', '), n: more }) : names.join(', '),
  }
  const lost =
    n === 1
      ? t(
          'It has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.',
          params,
        )
      : tn(
          photoLost.length,
          '{n} of them has lost a receipt photo that is no longer on this device: {titles}. Photograph that receipt again if you can.',
          '{n} of them have lost a receipt photo that is no longer on this device: {titles}. Photograph those receipts again if you can.',
          params,
        )
  return { text: `${back} ${lost}`, ok: false }
}

export default function ReportList({ dataVersion, initialSearch = '', onOpenReport, onEditExpense, onScan, onAddMany, onPasteEmail, onContinueDraft, onIncluded, onHelp, onNews }: Props) {
  const heading = useScreen('')
  const [summaries, setSummaries] = useState<ReportSummary[] | null>(null)
  const [allExpenses, setAllExpenses] = useState<Expense[]>([])
  const [reportNames, setReportNames] = useState<Map<string, string>>(new Map())
  // A new receipt that wasn't saved before the app closed (see draftStore.ts).
  const [unsaved, setUnsaved] = useState<KeptDraft | null>(null)
  const findUnsaved = async () => setUnsaved((await listDrafts())[0] ?? null)
  useEffect(() => void findUnsaved(), [])
  const continueUnsaved = async (draft: KeptDraft) => {
    // Its report may have been deleted since; then it is filed by its date.
    const report = draft.reportId ? await getReport(draft.reportId) : undefined
    onContinueDraft?.(draft.id, report?.id)
  }
  const discardUnsaved = async (draft: KeptDraft) => {
    if (!window.confirm(t('Discard this receipt? Its details and photo will be lost.'))) return
    await dropDraft(draft.id)
    await findUnsaved()
  }
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  // Blank by default: a report made after the trip would otherwise start as
  // today, and Day 1 would be wrong. Left blank, the report goes by the dates
  // on its receipts (see tripRange).
  const [newStartDate, setNewStartDate] = useState('')
  const [newEndDate, setNewEndDate] = useState('')
  const [newMealAllowance, setNewMealAllowance] = useState('')
  const [newFirstOff, setNewFirstOff] = useState<Meal[]>([])
  const [newLastOff, setNewLastOff] = useState<Meal[]>([])
  const [newMealAmounts, setNewMealAmounts] = useState<MealAmountDrafts>({})
  const [newAllowanceCurrency, setNewAllowanceCurrency] = useState(() => homeOf(getProfile()))
  // A trip date with a year outside what the app takes (see isEntryDate).
  const [newDateError, setNewDateError] = useState<string | null>(null)
  const newDateErrorId = useId()
  const newStartDateBad = !!newDateError && !!newStartDate && !isEntryDate(newStartDate)
  const newEndDateBad = !!newDateError && !!newEndDate && !isEntryDate(newEndDate)
  const [backupBusy, setBackupBusy] = useState(false)
  const [backupNote, setBackupNote] = useState<{ text: string; ok: boolean } | null>(null)
  const [backupTick, setBackupTick] = useState(0)
  // A backup that only reached this phone's downloads, kept to be shared from a second tap.
  const [toShare, setToShare] = useState<File | null>(null)
  // The weekly ask for a backup. Once up it stays for this visit, so that the
  // result of the backup shows where the button was.
  const [nudging, setNudging] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(initialSearch !== '')
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  // Only when the search was opened here: coming back to one, the keyboard
  // would cover the results.
  const [focusSearch, setFocusSearch] = useState(false)
  const [profile, setProfile] = useState<Profile>(() => getProfile())
  const [newProject, setNewProject] = useState('')
  const [theme, setThemeShown] = useState(chosenTheme)
  const [decorations, setDecorationsShown] = useState(decorationsOn)
  const [newReportProject, setNewReportProject] = useState('')
  // Expenses stored without a report, and what came of bringing them back.
  const [hiddenCount, setHiddenCount] = useState(0)
  const [recovering, setRecovering] = useState(false)
  const [recoverNote, setRecoverNote] = useState<{ text: string; ok: boolean } | null>(null)
  const restoreInput = useRef<HTMLInputElement>(null)
  // A checked backup file waiting on the person's answer in the restore sheet.
  const [restorePlan, setRestorePlan] = useState<BackupPlan | null>(null)
  // Fields in the drawer save when they lose focus. Closing it with Escape,
  // the backdrop or the close button used to remove the field without it
  // ever losing focus, so the edit was dropped. Blur it first.
  const closeMenu = () => {
    const active = document.activeElement
    if (active instanceof HTMLElement && menuRef.current?.contains(active)) active.blur()
    setMenuOpen(false)
  }
  const menuRef = useModal<HTMLDivElement>(menuOpen, () => closeMenu())
  // Kept on screen for the slide-out after menuOpen goes false; see usePresence.
  const menuShown = usePresence(menuOpen, DRAWER_EXIT_MS)

  // Typed into the menu and not saved yet.
  const typedProfile = useRef<Partial<Profile>>({})
  const setProfileField = (patch: Partial<Profile>) => {
    typedProfile.current = { ...typedProfile.current, ...patch }
    setProfile((p) => ({ ...p, ...patch }))
  }
  // Changes what is stored by now, not what this screen read when it opened:
  // leaving a field took off a logo or a project added in another tab.
  const updateProfile = (change: (stored: Profile) => Profile) => {
    const next = change({ ...getProfile(), ...typedProfile.current })
    // When there is no room this throws, and GlobalErrorToast says so.
    saveProfile(next)
    typedProfile.current = {}
    setProfile(next)
  }
  const persistProfile = () => {
    if (Object.keys(typedProfile.current).length > 0) updateProfile((p) => p)
  }

  const refresh = async () => {
    const reports = await listReports()
    const result: ReportSummary[] = []
    const flatExpenses: Expense[] = []
    const names = new Map<string, string>()
    for (const report of reports) {
      const expenses = await listExpenses(report.id)
      flatExpenses.push(...expenses)
      names.set(report.id, report.name)
      result.push({
        report,
        count: expenses.length,
        totalDisplay: formatTotal(expenses, undefined, homeOf(report)),
        changed: changedSinceExport(report, expenses),
        ...tripRange(report, expenses),
      })
    }
    result.sort(byTrip)
    const hidden = await listHiddenExpenses()
    setHiddenCount(hidden.length)
    setSummaries(result)
    setAllExpenses(flatExpenses)
    setReportNames(names)
  }

  useEffect(() => {
    void refresh()
  }, [dataVersion])

  const query = searchQuery.trim()
  const searchResults = query ? allExpenses.filter((e) => expenseMatches(e, query)) : []

  const toggleSearch = () => {
    if (searchOpen) setSearchQuery('')
    setFocusSearch(!searchOpen)
    setSearchOpen((v) => !v)
  }

  const startReport = () => {
    setNewReportProject(profile.projectNumber)
    const last = lastAllowance(summaries ?? [])
    setNewMealAllowance(last.amount)
    setNewFirstOff(last.firstOff)
    setNewLastOff(last.lastOff)
    setNewMealAmounts(last.amounts)
    setNewAllowanceCurrency(last.currency)
    setCreating(true)
  }

  const cancelReport = () => {
    setNewDateError(null)
    setCreating(false)
  }
  const newReportRef = useModal<HTMLDivElement>(creating, cancelReport)
  const newReportTitle = useId()

  // Held while a new report saves: a double tap on Create made two.
  const creatingRef = useRef(false)
  const createReport = async () => {
    const name = newName.trim()
    if (!name || creatingRef.current) return
    if ([newStartDate, newEndDate].some((d) => d && !isEntryDate(d))) {
      setNewDateError(t(ENTRY_YEAR_MESSAGE))
      return
    }
    const startDate = newStartDate
    const endDate = startDate && newEndDate && newEndDate < startDate ? startDate : newEndDate
    const dailyMealAllowance = Math.max(0, parseFloat(newMealAllowance)) || 0
    const allowanceCurrency = newAllowanceCurrency.trim().toUpperCase() || homeOf(profile)
    if (dailyMealAllowance && !isCurrencyCode(allowanceCurrency)) {
      setNewDateError(t(CURRENCY_CODE_MESSAGE))
      return
    }
    const mealAmounts = amountsOf(newMealAmounts)
    const report: Report = {
      id: newId(),
      name,
      createdAt: Date.now(),
      startDate,
      endDate,
      dailyMealAllowance,
      ...(dailyMealAllowance ? { mealAllowanceCurrency: allowanceCurrency } : {}),
      ...(dailyMealAllowance && newFirstOff.length ? { firstDayMealsOff: newFirstOff } : {}),
      ...(dailyMealAllowance && newLastOff.length ? { lastDayMealsOff: newLastOff } : {}),
      ...(dailyMealAllowance && Object.keys(mealAmounts).length ? { mealAmounts } : {}),
      ...(newReportProject ? { projectNumber: newReportProject } : {}),
      ...newReportHome(),
    }
    creatingRef.current = true
    try {
      await saveReport(report)
    } finally {
      creatingRef.current = false
    }
    setNewName('')
    setNewStartDate('')
    setNewEndDate('')
    setNewMealAllowance('')
    setNewFirstOff([])
    setNewLastOff([])
    setNewMealAmounts({})
    setNewAllowanceCurrency(homeOf(profile))
    setNewReportProject('')
    setNewDateError(null)
    setCreating(false)
    onOpenReport(report.id)
  }

  // Checked again on coming back to the app: an installed app can stay open in
  // the background for weeks. A Safari tab has its own reminder (StorageWarning).
  // Before paint, so the card isn't seen to jump up from the end of the list.
  useLayoutEffect(() => {
    const check = () => {
      if (document.visibilityState === 'visible' && !inWebKitTab() && backupNudgeDue(allExpenses)) setNudging(true)
    }
    check()
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [allExpenses])

  // A backup can also be made from the reminder above the app (StorageWarning).
  useEffect(() => {
    const onBackedUp = () => setBackupTick((t) => t + 1)
    window.addEventListener(BACKED_UP_EVENT, onBackedUp)
    return () => window.removeEventListener(BACKED_UP_EVENT, onBackedUp)
  }, [])

  const doBackup = async () => {
    setBackupBusy(true)
    setBackupNote(null)
    setToShare(null)
    try {
      const done = await exportBackup()
      // Not "Backup saved": the download path can only confirm the browser
      // accepted the file, not that it was kept (see the caveat on
      // shareOrDownloadFile in share.ts). Saying "saved" would tell the user
      // they have a copy that may not exist.
      if (done) {
        setBackupNote(backupResult(done))
        if (done.downloaded && canShareFromPhone(done.downloaded)) setToShare(done.downloaded)
      }
    } catch (err) {
      // A library too large for the file format says so in its own words;
      // "try again" would be advice that cannot work.
      setBackupNote({ text: err instanceof BackupTooLargeError ? err.message : t('Backup failed — try again'), ok: false })
    } finally {
      setBackupBusy(false)
      setBackupTick((t) => t + 1)
    }
  }

  const shareAgain = async (file: File) => {
    if (!(await shareBackupAgain(file))) return
    setToShare(null)
    // A photo missing from the file is still missing: that message stays.
    setBackupNote((note) => (note?.ok ? backupResult({ unreadable: [] }) : note))
  }

  const doRecover = async () => {
    setRecovering(true)
    setRecoverNote(null)
    try {
      const report = makeRecoveredReport()
      const { moved, photoLost } = await recoverHiddenExpenses(report)
      await refresh()
      if (moved.length > 0) setRecoverNote(recoveredNote(moved, photoLost, report.name))
    } catch {
      setRecoverNote({ text: t("Couldn't bring them back. Nothing was changed. Try again."), ok: false })
    } finally {
      setRecovering(false)
    }
  }

  // A restore writes with `put`, so a record in the backup replaces the record
  // on this device that shares its id — including one edited since the backup
  // was taken — and nothing can undo that. So the file is validated first,
  // which touches nothing, and the restore sheet shows what the restore would
  // do before any of it happens.
  const doRestore = async (file: File | undefined) => {
    if (!file) return
    setBackupBusy(true)
    setBackupNote(null)
    try {
      setRestorePlan(
        await validateBackup(file).catch(async (err: unknown) => {
          // A damaged backup can still hold most of its receipts. Offer what
          // can be read; with nothing to offer, say what was wrong.
          const partial = await salvageBackup(file).catch(() => null)
          if (!partial) throw err
          return partial
        }),
      )
    } catch (err) {
      // validateBackup names what it rejected — which record, or which limit.
      // Showing that beats collapsing every failure into one guess about the
      // file, which left a user with a genuine backup no way to tell whether
      // they picked the wrong file or hit a size limit.
      setBackupNote({
        text:
          err instanceof Error && err.message
            ? t("Couldn't restore: {reason}", { reason: err.message })
            : t("Couldn't read that file — is it a Fareleaf backup?"),
        ok: false,
      })
    } finally {
      setBackupBusy(false)
      if (restoreInput.current) restoreInput.current.value = ''
    }
  }

  const cancelRestore = () => {
    setRestorePlan(null)
    setBackupNote({ text: t('Restore cancelled — nothing was changed'), ok: true })
  }

  const confirmRestore = async () => {
    const plan = restorePlan
    if (!plan) return
    setRestorePlan(null)
    setBackupBusy(true)
    try {
      const committed = await commitBackup(plan)
      // A backup can carry a profile, and commitBackup writes it straight to
      // localStorage — so `profile` in this component is now the pre-restore
      // copy. Left alone, the next blur on any profile field would save that
      // stale copy back over the one the restore just wrote, losing it with no
      // sign anything happened. Re-read from storage rather than trusting
      // plan.profile, so this matches what actually landed in every case: the
      // file carried none, it was written, or the write failed.
      typedProfile.current = {}
      setProfile(getProfile())
      const { reports, expenses } = plan.counts
      const restored = t('Restored {reports}, {expenses}', {
        reports: tn(reports, '{n} report', '{n} reports'),
        expenses: tn(expenses, '{n} expense', '{n} expenses'),
      })
      const lost = plan.damage
        ? `${t('{restored} from a damaged file.', { restored })} ${notRecovered(plan)}`
        : ''
      setBackupNote(
        committed.profile === 'failed'
          ? {
              text: lost
                ? `${lost} ${t("The profile in the backup couldn't be saved either, so this device's own is unchanged.")}`
                : t("{restored} — but the profile in the backup couldn't be saved, so this device's own is unchanged", {
                    restored,
                  }),
              ok: false,
            }
          : { text: lost || restored, ok: !plan.damage },
      )
      await refresh()
    } catch (err) {
      setBackupNote({
        text:
          (err as DOMException)?.name === 'QuotaExceededError'
            ? t("Couldn't restore: this device's storage is full. Nothing was changed. Free up space, then restore again.")
            : isPrivateWindowError(err)
              ? t("Couldn't restore: this looks like a private window, and Safari doesn't keep photos in one. Nothing was changed. Open Fareleaf in a normal window and restore there.")
              : err instanceof Error && err.message
              ? t("Couldn't restore: {reason}", { reason: err.message })
              : t("Couldn't restore — try again"),
        ok: false,
      })
    } finally {
      setBackupBusy(false)
    }
  }

  void backupTick // re-read localStorage after each backup
  const lastBackup = lastBackupAt()
  const lastBackupDay =
    lastBackup && new Date(lastBackup).toLocaleDateString(localeOf(), { month: 'short', day: 'numeric' })
  const added = addedSinceBackup(allExpenses)
  // Still at the top once the backup is made, but no longer asking for one.
  const asking = nudging && backupIsStale()
  // One card, in one of two places: at the end of the list, where it only
  // offers a backup or a restore, and once a week at the top, where it asks.
  const backupCard = (
    <section className={`backup-card${nudging ? ' nudge' : ''}`}>
      <div className="backup-info">
        <h3>{asking ? t('Time for a weekly backup?') : t('Backup')}</h3>
        <p className="muted">
          {asking
            ? `${
                lastBackupDay
                  ? tn(
                      added,
                      '{n} expense added since your last backup on {date}.',
                      '{n} expenses added since your last backup on {date}.',
                      { date: lastBackupDay },
                    )
                  : t('No backup yet.')
              } ${t('Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.')}`
            : lastBackupDay
              ? t('Last backup {date}', { date: lastBackupDay })
              : allExpenses.length > 0
                ? t('Save the backup file to iCloud Drive or Google Drive, and you still have your receipts if you lose or change this device.')
                : t('Backs up all reports and receipt photos to a file. New device? Tap Restore and choose that file.')}
        </p>
        {/* The result of a backup or a restore, on a line of its own rather
            than in place of the line above. A live region, because it is
            otherwise only reported by the text quietly changing here, and
            already on screen before it has a message, because one that appears
            together with its message is usually not announced at all. */}
        <p className={`backup-result${backupNote ? (backupNote.ok ? ' ok' : ' error') : ''}`} role="status">
          {backupNote?.text}
        </p>
      </div>
      <div className="backup-actions">
        {toShare && (
          <button className="btn primary small" onClick={() => void shareAgain(toShare)} disabled={backupBusy}>
            {t('Save a copy elsewhere')}
          </button>
        )}
        <button className={`btn ${toShare ? 'ghost' : 'primary'} small`} onClick={() => void doBackup()} disabled={backupBusy}>
          {backupBusy ? t('Working…') : t('Back up now')}
        </button>
        {asking ? (
          <button
            className="btn ghost small"
            onClick={() => {
              dismissBackupWarning()
              setBackupNote(null)
              setNudging(false)
            }}
          >
            {t('Not now')}
          </button>
        ) : (
          <button className="btn ghost small" onClick={() => restoreInput.current?.click()} disabled={backupBusy}>
            {t('Restore')}
          </button>
        )}
      </div>
      <input
        ref={restoreInput}
        type="file"
        accept="application/json,text/plain,.json,.txt"
        hidden
        onChange={(e) => void doRestore(e.target.files?.[0])}
      />
    </section>
  )

  return (
    <>
      <header className="topbar">
        <div className="topbar-title">
          <h1 className="logo-heading" title="Fareleaf" ref={heading} tabIndex={-1}>
            <LogoTitle />
          </h1>
        </div>
        <HeaderPlanes />
        <button
          className="icon-btn"
          aria-label={searchOpen ? t('Close search') : t('Search expenses')}
          onClick={toggleSearch}
        >
          <Icon name={searchOpen ? 'close' : 'search'} size={22} />
        </button>
        <button className="icon-btn menu-btn" aria-label={t('Menu')} onClick={() => setMenuOpen(true)}>
          <Icon name="menu" size={22} />
        </button>
      </header>

      {searchOpen && (
        <div className="search-bar">
          <Icon name="search" size={16} />
          <input
            autoFocus={focusSearch}
            type="text"
            inputMode="search"
            aria-label={t('Search all expenses')}
            placeholder={t('Search all expenses by title, merchant, or amount…')}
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

      {menuShown && (
        <div className={`drawer-backdrop${menuOpen ? '' : ' is-closing'}`} onClick={closeMenu}>
          <div
            ref={menuRef}
            className="drawer"
            inert={!menuOpen || undefined}
            role="dialog"
            aria-modal="true"
            aria-labelledby="home-menu-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <h2 id="home-menu-title">{t('Menu')}</h2>
              <button className="icon-btn" aria-label={t('Close menu')} onClick={closeMenu}>
                <Icon name="close" />
              </button>
            </div>

            <div className="drawer-section">
              <DrawerGroup title={t('Printed on reports')}>
                <DrawerSection title={t('Profile')} value={profile.name || t('Add')}>
                  <p className="muted">
                    {t("Optional — fill in what applies and it'll appear on the summary page of your PDF exports.")}
                  </p>
                  <div className="field-grid">
                    <label className="field span-2">
                      <span>{t('Name')}</span>
                      {/* maxLength on every free-text field here, and on the
                          report name below: MAX_STRING_LENGTH is the app's limit
                          on typed text, kept below what a restore accepts, so
                          whatever is typed here can be restored. */}
                      <input
                        maxLength={MAX_STRING_LENGTH}
                        placeholder="Jane Doe"
                        value={profile.name}
                        onChange={(e) => setProfileField({ name: e.target.value })}
                        onBlur={persistProfile}
                      />
                    </label>
                    <label className="field">
                      <span>{t('Employee ID')}</span>
                      <input
                        maxLength={MAX_STRING_LENGTH}
                        placeholder="E12345"
                        value={profile.employeeId}
                        onChange={(e) => setProfileField({ employeeId: e.target.value })}
                        onBlur={persistProfile}
                      />
                    </label>
                    <label className="field">
                      <span>{t('Cost center')}</span>
                      <input
                        maxLength={MAX_STRING_LENGTH}
                        placeholder="CC-100"
                        value={profile.costCenter}
                        onChange={(e) => setProfileField({ costCenter: e.target.value })}
                        onBlur={persistProfile}
                      />
                    </label>
                  </div>
                </DrawerSection>

                <DrawerSection title={t('Project numbers')} value={profile.projectNumber || (profile.projects.length ? undefined : t('Add'))}>
                  <p className="muted">
                    {t("Save the projects you charge to, then pick one per report — each report's PDF prints its own project number.")}
                  </p>
                  {profile.projects.length > 0 && (
                    <ul className="project-list">
                      {profile.projects.map((code) => (
                        <li key={code} className={code === profile.projectNumber ? 'is-default' : ''}>
                          <span className="project-code">{code}</span>
                          {code === profile.projectNumber ? (
                            <span className="project-default-tag">{t('Default')}</span>
                          ) : (
                            <button
                              className="btn ghost small"
                              onClick={() => updateProfile((p) => ({ ...p, projectNumber: code }))}
                            >
                              {t('Make default')}
                            </button>
                          )}
                          <button
                            className="icon-btn danger"
                            aria-label={t('Remove project {project}', { project: code })}
                            onClick={() => updateProfile((p) => removeProject(p, code))}
                          >
                            <Icon name="trash" size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <form
                    className="project-add"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (!newProject.trim()) return
                      updateProfile((p) => addProject(p, newProject))
                      setNewProject('')
                    }}
                  >
                    <input
                      aria-label={t('Project number to add')}
                      maxLength={MAX_STRING_LENGTH}
                      placeholder="PRJ-42"
                      value={newProject}
                      onChange={(e) => setNewProject(e.target.value)}
                    />
                    <button type="submit" className="btn primary small" disabled={!newProject.trim()}>
                      {t('Add')}
                    </button>
                  </form>
                  {profile.projects.length > 0 && (
                    <p className="muted">
                      {t("New reports start on the default and can be switched from the report's own menu.")}
                    </p>
                  )}
                </DrawerSection>

                <DrawerSection title={t('PDF theme')} value={pdfThemeName(pdfThemeOf(profile))}>
                  <PdfThemeSelect value={pdfThemeOf(profile)} logo={profile.logo} onChange={(theme) => updateProfile((p) => withPdfTheme(p, theme))} />
                  <p className="muted">
                    {t('Sets the look of the PDFs you export. Plain has no Fareleaf logo.')}
                  </p>
                </DrawerSection>

                <DrawerSection title={t('PDF logo')} value={profile.logo ? t('Your logo') : pdfThemeOf(profile) === 'plain' ? t('None') : 'Fareleaf'}>
                  <PdfLogoPicker
                    value={profile.logo}
                    onChange={(logo) => updateProfile(({ logo: _old, ...rest }) => (logo ? { ...rest, logo } : rest))}
                  />
                </DrawerSection>
              </DrawerGroup>

              <DrawerGroup title={t('App')}>
                <DrawerSection title={t('Home currency')} value={homeOf(profile)}>
                  <p className="muted">
                    {t('New reports give their totals in this currency. To change a report you already have, use its own menu.')}
                  </p>
                  <CurrencySelect
                    value={homeOf(profile)}
                    onChange={(next) => {
                      updateProfile(({ homeCurrency: _old, ...rest }) => (next === 'USD' ? rest : { ...rest, homeCurrency: next }))
                      setNewAllowanceCurrency(next)
                    }}
                  />
                </DrawerSection>

                <DrawerSection title={t('Exchange rates')} value={profile.typedRatesOnly ? t('Entered by you') : t('Automatic')}>
                  <label className="toggle-row">
                    <input
                      type="checkbox"
                      checked={!profile.typedRatesOnly}
                      onChange={(e) => {
                        const on = e.target.checked
                        updateProfile(({ typedRatesOnly: _old, ...rest }) => (on ? rest : { ...rest, typedRatesOnly: true }))
                      }}
                    />
                    {t('Look up exchange rates')}
                  </label>
                  <p className="muted">
                    {t('Gets the rate for each expense\'s date from Frankfurter (frankfurter.dev), based on central bank rates. Only the currencies and dates are sent, never a receipt, a merchant or an amount.')}
                  </p>
                </DrawerSection>

                <DrawerSection title={t('Language')} value={LANGUAGES[currentLanguage()]}>
                  <label className="field">
                    <LanguageSelect />
                  </label>
                  <p className="muted">
                    {t("Changes the app's screens. Exported PDFs and CSVs have their own language, picked when you export a report. Receipts are read as before.")}
                  </p>
                </DrawerSection>

                <DrawerSection title={t('Appearance')} value={theme === 'light' ? t('Light') : theme === 'dark' ? t('Dark') : t('Automatic')}>
                  <ThemeSelect onChange={() => setThemeShown(chosenTheme())} />
                  <p className="muted">
                    {t('Automatic goes by your device\'s own setting. Exported PDFs always have white pages.')}
                  </p>
                  <label className="toggle-row">
                    <input
                      type="checkbox"
                      checked={decorations}
                      onChange={(e) => {
                        const on = e.target.checked
                        setDecorations(on)
                        applySeason(document, new Date(), on)
                        setDecorationsShown(on)
                      }}
                    />
                    {t('Holiday decorations')}
                  </label>
                  <p className="muted">
                    {t("Lights, snow and a greeting on the app's screens from November 15 to January 6. Exported PDFs never show them.")}
                  </p>
                </DrawerSection>
              </DrawerGroup>

              <DrawerGroup title={t('Help')}>
                {onHelp && (
                  <button type="button" className="drawer-go" onClick={onHelp}>
                    {t('Help and FAQ')}
                    <Icon name="chevron-right" size={18} />
                  </button>
                )}
                {onNews && (
                  <button type="button" className="drawer-go" onClick={onNews}>
                    {t("What's new")}
                    <Icon name="chevron-right" size={18} />
                  </button>
                )}
                {onIncluded && (
                  <button type="button" className="drawer-go" onClick={onIncluded}>
                    {t('Everything is included')}
                    <Icon name="chevron-right" size={18} />
                  </button>
                )}
                <DrawerSection title={t('Feedback')}>
                  <p>
                    {t('Something not working, or missing?')}{' '}
                    <a className="drawer-link" href={feedbackHref()}>
                      {t('Send feedback')}
                    </a>
                  </p>
                  <p className="muted">
                    {t("Opens an email in your mail app, with the app's version in the subject. Leave out receipts you don't want to share.")}
                  </p>
                </DrawerSection>

                <DrawerSection title={t('About')} value={__APP_VERSION__}>
                  <p>
                    {t('Fareleaf scans your receipts with on-device OCR, organizes them into expense reports, and exports polished PDFs.')}
                  </p>
                  <p>
                    {t('Everything stays on your device — receipts and reports are stored locally and are never uploaded anywhere. Use the Backup card on the home screen to keep an off-device copy.')}
                  </p>
                  <p className="muted">
                    {t("There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.")}
                  </p>
                  <p>
                    <a
                      className="drawer-link"
                      href="./docs/privacy.html"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('Privacy Policy')}
                    </a>
                    <span aria-hidden="true"> · </span>
                    <a
                      className="drawer-link"
                      href="./docs/terms.html"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('Terms of Use')}
                    </a>
                  </p>
                  {/* Its own link, not folded into the line above: RCW
                      19.373.020(1)(b) and the Washington AG's guidance call for
                      a separate and distinct link to the consumer health data
                      policy, and for an app the "homepage" for that purpose
                      includes the About screen. */}
                  <p>
                    <a
                      className="drawer-link"
                      href="./docs/consumer-health-data.html"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('Consumer Health Data Privacy Policy')}
                    </a>
                  </p>
                  <p>
                    {t('Free, with no ads. The code is public, so anyone can check what the app does.')}{' '}
                    <a
                      className="drawer-link"
                      href="https://github.com/Jwtc2000/fareleaf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('View the source code')}
                    </a>
                  </p>
                  <p className="muted">{t('Fareleaf was called Receipts Express before version 1.27.0.')}</p>
                  <p className="muted">
                    {t('Version {version}', { version: __APP_VERSION__ })}{' '}
                    <span style={{ fontSize: '0.8em', opacity: 0.7 }}>({__COMMIT_HASH__})</span>
                  </p>
                </DrawerSection>
              </DrawerGroup>
            </div>

            <footer className="drawer-footer">
              <p>{t('Exported PDFs are your responsibility once saved or shared outside this app.')}</p>
            </footer>
          </div>
        </div>
      )}

      <main className="content">
        {!query && <SeasonGreeting />}
        {!query && unsaved && (
          <section className="backup-card unsaved-card">
            <div className="backup-info">
              <h3>{t('Unsaved receipt')}</h3>
              <p className="muted">
                {t('{receipt} was still open when the app closed.', {
                  receipt:
                    [
                      unsaved.fields.merchant || unsaved.fields.title,
                      unsaved.fields.amount && `${unsaved.fields.amount} ${unsaved.fields.currency}`,
                    ]
                      .filter(Boolean)
                      .join(' · ') || t('A receipt'),
                })}
              </p>
            </div>
            <div className="backup-actions">
              <button className="btn primary small" onClick={() => void continueUnsaved(unsaved)}>
                {t('Continue')}
              </button>
              <button className="btn ghost small" onClick={() => void discardUnsaved(unsaved)}>
                {t('Discard')}
              </button>
            </div>
          </section>
        )}
        {!query && summaries !== null && (
          <MealsTodayCard
            reports={summaries.map((s) => s.report)}
            expenses={allExpenses}
            onOpenReport={onOpenReport}
            onRates={() => void refresh()}
          />
        )}
        {!query && nudging && backupCard}
        {summaries === null ? (
          <p className="muted center">{t('Loading…')}</p>
        ) : query ? (
          searchResults.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Icon name="search" size={52} />
              </div>
              <h2>{t('No matches')}</h2>
              <p className="muted">{t('Try a different title, merchant, or amount.')}</p>
            </div>
          ) : (
            <ul className="report-list">
              {searchResults.map((expense) => (
                <li key={expense.id} className="report-card">
                  <button
                    type="button"
                    className="report-card-main"
                    onClick={() => onEditExpense(expense.reportId, expense.id, searchQuery)}
                  >
                    <span className="report-card-text">
                      <h3>{expense.title || expense.merchant || t('Untitled expense')}</h3>
                      <p className="muted">
                        {[
                          reportNames.get(expense.reportId) ?? t('Unknown report'),
                          expense.date ? formatShortDate(expense.date) : t('No date'),
                          formatTime(expense.time),
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </span>
                    <span className="report-total">{formatMoney(expense.amount, expense.currency)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )
        ) : summaries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Icon name="receipt" size={52} />
            </div>
            <h2>{t('No reports yet')}</h2>
            <p className="muted">
              {t('Scan a receipt and it starts a report for you. Already have photos of them? Tap Add many and choose them all at once.')}
            </p>
            {shouldInstallFirst() && (
              <section className="install-first" aria-labelledby="install-first-title">
                <h3 id="install-first-title">{t('Install Fareleaf first')}</h3>
                <p>
                  {t("Add Fareleaf to your Home Screen before your first receipt. Receipts you scan in Safari don't move over by themselves.")}
                </p>
                <ol>
                  <li>{t("Open Safari's menu beside the address, then tap Share.")}</li>
                  <li>{t('Tap Add to Home Screen. It may be under View More.')}</li>
                  <li>{t('Open Fareleaf from its new icon.')}</li>
                </ol>
              </section>
            )}
          </div>
        ) : (
          <>
            {(() => {
              const open = summaries.filter((s) => !s.report.filedAt)
              const filed = summaries.filter((s) => s.report.filedAt)
              const card = (summary: ReportSummary) => {
                const { report, count, totalDisplay, start, end } = summary
                const status = reportStatus(summary)
                const range = formatTripRange(start, end)
                return (
                  // The whole card is the button. Deleting moved into the
                  // report's own menu, with Undo: a bin on every card, beside
                  // the total, was one tap from losing a trip.
                  <li key={report.id} className="report-card">
                    <button type="button" className={`report-card-main${totalDisplay.length > 15 ? ' long-total' : ''}`} onClick={() => onOpenReport(report.id)}>
                      <span className="report-card-text">
                        <h3>{report.name}</h3>
                        <p className="muted">
                          <Details
                            parts={[range, tn(count, '{n} expense', '{n} expenses'), report.projectNumber ?? ''].filter(Boolean)}
                          />
                        </p>
                        {status && <span className={`status-chip ${status.tone}`}>{status.text}</span>}
                      </span>
                      <span className="report-total">{totalDisplay}</span>
                    </button>
                  </li>
                )
              }
              return (
                <>
                  {/* Also when every report is filed: New report used to go with the last open one. */}
                  <div className="list-heading">
                    <h2>{t('Reports')}</h2>
                    <div className="list-actions">
                      <button type="button" className="btn ghost small with-icon" onClick={() => onPasteEmail?.()}>
                        <Icon name="mail" size={16} /> {t('Paste an email')}
                      </button>
                      <button
                        type="button"
                        className="btn ghost small with-icon"
                        onClick={startReport}
                      >
                        <Icon name="plus" size={16} /> {t('New report')}
                      </button>
                    </div>
                  </div>
                  {open.length > 0 && <ul className="report-list">{open.map(card)}</ul>}
                  {filed.length > 0 && (
                    <details className="filed-reports">
                      <summary>
                        <span>
                          {t('Filed')} <span className="muted">({filed.length})</span>
                        </span>
                        <Icon name="chevron-down" size={18} />
                      </summary>
                      <ul className="report-list">{filed.map(card)}</ul>
                    </details>
                  )}
                </>
              )
            })()}
          </>
        )}

        {!query && summaries !== null && (hiddenCount > 0 || recoverNote) && (
          <section className={`backup-card recover-card${hiddenCount > 0 ? ' stale' : ''}`}>
            <div className="backup-info">
              <h3>
                {hiddenCount > 0 && <Icon name="warning" size={16} />}
                {hiddenCount > 0
                  ? tn(hiddenCount, '{n} hidden expense found', '{n} hidden expenses found')
                  : t('Hidden expenses')}
              </h3>
              {hiddenCount > 0 && (
                <p className="muted">
                  {tn(
                    hiddenCount,
                    "It was saved into a report that had been deleted in another tab, so the app couldn't show it. Bring it back in a new report, then keep or delete it there.",
                    "They were saved into a report that had been deleted in another tab, so the app couldn't show them. Bring them back in a new report, then keep or delete them there.",
                  )}
                </p>
              )}
              <p className={`backup-result${recoverNote ? (recoverNote.ok ? ' ok' : ' error') : ''}`} role="status">
                {recoverNote?.text}
              </p>
            </div>
            <div className="backup-actions">
              {hiddenCount > 0 ? (
                <button className="btn primary small" onClick={() => void doRecover()} disabled={recovering}>
                  {recovering ? t('Working…') : tn(hiddenCount, 'Bring it back', 'Bring them back')}
                </button>
              ) : (
                <button className="btn ghost small" onClick={() => setRecoverNote(null)}>
                  {t('OK')}
                </button>
              )}
            </div>
          </section>
        )}

        {!query && summaries !== null && !nudging && backupCard}

        {!query && summaries !== null && summaries.length === 0 && (
          <p className="center start-actions">
            <button type="button" className="btn ghost small with-icon" onClick={() => onPasteEmail?.()}>
              <Icon name="mail" size={16} /> {t('Paste an email')}
            </button>
            <button
              type="button"
              className="btn ghost small with-icon"
              onClick={startReport}
            >
              <Icon name="plus" size={16} /> {t('New report')}
            </button>
            {onHelp && (
              <button type="button" className="btn ghost small" onClick={onHelp}>
                {t('Help')}
              </button>
            )}
          </p>
        )}
        {!query && (
          // The app's main job, one tap from opening it: the camera opens at
          // once and the receipt files itself into the report its date
          // falls in (filing.ts). It used to take a report first, then five
          // taps.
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
        )}
        {creating && (
          // A tap beside the sheet closes it only while there is no name to lose.
          <div
            ref={newReportRef}
            className="new-report-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby={newReportTitle}
            onClick={() => !newName.trim() && cancelReport()}
          >
            <form
              className="new-report-form"
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault()
                void createReport()
              }}
            >
              <h2 id={newReportTitle}>{t('New report')}</h2>
              <input
                aria-label={t('Report name')}
                maxLength={MAX_STRING_LENGTH}
                placeholder={t('Report name — e.g. NYC Trip July')}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <p className="muted form-hint">
                {t('Trip dates and meal allowance are optional. With no dates, the report uses the dates on its receipts.')}
              </p>
              <div className="field-grid">
                <label className="field">
                  <span>{t('Trip start')}</span>
                  <input
                    type="date"
                    aria-invalid={newStartDateBad || undefined}
                    aria-describedby={newStartDateBad ? newDateErrorId : undefined}
                    value={newStartDate}
                    onChange={(e) => {
                      setNewDateError(null)
                      setNewStartDate(e.target.value)
                      if (newEndDate && newEndDate < e.target.value) setNewEndDate(e.target.value)
                    }}
                  />
                </label>
                <label className="field">
                  <span>{t('Trip end')}</span>
                  <input
                    type="date"
                    min={newStartDate || undefined}
                    aria-invalid={newEndDateBad || undefined}
                    aria-describedby={newEndDateBad ? newDateErrorId : undefined}
                    value={newEndDate}
                    onChange={(e) => {
                      setNewDateError(null)
                      setNewEndDate(e.target.value)
                    }}
                  />
                </label>
                <label className="field">
                  <span>{t('Daily meal allowance')}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={newMealAllowance}
                    onChange={(e) => setNewMealAllowance(e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>{t('Allowance currency')}</span>
                  <input
                    maxLength={3}
                    autoCapitalize="characters"
                    autoCorrect="off"
                    placeholder={homeOf(profile)}
                    value={newAllowanceCurrency}
                    onChange={(e) => {
                      setNewDateError(null)
                      setNewAllowanceCurrency(e.target.value.toUpperCase())
                    }}
                  />
                </label>
                <TripDayMeals
                  daily={newMealAllowance}
                  currency={newAllowanceCurrency}
                  firstOff={newFirstOff}
                  lastOff={newLastOff}
                  amounts={newMealAmounts}
                  onFirstOff={setNewFirstOff}
                  onLastOff={setNewLastOff}
                  onAmount={(meal, value) => setNewMealAmounts((drafts) => ({ ...drafts, [meal]: value }))}
                />
                {profile.projects.length > 0 && (
                  <ProjectSelect
                    value={newReportProject}
                    projects={profile.projects}
                    defaultProject={profile.projectNumber}
                    onChange={setNewReportProject}
                  />
                )}
              </div>
              {newDateError && (
                <div className="scan-banner warn" role="alert" id={newDateErrorId}>
                  {newDateError}
                </div>
              )}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn ghost"
                  onClick={cancelReport}
                >
                  {t('Cancel')}
                </button>
                <button type="submit" className="btn primary" disabled={!newName.trim()}>
                  {t('Create')}
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
      {restorePlan && (
        <RestoreSheet plan={restorePlan} onRestore={() => void confirmRestore()} onCancel={cancelRestore} />
      )}
    </>
  )
}
