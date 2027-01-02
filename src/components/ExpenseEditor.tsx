import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Expense, Mileage, Report } from '../types'
import { CATEGORIES, CURRENCY_CODE_MESSAGE, ENTRY_YEAR_MESSAGE, amountText, chargesToSave, currencyOf, formatDate, formatMoney, formatTotal, homeOf, isCurrencyCode, isEntryDate, isTimeOfDay, moneyDecimals, newId, roundMoney, storedCharge, todayIso } from '../types'
import {
  getExpense,
  getReport,
  saveExpenseWithImage,
  getImage,
  inMemory,
  isPrivateWindowError,
  PRIVATE_WINDOW_MESSAGE,
  nextPosition,
  listReports,
  listAllExpenses,
  deleteExpense,
  snapshotExpense,
  restoreSnapshot,
} from '../db'
import { itemsTotal, parentBill, splitBill, type BillItem } from '../bill'
import { makeReportFor, pickReportFor, NEW_REPORT } from '../filing'
import { newReportHome } from '../profile'
import { useModal } from '../hooks/useModal'
import { useScreen } from '../hooks/useScreen'
import { isPdfFile } from '../pdfDetect'
import { RECEIPT_FILES } from '../emailReceipt'
import { captureErrorMessage, categoryUsedAt, currencyUsedIn, openReceiptFile, readDetails, type CapturedFile } from '../capture'
import { isReaderLoaded, type ExtractedReceipt } from '../ocr'
import { guessCategory } from '../categoryGuess'
import { DISTANCE_DECIMALS, RATE_DECIMALS, formatMileage, lastMileage, mileageAmount, typedQuantity, usualUnit } from '../mileage'
import { asksAboutDate } from '../receiptLocale'
import { draftPages, dropDraft, holdDraft, keepDraft, listDrafts, type KeptItem as ItemDraft } from '../draftStore'
import { setHasUnsavedWork, confirmDiscard, isDiscardConfirmed, noteEdit } from '../unsavedWork'
import { rotateImage } from '../image'
import Icon from './icons'
import { HeaderPlanes } from './decorative'
import { t } from '../i18n'

/** Where a saved expense went. */
export interface SavedTo {
  id: string
  name: string
}

interface Props {
  /**
   * The report the expense is in, or is being added to. Unset for a receipt
   * scanned from the home screen: the editor picks a report by its date.
   */
  reportId?: string
  expenseId?: string
  /** A receipt picked before this editor opened (the home screen's Scan button), or pasted or dropped onto it. */
  initialFile?: File | null
  /** Bring back a receipt that wasn't saved: this one, or without an id the last one open at this address. */
  resume?: { id?: string }
  onInitialFileTaken?: () => void
  /** Show where to paste an email; it comes back as `initialFile`. */
  onPasteEmail?: () => void
  onDone: (savedTo?: SavedTo) => void
  /** "Save and scan next" was pressed and the fields check out: open the camera now. */
  onScanNext?: () => void
  /** ...and the expense was saved: show a fresh editor for the next receipt. */
  onSavedScanNext?: (savedTo: SavedTo) => void
  /** The expense was deleted; `undo` puts it back. */
  onDeleted?: (reportId: string, message: string, undo: () => Promise<void>) => void
}

interface Draft {
  title: string
  merchant: string
  amount: string
  currency: string
  date: string
  time: string
  category: string
  notes: string
  personalAmount: string
  chargedUsd: string
  /** What the card was charged in a home currency other than US dollars, and that currency. */
  homeCharge: string
  homeChargeIn: string
  /** Blank for a receipt; for a drive, what its distance is in. */
  distanceUnit: '' | Mileage['unit']
  distance: string
  rate: string
}

/** The fields save() can reject, and so the fields it can send focus back to. */
type InvalidField = 'title' | 'amount' | 'currency' | 'date' | 'time' | 'personalAmount' | 'charge' | 'distance' | 'rate' | 'items'

/**
 * Longest text any free-text field here may hold: MAX_STRING_LENGTH in
 * backup.ts, the app's limit on typed text. A restore accepts longer, because
 * releases before 1.13.0 had no limit, so whatever is typed here can always be
 * restored. Nothing a person types into a receipt field comes near 2,000
 * characters.
 *
 * Kept as a literal rather than imported from backup.ts so this screen
 * doesn't pull the whole export/restore module in for one number — if that
 * limit moves, this has to move with it.
 */
const MAX_FIELD_LENGTH = 2000

const emptyDraft: Draft = {
  title: '',
  merchant: '',
  amount: '',
  currency: 'USD',
  // Overwritten with todayIso() at mount time below — this placeholder is
  // never shown. A frozen value here would go stale for a session that
  // spans local midnight without a full reload.
  date: '',
  time: '',
  category: 'Other',
  notes: '',
  personalAmount: '',
  chargedUsd: '',
  homeCharge: '',
  homeChargeIn: '',
  distanceUnit: '',
  distance: '',
  rate: '',
}

const MONEY_FIELDS = [
  'amount', 'currency', 'personalAmount', 'chargedUsd', 'homeCharge', 'homeChargeIn', 'distanceUnit', 'distance', 'rate',
] as const satisfies readonly (keyof Draft)[]

/**
 * What another tab has changed on an expense since this editor opened it, in
 * the fields that were left alone here. Saved as this screen had them, a typo
 * fixed in a title put the old amount back, and a bill split in the other tab
 * got its whole amount again beside the items taken off it. The figures go
 * together: each of them only means something with the others.
 */
function changedElsewhere(was: Expense, now: Expense, opened: Draft | null, draft: Draft): Partial<Expense> {
  const leftAlone = (...fields: readonly (keyof Draft)[]) => fields.every((f) => opened?.[f] === draft[f])
  const found: Partial<Expense> = {}
  for (const field of ['title', 'merchant', 'date', 'time', 'category', 'notes'] as const) {
    if (leftAlone(field) && (now[field] ?? '') !== (was[field] ?? '')) found[field] = now[field]
  }
  const money = ({ amount, currency, personalAmount, chargedUsd, homeCharge, mileage }: Expense) =>
    ({ amount, currency, personalAmount, chargedUsd, homeCharge, mileage })
  if (leftAlone(...MONEY_FIELDS) && JSON.stringify(money(now)) !== JSON.stringify(money(was))) Object.assign(found, money(now))
  return found
}

export default function ExpenseEditor({
  reportId: givenReportId,
  expenseId,
  initialFile,
  resume,
  onInitialFileTaken,
  onPasteEmail,
  onDone,
  onScanNext,
  onSavedScanNext,
  onDeleted,
}: Props) {
  const screenName = expenseId ? t('Edit expense') : t('New expense')
  const heading = useScreen(screenName)
  const [draft, setDraft] = useState<Draft>(() => ({ ...emptyDraft, currency: homeOf(newReportHome()), date: todayIso() }))
  // The draft as last rendered, for code that runs after an await and must
  // decide something before calling setDraft (see the scan title below).
  const draftRef = useRef(draft)
  useEffect(() => {
    draftRef.current = draft
  }, [draft])
  const [existing, setExisting] = useState<Expense | null>(null)
  // The fields as they were filled from it, to tell which were changed here.
  const openedRef = useRef<Draft | null>(null)
  // What is on this bill besides the stay. Each becomes an expense on saving.
  const [items, setItems] = useState<ItemDraft[]>([])
  const itemsBox = useRef<HTMLDivElement>(null)
  // Every report and expense, read once: the report picker, the currency a
  // report's receipts are in, and the category last used at a merchant all
  // come from them.
  const [reports, setReports] = useState<Report[]>([])
  const [allExpenses, setAllExpenses] = useState<Expense[]>([])
  // The same, for a scan that started before they had loaded and finishes after.
  const [reportsRead, setReportsRead] = useState(false)
  const reportsRef = useRef<Report[]>([])
  const allExpensesRef = useRef<Expense[]>([])
  // The report the expense will be saved in: an id, or NEW_REPORT.
  const [reportChoice, setReportChoice] = useState<string>(givenReportId ?? '')
  // Once the person picks a report, the receipt's date no longer moves it.
  const reportTouchedRef = useRef(false)
  const [zoomed, setZoomed] = useState(false)
  const zoomRef = useModal<HTMLDivElement>(zoomed, () => setZoomed(false))
  const [imageBlob, setImageBlob] = useState<Blob | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  // Pages 2+ of a multi-page receipt (e.g. an uploaded PDF) — empty for a
  // single photo or single-page PDF.
  const [extraImageBlobs, setExtraImageBlobs] = useState<Blob[]>([])
  const [extraImageUrls, setExtraImageUrls] = useState<string[]>([])
  const [imageChanged, setImageChanged] = useState(false)
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'done' | 'no-amount' | 'failed' | 'no-reader'>('idle')
  // The text reader is still being fetched, as it is before the first scan on a device.
  const [gettingReader, setGettingReader] = useState(false)
  // The receipt attached now, for reading it again once the reader can be loaded.
  const capturedRef = useRef<CapturedFile | null>(null)
  const [scanPct, setScanPct] = useState(0)
  // Whether the last details came from the PDF's own text rather than OCR.
  const [readFromText, setReadFromText] = useState<'pdf' | 'email' | null>(null)
  // True while a picked file is being rendered/compressed, before OCR even
  // starts — the only feedback during that stretch otherwise was none at
  // all, which is also the window a second, faster pick could race into.
  const [picking, setPicking] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [captureError, setCaptureError] = useState<string | null>(null)
  // What save() rejected, if anything. Save stays enabled and reports the
  // reason here — a disabled button explains nothing, and a screen-reader user
  // got no way at all to find out why it wouldn't press.
  const [invalid, setInvalid] = useState<{ field: InvalidField; message: string } | null>(null)
  // True once the user has typed a field or attached/removed a photo — i.e. there
  // is unsaved work that Back / tab-close / a service-worker reload would discard.
  const [dirty, setDirty] = useState(false)
  const cameraInput = useRef<HTMLInputElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const titleInput = useRef<HTMLInputElement>(null)
  const amountInput = useRef<HTMLInputElement>(null)
  const currencyInput = useRef<HTMLInputElement>(null)
  const dateInput = useRef<HTMLInputElement>(null)
  const timeInput = useRef<HTMLInputElement>(null)
  const moreDetails = useRef<HTMLDetailsElement>(null)
  const personalAmountInput = useRef<HTMLInputElement>(null)
  const chargeInput = useRef<HTMLInputElement>(null)
  const distanceInput = useRef<HTMLInputElement>(null)
  const rateInput = useRef<HTMLInputElement>(null)
  const errorId = useId()
  const dateQuestionId = useId()
  const chargeId = useId()
  const chargeHintId = useId()
  const rateHintId = useId()
  // Bumped on every pick; a still-in-flight pick whose generation no longer
  // matches when it resolves has been superseded by a newer one and must
  // not overwrite whatever the newer pick already applied.
  const pickGenRef = useRef(0)
  // The OCR run for the receipt that is attached now. Separate from
  // pickGenRef because a pick can fail: if the user picks a second file
  // while the first is being read and that file cannot be opened, the first
  // receipt stays attached, so its scan must still be allowed to finish.
  // Sharing one counter left the "Reading receipt…" spinner stuck forever.
  const scanGenRef = useRef(0)
  // The title a scan filled in, if the field still holds it. A later scan of
  // a replacement receipt may replace that title; it may never replace one
  // the user typed.
  const autoTitleRef = useRef<string | null>(null)
  // What a scan filled in, by field. It belongs to the receipt it was read
  // from: see clearScanned.
  const scannedRef = useRef<Partial<Draft>>({})
  // Fields the user has typed in during this editing session. A scan takes
  // 10-20 seconds and the fields stay usable while it runs, so its result
  // can arrive after the user has already entered the amount by hand. OCR
  // may fill a field in, but never over something the user put there.
  const typedRef = useRef(new Set<keyof Draft>())
  // What the last scan said about the date and currency, for the questions
  // under those fields.
  const [scanned, setScanned] = useState<Partial<ExtractedReceipt>>({})
  // The currency a scan read off the receipt, while the field still holds it.
  // It outranks the one the report's other receipts are in.
  const scannedCurrencyRef = useRef<string | null>(null)
  // The scanned receipt has a bare "$" on it (see currencyUsedIn).
  const dollarSignRef = useRef(false)
  const reportChoiceRef = useRef(reportChoice)
  reportChoiceRef.current = reportChoice
  // The home currency of the report the expense goes in, which is that of a new
  // report when none is chosen yet.
  const homeIn = (list: Report[], id: string) => homeOf(list.find((r) => r.id === id) ?? newReportHome())
  const home = homeIn(reports, reportChoice)
  // What a new expense's currency was set to for want of anything better.
  const defaultCurrencyRef = useRef(draft.currency)
  // Synchronous re-entry lock for save() — the `saving` state above only
  // takes effect after a render commits, which doesn't block two save()
  // calls dispatched within the same tick (e.g. a fast double-tap).
  const submittingRef = useRef(false)

  useEffect(() => {
    if (!expenseId) return
    void (async () => {
      const expense = await getExpense(expenseId)
      if (!expense) {
        // Deleted since this address was made (Forward after a delete). An
        // empty form headed "Edit expense" looked like the expense had been
        // wiped.
        onDone()
        return
      }
      setExisting(expense)
      // An address can name the wrong report for this expense; saving it
      // must not quietly move it there.
      if (!reportTouchedRef.current && expense.reportId !== givenReportId) setReportChoice(expense.reportId)
      const opened: Draft = {
        title: expense.title,
        merchant: expense.merchant,
        // A saved amount of 0 is still an amount. Shown as blank, it looked
        // like the placeholder and Save then refused the expense as missing one.
        amount: amountText(expense.amount ?? 0, expense.currency),
        currency: expense.currency,
        date: expense.date,
        time: expense.time ?? '',
        category: expense.category,
        notes: expense.notes,
        personalAmount: expense.personalAmount ? amountText(expense.personalAmount, expense.currency) : '',
        chargedUsd: expense.chargedUsd !== undefined ? amountText(expense.chargedUsd, 'USD') : '',
        homeCharge: expense.homeCharge ? amountText(expense.homeCharge.amount, expense.homeCharge.currency) : '',
        homeChargeIn: expense.homeCharge ? currencyOf(expense.homeCharge.currency) : '',
        distanceUnit: expense.mileage?.unit ?? '',
        distance: expense.mileage ? String(expense.mileage.distance) : '',
        rate: expense.mileage ? String(expense.mileage.rate) : '',
      }
      openedRef.current = opened
      setDraft(opened)
      if (expense.imageId) {
        const img = await getImage(expense.imageId)
        if (img) {
          // Held in memory, so it can still be saved if another tab deletes
          // the stored one (see inMemory).
          setImageBlob(await inMemory(img.blob).catch(() => img.blob))
          setImageUrl(URL.createObjectURL(img.blob))
        }
      }
      if (expense.extraImageIds?.length) {
        const extras = await Promise.all(expense.extraImageIds.map((id) => getImage(id)))
        const blobs = extras.filter((img): img is NonNullable<typeof img> => !!img).map((img) => img.blob)
        setExtraImageBlobs(await Promise.all(blobs.map((b) => inMemory(b).catch(() => b))))
        setExtraImageUrls(blobs.map((b) => URL.createObjectURL(b)))
      }
    })()
  }, [expenseId])

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const [r, e] = await Promise.all([listReports(), listAllExpenses()])
      if (cancelled) return
      reportsRef.current = r
      allExpensesRef.current = e
      setReports(r)
      setReportsRead(true)
      setAllExpenses(e)
      if (!givenReportId && !reportTouchedRef.current) {
        setReportChoice(pickReportFor(r, e, draftRef.current.date))
      }
    })().catch(() => {
      // The picker and the suggestions are conveniences; the editor works
      // without them, saving to the report it was opened for.
    })
    return () => {
      cancelled = true
    }
  }, [givenReportId])

  // A new expense starts in the currency its report's receipts were last in,
  // so a trip abroad doesn't need the code typed on every one. Only until the
  // person types a currency themselves.
  useEffect(() => {
    if (expenseId || typedRef.current.has('currency') || scannedCurrencyRef.current) return
    if (draftRef.current.distanceUnit) return
    const currency = currencyUsedIn(allExpenses, reportChoice, dollarSignRef.current, home)
    if (currency && isCurrencyCode(currency)) return setDraft((d) => ({ ...d, currency }))
    const before = defaultCurrencyRef.current
    defaultCurrencyRef.current = home
    setDraft((d) => (d.currency === before ? { ...d, currency: home } : d))
  }, [reportChoice, allExpenses, expenseId, home])

  // The currencies used most recently across every report, newest first.
  const recentCurrencies = useMemo(() => {
    const seen: string[] = []
    for (const e of [...allExpenses].sort((a, b) => b.createdAt - a.createdAt)) {
      const code = e.currency.trim().toUpperCase()
      if (isCurrencyCode(code) && !seen.includes(code)) seen.push(code)
      if (seen.length === 4) break
    }
    return seen
  }, [allExpenses])

  // The category last used at this merchant, until the person picks one.
  const rememberedCategory = (merchant: string): string | null =>
    categoryUsedAt(
      allExpensesRef.current.filter((e) => e.id !== expenseId),
      merchant,
    )

  // ---- Keeping a new receipt that isn't saved yet (see draftStore.ts) ----
  const draftIdRef = useRef(resume?.id ?? newId())
  const keptRef = useRef(false)
  const [broughtBack, setBroughtBack] = useState(false)

  const keep = (pages?: Blob[]) => {
    const { current: picked } = reportChoiceRef
    keptRef.current = true
    void keepDraft(
      draftIdRef.current,
      {
        ...(givenReportId ? { reportId: givenReportId } : {}),
        ...(reportTouchedRef.current && picked ? { pickedReport: picked } : {}),
        fields: { ...draftRef.current },
        typed: [...typedRef.current],
        scanned: { ...scannedRef.current } as Record<string, string>,
        autoTitle: autoTitleRef.current,
        ...(items.length > 0 ? { items } : {}),
      },
      pages,
    )
  }
  const keepRef = useRef(keep)
  keepRef.current = keep
  const keeping = dirty && !expenseId && !saving

  // The photos when they change, and the fields a moment after the last change
  // or as the app is put away, which on a phone can be the last thing it does.
  useEffect(() => {
    if (keeping) keepRef.current(imageBlob ? [imageBlob, ...extraImageBlobs] : [])
  }, [keeping, imageBlob, extraImageBlobs])
  useEffect(() => {
    if (!keeping) return
    const timer = setTimeout(() => keepRef.current(), 400)
    // Not when going to another page, which hides this one just after
    // "pagehide": Safari's engine then freezes the write half done, and it
    // blocks the app from reading the draft when it is opened again.
    let leaving = false
    const onLeaving = () => (leaving = true)
    const onHidden = () => {
      if (document.visibilityState === 'hidden' && !leaving) keepRef.current()
    }
    window.addEventListener('pagehide', onLeaving)
    document.addEventListener('visibilitychange', onHidden)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('pagehide', onLeaving)
      document.removeEventListener('visibilitychange', onHidden)
    }
  }, [keeping, draft, reportChoice, items])
  useEffect(() => {
    if (keeping) return holdDraft(draftIdRef.current)
  }, [keeping])
  // Let go once the person agreed to lose it (or it was saved: see save). Not
  // when the editor goes for any other reason, such as an error on the screen.
  useEffect(
    () => () => {
      if (keptRef.current && isDiscardConfirmed()) void dropDraft(draftIdRef.current)
    },
    [],
  )

  // Bring one back: the one asked for on the home screen or, after a reload
  // here, the last one that was open at this address.
  useEffect(() => {
    if (!resume || expenseId || initialFile) return
    let cancelled = false
    void (async () => {
      const kept = (await listDrafts()).find((d) => (resume.id ? d.id === resume.id : d.reportId === givenReportId))
      if (!kept) return
      const pages = await draftPages(kept.id)
      const picked = kept.pickedReport
      const pickedStillThere = picked === NEW_REPORT || (picked && (await getReport(picked)))
      // Someone quick has already started another.
      if (cancelled || typedRef.current.size > 0 || pickGenRef.current > 0) return
      draftIdRef.current = kept.id
      const fields = { ...emptyDraft, ...kept.fields }
      typedRef.current = new Set(kept.typed as (keyof Draft)[])
      scannedRef.current = kept.scanned
      autoTitleRef.current = kept.autoTitle
      scannedCurrencyRef.current = fields.currency
      if (pickedStillThere) {
        reportTouchedRef.current = true
        setReportChoice(picked!)
      }
      setDraft(fields)
      setItems(kept.items ?? [])
      setDirty(true)
      noteEdit()
      setBroughtBack(true)
      if (pages.length === 0) return
      const [first, ...rest] = pages
      setImageBlob(first)
      setImageChanged(true)
      setImageUrl(URL.createObjectURL(first))
      setExtraImageBlobs(rest)
      setExtraImageUrls(rest.map((b) => URL.createObjectURL(b)))
      // Closed before the scan had finished, or it found no amount.
      if (!fields.amount) await scanDetails({ pages, fromText: null })
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // A receipt picked before the editor opened: the home screen's Scan button,
  // or "Save and scan next".
  useEffect(() => {
    if (!initialFile) return
    onInitialFileTaken?.()
    void onImagePicked(initialFile)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFile])

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl)
    }
  }, [imageUrl])

  useEffect(() => {
    return () => {
      for (const url of extraImageUrls) URL.revokeObjectURL(url)
    }
  }, [extraImageUrls])

  // Warn the browser before it unloads (tab close, refresh, PWA back-gesture, or
  // the service-worker update reload) while there's an unsaved draft — otherwise
  // the typed fields and captured photo are gone with no confirmation.
  // Also while a picked file is still being processed: it is not in the
  // draft yet, but a reload would lose it all the same.
  useEffect(() => {
    if (!dirty && !picking) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDiscardConfirmed()) return
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty, picking])

  // An installed app can lie open on a blank form overnight, and the receipt
  // entered in the morning got yesterday's date. One already begun keeps it.
  useEffect(() => {
    if (expenseId || dirty || picking) return
    const onReturn = () => {
      const today = todayIso()
      if (document.visibilityState !== 'visible' || draftRef.current.date === today) return
      setDraft((d) => ({ ...d, date: today }))
      if (!givenReportId && !reportTouchedRef.current) {
        setReportChoice(pickReportFor(reportsRef.current, allExpensesRef.current, today))
      }
    }
    document.addEventListener('visibilitychange', onReturn)
    return () => document.removeEventListener('visibilitychange', onReturn)
  }, [expenseId, dirty, picking, givenReportId])

  // Leaving the editor abandons any pick still in flight, so its late result
  // (or failure) cannot touch the unsaved-work signal another editor now owns.
  useEffect(
    () => () => {
      pickGenRef.current++
      scanGenRef.current++
    },
    [],
  )

  // Mirrors `dirty` into a module-level signal UpdateBanner can check — it's
  // an unrelated sibling with no shared state, and beforeunload above isn't
  // reliable on iOS Safari (browser tab or installed Home Screen PWA).
  const dirtyRef = useRef(dirty)
  useEffect(() => {
    dirtyRef.current = dirty
    // A file still being processed counts: it is not in the draft yet, and
    // leaving would drop it without a word.
    setHasUnsavedWork(dirty || picking)
  }, [dirty, picking])
  useEffect(() => {
    return () => setHasUnsavedWork(false)
  }, [])

  // Opened when either field under "More details" gets something in it, so a
  // saved personal amount or note is never out of sight. Not closed when they
  // are emptied: that shut the field away while it was being retyped.
  const [moreOpen, setMoreOpen] = useState(false)
  const hasMore = !!draft.notes || !!draft.personalAmount
  useEffect(() => {
    if (hasMore) setMoreOpen(true)
  }, [hasMore])

  // Send focus to the field that was rejected, after the message it points at
  // has rendered. A fresh object is stored on every rejection, so pressing
  // Save again with the same problem still moves focus back rather than
  // leaving the user wondering whether anything happened.
  useEffect(() => {
    if (!invalid) return
    const inputs: Record<Exclude<InvalidField, 'items'>, typeof titleInput> = {
      title: titleInput,
      amount: amountInput,
      currency: currencyInput,
      date: dateInput,
      time: timeInput,
      personalAmount: personalAmountInput,
      charge: chargeInput,
      distance: distanceInput,
      rate: rateInput,
    }
    if (invalid.field === 'items') {
      itemsBox.current?.querySelector('input')?.focus()
      return
    }
    // The personal amount sits under "More details", which may be closed.
    if (invalid.field === 'personalAmount' && moreDetails.current) moreDetails.current.open = true
    inputs[invalid.field].current?.focus()
  }, [invalid])
  // The message under it can be just off the screen, as can one about the save
  // itself, which stands at the top while the button is at the foot.
  const errorBox = useRef<HTMLParagraphElement>(null)
  const saveErrorBox = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (invalid) errorBox.current?.scrollIntoView?.({ block: 'nearest' })
  }, [invalid])
  useEffect(() => {
    if (saveError) saveErrorBox.current?.scrollIntoView?.({ block: 'center' })
  }, [saveError])

  /**
   * What is wrong with a field, right under it. It stood above all of them,
   * out of sight on a phone for any field further down: Save seemed to do
   * nothing but move to the title.
   */
  const problemWith = (...fields: InvalidField[]) =>
    invalid &&
    fields.includes(invalid.field) && (
      <p className="field-problem" role="alert" id={errorId} ref={errorBox}>
        {invalid.message}
      </p>
    )

  const set = (patch: Partial<Draft>) => {
    for (const key of Object.keys(patch)) typedRef.current.add(key as keyof Draft)
    setDirty(true)
    noteEdit()
    // Typing is the user answering the message, so clear it rather than
    // leaving a complaint on screen about a value they have since changed.
    setInvalid(null)
    const remembered =
      patch.merchant !== undefined && !typedRef.current.has('category') && !existing
        ? rememberedCategory(patch.merchant)
        : null
    setDraft((d) => ({ ...d, ...patch, ...(remembered ? { category: remembered } : {}) }))
  }

  /**
   * Take back what an earlier scan filled in, when its receipt is replaced or
   * removed. A second receipt whose total could not be read used to keep the
   * first one's amount, date and merchant beside the new photo. Anything the
   * person typed or changed stays.
   */
  const clearScanned = () => {
    const scanned = scannedRef.current
    scannedRef.current = {}
    dollarSignRef.current = false
    const keys = (Object.keys(scanned) as (keyof Draft)[]).filter((key) => !typedRef.current.has(key))
    if (keys.length === 0) return
    // On a saved expense a scan only ever fills a field that was empty.
    const blank: Draft = expenseId
      ? { ...emptyDraft, category: '' }
      : {
          ...emptyDraft,
          date: todayIso(),
          currency: currencyUsedIn(allExpensesRef.current, reportChoiceRef.current) ?? homeIn(reportsRef.current, reportChoiceRef.current),
        }
    setDraft((d) => {
      const next = { ...d }
      for (const key of keys) if (d[key] === scanned[key]) Object.assign(next, { [key]: blank[key] })
      return next
    })
    if (keys.includes('date') && !givenReportId && !reportTouchedRef.current) {
      setReportChoice(pickReportFor(reportsRef.current, allExpensesRef.current, blank.date))
    }
  }

  /** The rate last paid in a unit, unless the person has typed one. */
  const rateFor = (unit: Mileage['unit']): Partial<Draft> => {
    if (typedRef.current.has('rate')) return {}
    const last = lastMileage(allExpensesRef.current, unit)
    return {
      rate: last ? String(last.mileage.rate) : '',
      ...(last && !typedRef.current.has('currency') ? { currency: currencyOf(last.currency) } : {}),
    }
  }

  /** Enter a drive instead of a receipt, starting from the last one. */
  const startMileage = () => {
    const unit = lastMileage(allExpensesRef.current)?.mileage.unit ?? usualUnit()
    if (expenseId) {
      setDirty(true)
      noteEdit()
    }
    setInvalid(null)
    setCaptureError(null)
    setDraft((d) => ({
      ...d,
      distanceUnit: unit,
      ...rateFor(unit),
      ...(typedRef.current.has('category') || expenseId ? {} : { category: 'Transport' }),
    }))
  }

  const stopMileage = () => {
    if (expenseId) {
      setDirty(true)
      noteEdit()
    }
    setInvalid(null)
    const typed = typedRef.current
    setDraft((d) => ({
      ...d,
      distanceUnit: '',
      ...(typed.has('category') || expenseId ? {} : { category: emptyDraft.category }),
      ...(typed.has('currency') || expenseId
        ? {}
        : { currency: currencyUsedIn(allExpensesRef.current, reportChoiceRef.current) ?? homeIn(reportsRef.current, reportChoiceRef.current) }),
    }))
  }

  const onImagePicked = async (file: File | undefined) => {
    if (!file) return
    await attach(
      () => openReceiptFile(file),
      (err) => captureErrorMessage(err, isPdfFile(file)),
    )
  }

  // The photo as it was attached and how far it has been turned since. Each
  // turn starts from that one, so turning it round again doesn't wear it out.
  const turnedRef = useRef<{ original: Blob; turns: number; shown: Blob } | null>(null)

  /**
   * Turn a sideways or upside-down photo a quarter turn and read it again. A
   * photo with no record of which way up it was held can't be read otherwise.
   */
  const rotate = async () => {
    if (!imageBlob) return
    const last = turnedRef.current
    const original = last?.shown === imageBlob ? last.original : imageBlob
    const turns = last?.shown === imageBlob ? (last.turns + 1) % 4 : 1
    await attach(
      async () => {
        const shown = turns === 0 ? original : await rotateImage(original, turns)
        turnedRef.current = { original, turns, shown }
        return { pages: [shown], fromText: null }
      },
      () => t("Couldn't turn that photo. Try again."),
    )
  }

  /** Put a receipt on this expense and read its details. */
  const attach = async (open: () => Promise<CapturedFile>, failure: (err: unknown) => string) => {
    setCaptureError(null)
    // Bump the generation before any await — if a second pick starts before
    // this one resolves, this run's `gen` stops matching pickGenRef.current
    // and every check below skips applying its (now-stale) result instead
    // of overwriting whatever the newer pick already applied.
    const gen = ++pickGenRef.current
    setPicking(true)
    // Counted as an edit now, before the file is processed: a reload in that
    // window must ask again rather than drop the receipt being attached.
    setHasUnsavedWork(true)
    noteEdit()
    // Rendering/compression can genuinely fail (an unsupported photo format
    // like HEIC on some browsers, a corrupt file, a password-protected or
    // malformed PDF, or canvas.toBlob returning null). Without this catch
    // the rejection was swallowed by the caller
    // and the freshly picked receipt vanished with no message.
    let captured: CapturedFile
    try {
      captured = await open()
    } catch (err) {
      if (gen !== pickGenRef.current) return
      // Nothing was attached, so only earlier edits still count.
      setHasUnsavedWork(dirtyRef.current)
      setPicking(false)
      setCaptureError(failure(err))
      return
    }
    if (gen !== pickGenRef.current) return
    const [firstPage, ...restPages] = captured.pages
    // Pasted or dropped onto a drive, which has no receipt.
    if (draftRef.current.distanceUnit) stopMileage()
    clearScanned()
    setDirty(true)
    noteEdit()
    setImageBlob(firstPage)
    setImageChanged(true)
    setImageUrl((old) => {
      if (old) URL.revokeObjectURL(old)
      return URL.createObjectURL(firstPage)
    })
    setExtraImageBlobs(restPages)
    setExtraImageUrls((old) => {
      for (const url of old) URL.revokeObjectURL(url)
      return restPages.map((b) => URL.createObjectURL(b))
    })
    // The picked file is fully rendered/compressed and attached — the race
    // window `picking` guards against is over, so it's safe to save again
    // even though OCR (below) is still running in the background.
    setPicking(false)

    await scanDetails(captured)
  }

  /** Fill in the details of the receipt just attached: exact from a PDF's own text, a guess from OCR. */
  const scanDetails = async (captured: CapturedFile) => {
    capturedRef.current = captured
    const scan = ++scanGenRef.current
    setReadFromText(captured.isEmail ? 'email' : captured.fromText ? 'pdf' : null)
    setScanned({})
    setScanState('scanning')
    setScanPct(0)
    setGettingReader(!captured.fromText && !isReaderLoaded())
    try {
      const extracted = await readDetails(captured, (pct) => {
        setGettingReader(false)
        setScanPct(pct)
      })
      if (scan !== scanGenRef.current) return
      // OCR is a guess. It fills a field only when the user has not typed in
      // it, and, when an existing expense is being edited, only when that
      // field is empty: replacing the photo on a saved expense must not
      // replace the amount and date that were saved with it.
      const typed = typedRef.current
      setScanned(extracted)
      const fillCurrency = !expenseId && !typed.has('currency')
      const hadScannedCurrency = scannedCurrencyRef.current !== null
      if (fillCurrency) scannedCurrencyRef.current = extracted.currency ?? null
      const dollarSign = !!extracted.dollarSign
      dollarSignRef.current = dollarSign
      // A replacement receipt that doesn't say must not keep the first one's.
      const scanHome = homeIn(reportsRef.current, reportChoiceRef.current)
      const currency =
        extracted.currency ??
        (hadScannedCurrency || dollarSign
          ? (currencyUsedIn(allExpensesRef.current, reportChoiceRef.current, dollarSign, scanHome) ?? scanHome)
          : null)
      // `expenseId`, not `existing`: this handler closed over `existing` when
      // the file was picked, which can be before the saved expense finished
      // loading, and would then treat a saved expense as a new one.
      // An amount of 0 counts as empty: Add many saves that when it can't read
      // the photo, and turning the photo is how to put it right.
      const mayFill = (key: keyof Draft, current: string) =>
        !typed.has(key) && (expenseId ? current === '' || (key === 'amount' && Number(current) === 0) : true)
      // Decided once, outside the updater, so the title and the record of who
      // filled it cannot disagree: only a title this scan actually fills in
      // is recorded as automatic, and so open to a later scan.
      const currentTitle = draftRef.current.title
      const fillTitle =
        !typed.has('title') &&
        !!extracted.merchant &&
        (currentTitle === '' || currentTitle === autoTitleRef.current)
      const category =
        typed.has('category') || expenseId
          ? null
          : ((extracted.merchant && rememberedCategory(extracted.merchant)) ||
            guessCategory(extracted.merchant ?? '', extracted.rawText))
      setDraft((d) => {
        const filled: Partial<Draft> = {}
        if (extracted.merchant && mayFill('merchant', d.merchant)) filled.merchant = extracted.merchant
        if (fillTitle && extracted.merchant) filled.title = extracted.merchant
        if (fillCurrency && currency) filled.currency = currency
        if (extracted.total !== undefined && mayFill('amount', d.amount)) {
          filled.amount = extracted.total.toFixed(moneyDecimals(filled.currency ?? d.currency))
        }
        if (extracted.date && mayFill('date', d.date)) filled.date = extracted.date
        if (extracted.time && mayFill('time', d.time)) filled.time = extracted.time
        if (category) filled.category = category
        scannedRef.current = filled
        return { ...d, ...filled }
      })
      if (fillTitle && extracted.merchant) autoTitleRef.current = extracted.merchant
      // A receipt scanned from the home screen goes to the report its date
      // falls in, unless the person has already picked one.
      if (!givenReportId && !reportTouchedRef.current && extracted.date && mayFill('date', '')) {
        setReportChoice(pickReportFor(reportsRef.current, allExpensesRef.current, extracted.date))
      }
      // Said plainly: "Receipt read" over an empty amount, for a blurred
      // or sideways photo, sent people looking for details that weren't there.
      const { merchant, date, time, total } = extracted
      setScanState(total !== undefined ? 'done' : merchant || date || time ? 'no-amount' : 'failed')
    } catch (err) {
      // The receipt is already attached; OCR failing just means manual entry.
      if (scan === scanGenRef.current) {
        setScanState((err as Error)?.name === 'ReaderUnavailable' ? 'no-reader' : 'failed')
      }
    }
  }

  const removeImage = () => {
    // Invalidate any pick still in flight so its result can't land after
    // the user has explicitly removed the receipt, and any scan of it.
    pickGenRef.current++
    scanGenRef.current++
    setPicking(false)
    clearScanned()
    setDirty(true)
    noteEdit()
    setImageBlob(null)
    setImageChanged(true)
    setExtraImageBlobs([])
    setExtraImageUrls((old) => {
      for (const url of old) URL.revokeObjectURL(url)
      return []
    })
    setImageUrl((old) => {
      if (old) URL.revokeObjectURL(old)
      return null
    })
    setScanState('idle')
    setScanned({})
  }

  const handleBack = () => {
    if ((dirty || picking) && !window.confirm(t('Discard this expense? Your typed details and photo will be lost.'))) {
      return
    }
    confirmDiscard()
    onDone()
  }

  /** The report to save into, with the record itself when it is a new one still to be stored. */
  const targetReport = async (movedTo?: string): Promise<{ to: SavedTo; made?: Report }> => {
    const chosen = movedTo || reportChoice || givenReportId || existing?.reportId
    if (chosen && chosen !== NEW_REPORT) {
      // Read now, not taken from the list read when the editor opened. The
      // report may have been deleted since (in another tab, or before Forward
      // or a reopened tab came back here), and an expense saved into it would
      // belong to no report: never shown, and left out of the next backup.
      const stored = await getReport(chosen)
      if (stored) return { to: { id: stored.id, name: stored.name } }
    }
    // No report fits this receipt, or there are none yet. Its trip dates
    // are left blank, so the card and the timeline go by the receipts' own
    // dates until someone sets them.
    const report = makeReportFor(draft.date, await listReports())
    return { to: { id: report.id, name: report.name }, made: report }
  }

  // A charge typed for another home currency stays out of sight, not taken for this one.
  const chargeDraft = home === 'USD' ? draft.chargedUsd : draft.homeChargeIn === home ? draft.homeCharge : ''

  /**
   * Check the fields, and say what is wrong against the field that is. Null
   * when something is; otherwise the values to save.
   */
  const validate = (): {
    amount: number
    currency: string
    personalAmount: number
    time: string
    charge: number | undefined
    mileage: Mileage | undefined
    split: BillItem[]
  } | null => {
    let mileage: Mileage | undefined
    if (draft.distanceUnit) {
      const distance = typedQuantity(draft.distance, DISTANCE_DECIMALS)
      if (distance === null) {
        setInvalid({ field: 'distance', message: t('Enter the distance as a number more than zero, with {n} decimal places at most.', { n: DISTANCE_DECIMALS }) })
        return null
      }
      const rate = typedQuantity(draft.rate, RATE_DECIMALS)
      if (rate === null) {
        setInvalid({ field: 'rate', message: t('Enter the rate as a number more than zero, with {n} decimal places at most.', { n: RATE_DECIMALS }) })
        return null
      }
      if (!draft.title.trim() && !draft.merchant.trim()) {
        setInvalid({ field: 'title', message: t('Enter a title before saving, such as where you drove.') })
        return null
      }
      mileage = { distance, unit: draft.distanceUnit, rate }
    }
    const amount = mileage ? mileageAmount(mileage.distance, mileage.rate, draft.currency) : parseFloat(draft.amount)
    // Number.isFinite rather than isNaN: a number input accepts "1e999", which
    // parses to Infinity. That saves, then fails the importer's Number.isFinite
    // check when the user restores their own backup.
    if (!Number.isFinite(amount)) {
      setInvalid({ field: 'amount', message: t('Enter the amount on the receipt before saving.') })
      return null
    }
    // A negative total is caught here, against the Amount field. It used to
    // fall through to the personal-amount comparison below, where the default
    // personal amount of 0 is greater than any negative total — so the save was
    // rejected, the message blamed a field the user had never typed in, and
    // focus jumped there. Nothing they could type in that field helped:
    // anything >= 0 still exceeds a negative total, and anything < 0 is
    // rejected by the check just above it, so the expense could not be saved at
    // all. Rejected rather than accepted because the rest of the app takes an
    // amount to be non-negative — the input carries min="0", the personal
    // portion is capped by it, and report totals sum them.
    //
    // Except a refund saved as a negative amount before 1.13.0, which keeps
    // saving while its amount is left alone. Refusing it meant a typo in its
    // notes could not be fixed without first deciding what the refund should
    // have been.
    const savedRefund = !mileage && !!existing && existing.amount < 0 && amount === existing.amount
    if (amount < 0 && !savedRefund) {
      setInvalid({
        field: 'amount',
        message: t("The amount can't be negative — enter the total on the receipt."),
      })
      return null
    }
    if (!draft.title.trim() && !draft.merchant.trim()) {
      setInvalid({ field: 'title', message: t('Enter a title or a merchant before saving.') })
      return null
    }
    // The field took any three characters until 1.23.1, and "€" or "EU" can't
    // be formatted as money or matched to the code on a statement. An expense
    // saved back then keeps its currency as long as the field is left alone:
    // only a currency typed now has to be a code.
    const currency = draft.currency.trim().toUpperCase() || home
    if (!isCurrencyCode(currency) && currency !== existing?.currency.trim().toUpperCase()) {
      setInvalid({
        field: 'currency',
        message: t(CURRENCY_CODE_MESSAGE),
      })
      return null
    }
    // Smaller than the currency's smallest coin: 10.005 is shown as $10.01,
    // and two of them total $20.01. One saved before keeps saving as it is.
    const decimals = moneyDecimals(currency)
    const tooFine = (n: number) => Number.isFinite(n) && roundMoney(n, decimals) !== n
    if (tooFine(amount) && amount !== existing?.amount) {
      setInvalid({ field: 'amount', message: t('Check the amount: {currency} has {n} decimal places at most.', { currency, n: decimals }) })
      return null
    }
    // A date or time with a part missing arrives as blank, and saving that
    // took the date off the expense without a word.
    if (dateInput.current?.validity.badInput) {
      setInvalid({ field: 'date', message: t('Finish the date, or clear all of it.') })
      return null
    }
    // Only a date typed now is held to the year range: as with the currency,
    // one saved by an earlier version keeps saving while it is left alone.
    if (draft.date && !isEntryDate(draft.date) && draft.date !== existing?.date) {
      setInvalid({ field: 'date', message: t(ENTRY_YEAR_MESSAGE) })
      return null
    }
    // The personal portion used to be clamped into [0, amount] silently, which
    // saved a number the user never typed — an entry of 80 against a $50
    // receipt became 50, and nothing said so. Reject it and let them decide
    // which of the two figures is wrong.
    if (timeInput.current?.validity.badInput) {
      setInvalid({ field: 'time', message: t('Finish the time, or clear all of it.') })
      return null
    }
    // A time is optional. The field writes "HH:MM" or nothing, so this only
    // catches a browser without a time picker, where it is a text box.
    const time = draft.time.trim()
    if (time && !isTimeOfDay(time)) {
      setInvalid({ field: 'time', message: t('Enter the time as hours and minutes, such as 19:05, or leave it blank.') })
      return null
    }
    // As with the card charge below: blank here can be text it couldn't read.
    if (personalAmountInput.current?.validity.badInput) {
      setInvalid({ field: 'personalAmount', message: t('Enter the personal amount as a plain number, such as 1234.56.') })
      return null
    }
    const typedPersonal = draft.personalAmount.trim()
    const personalAmount = typedPersonal ? parseFloat(typedPersonal) : 0
    // A saved refund's personal portion was clamped to it, so it lies between
    // the refund and zero.
    if (savedRefund && !(Number.isFinite(personalAmount) && personalAmount >= amount && personalAmount <= 0)) {
      setInvalid({
        field: 'personalAmount',
        message: t('For this refund, the personal amount has to be between {amount} and 0.00.', { amount: amount.toFixed(2) }),
      })
      return null
    }
    if (!savedRefund && (!Number.isFinite(personalAmount) || personalAmount < 0)) {
      setInvalid({
        field: 'personalAmount',
        message: t('The personal amount has to be a number, and not less than zero.'),
      })
      return null
    }
    if (!savedRefund && personalAmount > amount) {
      setInvalid({
        field: 'personalAmount',
        message: t("The personal amount can't be more than the expense total of {amount}.", { amount: amount.toFixed(2) }),
      })
      return null
    }
    if (tooFine(personalAmount) && personalAmount !== existing?.personalAmount) {
      setInvalid({
        field: 'personalAmount',
        message: t('Check the personal amount: {currency} has {n} decimal places at most.', { currency, n: decimals }),
      })
      return null
    }
    // Left out for an expense in the home currency, and for a drive, where the field is not shown.
    const chargeable = currency !== home && !mileage
    const typedCharge = chargeable ? chargeDraft.trim() : ''
    const charge = typedCharge ? parseFloat(typedCharge) : undefined
    // Text a number field cannot read ("1,234.56" in Safari) arrives as blank,
    // and would be saved as no charge without a word.
    if (chargeable && chargeInput.current?.validity.badInput) {
      setInvalid({ field: 'charge', message: t('Enter what your card was charged as a plain number, such as 1234.56.') })
      return null
    }
    const chargeDecimals = moneyDecimals(home)
    if (charge !== undefined && charge !== (existing && storedCharge(existing, home))) {
      const problem =
        amount === 0
          ? t('Enter the amount on the receipt as well as what your card was charged.')
          : !Number.isFinite(charge) || charge * amount <= 0
            ? t(
                amount < 0
                  ? 'What your card was charged has to be a number less than zero. Leave it blank to use the exchange rate.'
                  : 'What your card was charged has to be a number more than zero. Leave it blank to use the exchange rate.',
              )
            : roundMoney(charge, chargeDecimals) !== charge
              ? t('Check what your card was charged: {currency} has {n} decimal places at most.', { currency: home, n: chargeDecimals })
              : null
      if (problem) {
        setInvalid({ field: 'charge', message: problem })
        return null
      }
    }
    const split: BillItem[] = []
    for (const item of mileage ? [] : items) {
      const cost = parseFloat(item.amount)
      const problem =
        !Number.isFinite(cost) || cost <= 0
          ? t('Enter an amount for each item, more than zero.')
          : tooFine(cost)
            ? t('Check the amount: {currency} has {n} decimal places at most.', { currency, n: decimals })
            : !item.date
              ? t('Enter a date for each item.')
              : !isEntryDate(item.date)
                ? t(ENTRY_YEAR_MESSAGE)
                : null
      if (problem) {
        setInvalid({ field: 'items', message: problem })
        return null
      }
      split.push({ title: item.title, date: item.date, category: item.category, amount: cost })
    }
    if (split.length > 0) {
      const taken = itemsTotal(split, currency)
      const left = roundMoney(amount - taken, decimals)
      if (left <= 0) {
        setInvalid({
          field: 'items',
          message: t('The items come to {items}. That has to be less than the whole bill, {amount}.', {
            items: formatMoney(taken, currency),
            amount: formatMoney(amount, currency),
          }),
        })
        return null
      }
      if (personalAmount > left) {
        setInvalid({
          field: 'personalAmount',
          message: t("The personal amount can't be more than the expense total of {amount}.", { amount: left.toFixed(2) }),
        })
        return null
      }
    }
    setInvalid(null)
    return { amount, currency, personalAmount, time, charge, mileage, split }
  }

  const save = async (next: 'done' | 'scan-next' = 'done') => {
    // Synchronous re-entry lock: `saving` (below) only takes effect once a
    // render commits, which doesn't stop two save() calls dispatched in the
    // same tick (e.g. a fast double-tap) from both passing the disabled
    // check and each creating their own duplicate expense record.
    if (submittingRef.current) return
    const valid = validate()
    if (!valid) return
    const { amount, currency, personalAmount, time, charge, mileage, split } = valid
    // Opened now, in the tap, while the save runs: a browser opens the camera
    // only in answer to a tap, and an await in between loses it.
    if (next === 'scan-next') onScanNext?.()

    submittingRef.current = true
    setSaving(true)
    setSaveError(null)
    try {
      // When this tab isn't touching the receipt image, re-fetch the
      // current record rather than trusting `existing` (captured when this
      // tab loaded) — otherwise saving an unrelated field edit (e.g. Notes)
      // after another tab/session replaced the image would silently revert
      // the expense back to the image that replacement just deleted.
      const stored = existing ? await getExpense(existing.id) : undefined
      // Deleted in another tab while it was open here. Saving puts the expense
      // back, so its receipt, still held by this screen, goes back with it.
      const receiptGone = !!existing && !stored
      const latest = stored ?? (imageChanged ? existing : undefined)
      const kept = stored ?? existing
      const elsewhere = existing && stored ? changedElsewhere(existing, stored, openedRef.current, draft) : {}
      if (elsewhere.amount !== undefined && split.length > 0) {
        // Split in another tab too, or its amount corrected there.
        const taken = itemsTotal(split, currency)
        if (roundMoney(elsewhere.amount - taken, moneyDecimals(currency)) <= (elsewhere.personalAmount ?? 0)) {
          setInvalid({
            field: 'items',
            message: t('The items come to {items}. That has to be less than the whole bill, {amount}.', {
              items: formatMoney(taken, currency),
              amount: formatMoney(elsewhere.amount, currency),
            }),
          })
          return
        }
      }
      const previousImageId = latest?.imageId
      const previousExtraImageIds = latest?.extraImageIds ?? []
      // Three cases: untouched (keep imageId/extraImageIds as-is); replaced
      // with new pages (fresh ids for every page, all old pages deleted);
      // removed entirely (ids cleared, old pages deleted). imageChanged
      // with a null blob means the user explicitly removed the receipt,
      // not that nothing changed.
      let imageId = previousImageId
      let extraImageIds = previousExtraImageIds.length ? previousExtraImageIds : undefined
      const newImages: { id: string; blob: Blob }[] = []
      let staleImageIds: string[] = []
      if (imageChanged || receiptGone) {
        staleImageIds = [previousImageId, ...previousExtraImageIds].filter((id): id is string => !!id)
        if (imageBlob) {
          imageId = newId()
          newImages.push({ id: imageId, blob: imageBlob })
          extraImageIds = extraImageBlobs.length
            ? extraImageBlobs.map((blob) => {
                const id = newId()
                newImages.push({ id, blob })
                return id
              })
            : undefined
        } else {
          imageId = undefined
          extraImageIds = undefined
        }
      }
      const { to: target, made } = await targetReport(
        existing && stored && reportChoice === existing.reportId ? stored.reportId : undefined,
      )
      // An expense keeps its place in its own report; moved or new, it goes
      // after the others there (position only breaks ties: see types.ts).
      const position =
        kept && kept.reportId === target.id ? kept.position : await nextPosition(target.id)
      // A charge in another currency than the one shown here still holds while
      // the amount it was for does.
      const was = latest ?? existing
      const sameAmount = !!was && was.amount === amount && currencyOf(was.currency) === currency
      const charges = reportsRead
        ? chargesToSave(charge, home, sameAmount ? was : undefined)
        : { ...(was?.chargedUsd !== undefined ? { chargedUsd: was.chargedUsd } : {}), ...(was?.homeCharge ? { homeCharge: was.homeCharge } : {}) }
      const whole: Expense = {
        id: existing?.id ?? newId(),
        reportId: target.id,
        position,
        title: draft.title.trim() || draft.merchant.trim(),
        merchant: draft.merchant.trim(),
        amount,
        currency,
        date: draft.date,
        ...(time ? { time } : {}),
        category: draft.category,
        notes: draft.notes.trim(),
        imageId,
        extraImageIds,
        createdAt: existing?.createdAt ?? Date.now(),
        personalAmount,
        ...charges,
        ...(mileage ? { mileage } : {}),
        // Kept as it is: a change to what was entered shows by not matching it.
        ...(latest?.enteredContent !== undefined ? { enteredContent: latest.enteredContent } : {}),
        ...(kept?.billId ? { billId: kept.billId } : {}),
        ...elsewhere,
      }
      const { bill, items: splitOff } = splitBill(whole, split)
      await saveExpenseWithImage(bill, newImages, staleImageIds, made, splitOff)
      if (keptRef.current) void dropDraft(draftIdRef.current)
      keptRef.current = false
      setDirty(false)
      setHasUnsavedWork(false)
      if (next === 'scan-next') onSavedScanNext?.(target)
      else onDone(target)
    } catch (err) {
      // The write failed (most commonly QuotaExceededError on a near-full
      // device, where an IndexedDB transaction aborts). Keep the editor open
      // with the draft intact and tell the user, instead of silently returning
      // to a state that looks like a successful save.
      setSaveError(
        (err as DOMException)?.name === 'QuotaExceededError'
          ? t("Couldn't save — this device's storage is full. Free up space, or remove the photo and try again.")
          : isPrivateWindowError(err)
            ? t(PRIVATE_WINDOW_MESSAGE)
            : t("Couldn't save — something went wrong. Your details are still here; please try again."),
      )
    } finally {
      setSaving(false)
      submittingRef.current = false
    }
  }

  const remove = async () => {
    // The same lock as save(): a second tap took a second snapshot after the
    // delete had started, and its Undo put nothing back.
    if (!existing || submittingRef.current) return
    submittingRef.current = true
    // No question first: the toast that follows offers Undo, which puts the
    // expense and its receipt pages back exactly as they were.
    try {
      const snapshot = await snapshotExpense(existing.id)
      await deleteExpense(existing.id)
      setDirty(false)
      setHasUnsavedWork(false)
      onDeleted?.(
        existing.reportId,
        t('Deleted "{name}"', { name: existing.title || existing.merchant || t('expense') }),
        () => restoreSnapshot(snapshot),
      )
    } catch (err) {
      submittingRef.current = false
      throw err
    }
  }

  // 03/11/2026 is March 11 or 3 November. Asked while the field holds one of
  // the two, so a date typed by hand ends the question.
  const dateChoices =
    scanned.date && scanned.otherDate && asksAboutDate(scanned, draft.currency)
      ? [scanned.date, scanned.otherDate]
      : []
  const askDate = dateChoices.includes(draft.date)
  const chooseDate = (date: string) => {
    set({ date })
    // Filed by its date, as after the scan, unless a report was picked.
    if (!expenseId && !givenReportId && !reportTouchedRef.current) {
      setReportChoice(pickReportFor(reportsRef.current, allExpensesRef.current, date))
    }
  }
  // Not for several pages: they come from a PDF, and turn one way or another
  // page by page.
  const canRotate = !!imageBlob && extraImageUrls.length === 0 && readFromText !== 'email'

  // Also for a receipt that isn't known to be foreign, when the currency it was
  // given is only the one the report's last receipt was in.
  const carriedCurrency = scanned.total !== undefined && currencyOf(draft.currency) !== home
  const askCurrency =
    !expenseId && (scanned.isForeign || carriedCurrency) && !scanned.currency && !typedRef.current.has('currency')

  const ownBill = existing ? parentBill(existing, allExpenses) : undefined
  const splitBefore = existing ? allExpenses.filter((e) => parentBill(e, allExpenses)?.id === existing.id) : []
  // Offered on a stay, which is what has to be itemized, and not on an item
  // already split off one.
  const canSplit =
    !draft.distanceUnit &&
    (items.length > 0 || (draft.category === 'Lodging' && !existing?.billId && parseFloat(draft.amount) > 0))
  const changeItems = (next: ItemDraft[]) => {
    setItems(next)
    setDirty(true)
    noteEdit()
    if (invalid?.field === 'items') setInvalid(null)
  }
  const setItem = (key: string, patch: Partial<ItemDraft>) =>
    changeItems(items.map((item) => (item.key === key ? { ...item, ...patch } : item)))
  const addItem = () =>
    changeItems([
      ...items,
      { key: newId(), title: '', date: items[items.length - 1]?.date ?? draft.date, category: 'Meals', amount: '' },
    ])
  const itemCurrency = isCurrencyCode(draft.currency.trim()) ? currencyOf(draft.currency) : 'USD'
  const leftOnBill = roundMoney(
    parseFloat(draft.amount) - itemsTotal(items.map((i) => ({ amount: parseFloat(i.amount) || 0 })), itemCurrency),
    moneyDecimals(itemCurrency),
  )

  const reportOptions = reports.filter((r) => !r.filedAt || r.id === reportChoice || r.id === existing?.reportId)
  // The report picker shows for a receipt scanned from the home screen, and
  // on a saved expense when there is another report to move it to.
  const showReportPicker = !givenReportId || (!!existing && reports.length > 1)
  // Not while "USD" is still being typed, so the field doesn't come and go, nor
  // before the report has been read, which says what currency to ask for.
  const paidAbroad = !draft.distanceUnit && reportsRead && !home.startsWith(draft.currency.trim().toUpperCase())

  // What a drive comes to, once both numbers can be read.
  const unit = draft.distanceUnit
  const typedDistance = typedQuantity(draft.distance, DISTANCE_DECIMALS)
  const typedRate = typedQuantity(draft.rate, RATE_DECIMALS)
  const drive = unit && typedDistance !== null && typedRate !== null ? { distance: typedDistance, unit, rate: typedRate } : null
  const driveAmount = drive ? mileageAmount(drive.distance, drive.rate, draft.currency) : null

  return (
    <>
      <header className="topbar">
        <button className="icon-btn" onClick={handleBack} aria-label={t('Back')}>
          <Icon name="chevron-left" size={22} />
        </button>
        <h1 ref={heading} tabIndex={-1}>{screenName}</h1>
        <HeaderPlanes />
        {/* Enabled whatever the draft looks like — the two remaining disabled
            states are transient (a save in flight, a file still being
            processed), not a judgement on what has been typed. save() checks
            the fields and says what is wrong. */}
        <button className="btn primary small" onClick={() => void save()} disabled={saving || picking}>
          {saving ? t('Saving…') : t('Save')}
        </button>
      </header>

      <main className="content editor">
        <input
          ref={cameraInput}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0]
            // Clear the value so re-picking the *same* file (e.g. after a failed
            // capture) still fires onChange instead of silently doing nothing.
            e.target.value = ''
            void onImagePicked(file)
          }}
        />
        <input
          ref={fileInput}
          type="file"
          accept={RECEIPT_FILES}
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            void onImagePicked(file)
          }}
        />

        {broughtBack && (
          <div className="scan-banner success" role="status">
            {t("Here's the receipt you hadn't saved yet")}
          </div>
        )}

        <div className="editor-layout">
          <div className="editor-receipt">
            {imageUrl ? (
              <div className="receipt-preview">
                <div className="receipt-preview-main">
                  {/* A button, so the receipt can be opened full size to check
                      the figures against it, from a keyboard as well. */}
                  <button type="button" className="receipt-zoom-btn" onClick={() => setZoomed(true)}>
                    <img src={imageUrl} alt={t('Receipt, page {n}', { n: 1 })} />
                    <span className="sr-only">{t('Show the receipt full size')}</span>
                  </button>
                  {extraImageUrls.length > 0 && (
                    <span className="page-badge">{t('{n} pages', { n: extraImageUrls.length + 1 })}</span>
                  )}
                </div>
                {extraImageUrls.length > 0 && (
                  // Intentionally no per-page delete/reorder control here — the
                  // only removal affordance for a multi-page receipt is the
                  // whole-receipt Remove button below. A wrong/blank page means
                  // Remove + re-pick the corrected file; scoped out rather than
                  // half-built.
                  <div className="receipt-pages">
                    {extraImageUrls.map((url, i) => (
                      <div className="receipt-page-thumb" key={url}>
                        <img src={url} alt={t('Receipt, page {n}', { n: i + 2 })} />
                        <span>{i + 2}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="preview-actions">
                  {canRotate && (
                    <button className="btn ghost small with-icon" disabled={picking} onClick={() => void rotate()}>
                      <Icon name="rotate" size={16} /> {t('Rotate')}
                    </button>
                  )}
                  <button className="btn ghost small with-icon" disabled={picking} onClick={() => cameraInput.current?.click()}>
                    <Icon name="camera" size={16} /> {t('Retake')}
                  </button>
                  <button className="btn ghost small with-icon" disabled={picking} onClick={() => fileInput.current?.click()}>
                    <Icon name="file" size={16} /> {t('Replace')}
                  </button>
                  <button className="btn ghost small with-icon" disabled={picking} onClick={removeImage}>
                    <Icon name="trash" size={16} /> {t('Remove')}
                  </button>
                </div>
              </div>
            ) : unit ? (
              <div className="mileage-panel">
                <span className="capture-icon">
                  <Icon name="car" size={32} />
                </span>
                <strong>{t('Mileage')}</strong>
                {drive && <span>{formatMileage(drive, draft.currency)}</span>}
                <button type="button" className="btn ghost small" onClick={stopMileage}>
                  {t('Add a receipt instead')}
                </button>
              </div>
            ) : (
              <div className="capture-buttons">
                <button className="capture-btn" disabled={picking} onClick={() => cameraInput.current?.click()}>
                  <span className="capture-icon">
                    <Icon name="camera" size={32} />
                  </span>
                  {t('Scan with camera')}
                </button>
                <button className="capture-btn" disabled={picking} onClick={() => fileInput.current?.click()}>
                  <span className="capture-icon">
                    <Icon name="file" size={32} />
                  </span>
                  {t('Choose photo or PDF')}
                </button>
                <button type="button" className="capture-btn wide" disabled={picking} onClick={onPasteEmail}>
                  <span className="capture-icon">
                    <Icon name="mail" size={22} />
                  </span>
                  {t('Paste an email')}
                </button>
                <button type="button" className="capture-btn wide" disabled={picking} onClick={startMileage}>
                  <span className="capture-icon">
                    <Icon name="car" size={22} />
                  </span>
                  {t('Mileage')}
                </button>
              </div>
            )}

            {/* role="status" on each state of the scan banner: what the OCR pass
                is doing, and what it found, is otherwise reported only by the
                banner appearing on screen. It's a status rather than an alert
                because none of it interrupts anything — the fields it fills in are
                right below, and every one of them can still be edited by hand. */}
            {picking && scanState !== 'scanning' && (
              <div className="scan-banner" role="status">
                <div className="spinner" />
                {t('Processing file…')}
              </div>
            )}
            {scanState === 'scanning' && (
              <div className="scan-banner" role="status">
                <div className="spinner" />
                {gettingReader ? t('Getting ready to read receipts. The first time can take a minute…') : t('Reading receipt… {percent}%', { percent: scanPct })}
              </div>
            )}
            {scanState === 'done' && (
              <div className="scan-banner success" role="status">
                {t(
                  readFromText === 'email'
                    ? 'Details read from the email. Check them below.'
                    : readFromText === 'pdf'
                      ? 'Details read from the PDF. Check them below.'
                      : 'Receipt read. Check the details below.',
                )}
              </div>
            )}
            {scanState === 'no-amount' && (
              <div className="scan-banner warn" role="status">
                {readFromText === 'email'
                  ? t('No amount found in the email. Enter it below.')
                  : canRotate
                    ? t('No amount found. If the photo is sideways, tap Rotate. Otherwise enter the amount below.')
                    : t('No amount found. Check that the photo is upright and in focus, or enter the amount below.')}
              </div>
            )}
            {scanState === 'failed' && (
              <div className="scan-banner warn" role="status">
                {canRotate
                  ? t("Couldn't read the receipt. If the photo is sideways, tap Rotate. Otherwise enter the details below.")
                  : t("Couldn't read the receipt. Enter the details below.")}
              </div>
            )}
            {scanState === 'no-reader' && (
              <div className="scan-banner warn" role="status">
                <span>
                  {t("The part of the app that reads receipts hasn't downloaded yet. Connect to the internet and try again, or enter the details below.")}
                </span>
                <button
                  type="button"
                  className="btn ghost small"
                  onClick={() => capturedRef.current && void scanDetails(capturedRef.current)}
                >
                  {t('Try again')}
                </button>
              </div>
            )}
            {captureError && (
              <div className="scan-banner warn" role="alert">{captureError}</div>
            )}
          </div>

          <div className="editor-fields">
            {saveError && (
              <div className="scan-banner warn" role="alert" ref={saveErrorBox}>{saveError}</div>
            )}

            {/* The figures the scan fills in come first, in the order they are
                checked against the receipt: what was paid, when, and where. */}
            <div className="field-grid">
              {showReportPicker && (
                <label className="field span-2">
                  <span>{t('Report')}</span>
                  <select
                    value={reportChoice || NEW_REPORT}
                    onChange={(e) => {
                      reportTouchedRef.current = true
                      setDirty(true)
                      noteEdit()
                      setReportChoice(e.target.value)
                    }}
                  >
                    {reportOptions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                    <option value={NEW_REPORT}>{t('New report')}</option>
                  </select>
                </label>
              )}
              {unit ? (
                <>
                  <label className="field">
                    <span>{t('Distance')}</span>
                    <input
                      ref={distanceInput}
                      type="number"
                      inputMode="decimal"
                      step="any"
                      min="0"
                      placeholder="0"
                      aria-invalid={invalid?.field === 'distance' || undefined}
                      aria-describedby={invalid?.field === 'distance' ? errorId : undefined}
                      value={draft.distance}
                      onChange={(e) => set({ distance: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>{t('Measured in')}</span>
                    <select
                      value={unit}
                      onChange={(e) => {
                        const next = e.target.value as Mileage['unit']
                        set({ distanceUnit: next })
                        setDraft((d) => ({ ...d, ...rateFor(next) }))
                      }}
                    >
                      <option value="mi">{t('Miles')}</option>
                      <option value="km">{t('Kilometers')}</option>
                    </select>
                  </label>
                  {problemWith('distance')}
                  <label className="field">
                    <span>{unit === 'mi' ? t('Rate per mile') : t('Rate per kilometer')}</span>
                    <input
                      ref={rateInput}
                      type="number"
                      inputMode="decimal"
                      step="any"
                      min="0"
                      placeholder="0.00"
                      aria-invalid={invalid?.field === 'rate' || undefined}
                      aria-describedby={invalid?.field === 'rate' ? `${errorId} ${rateHintId}` : rateHintId}
                      value={draft.rate}
                      onChange={(e) => set({ rate: e.target.value })}
                    />
                  </label>
                </>
              ) : (
                <label className="field">
                  <span>{t('Amount')}</span>
                  <input
                    ref={amountInput}
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    aria-invalid={invalid?.field === 'amount' || undefined}
                    aria-describedby={invalid?.field === 'amount' ? errorId : undefined}
                    value={draft.amount}
                    onChange={(e) => set({ amount: e.target.value })}
                  />
                </label>
              )}
              <label className="field">
                <span>{t('Currency')}</span>
                <input
                  ref={currencyInput}
                  maxLength={3}
                  placeholder={home}
                  autoCapitalize="characters"
                  aria-invalid={invalid?.field === 'currency' || undefined}
                  aria-describedby={invalid?.field === 'currency' ? errorId : undefined}
                  value={draft.currency}
                  onChange={(e) => set({ currency: e.target.value.toUpperCase() })}
                />
              </label>
              {problemWith('amount', 'rate', 'currency')}
              {recentCurrencies.length > 1 && (
                // One tap for a code used before, so a trip abroad doesn't
                // need it typed. Shown only once more than one is in use.
                <div className="currency-chips" role="group" aria-label={t('Recent currencies')}>
                  {recentCurrencies.map((code) => (
                    <button
                      key={code}
                      type="button"
                      className="currency-chip"
                      aria-pressed={draft.currency.trim().toUpperCase() === code}
                      onClick={() => set({ currency: code })}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              )}
              {unit && (
                <>
                  {/* Under both fields: inside the rate's own, it pushed the two out of line. */}
                  <small id={rateHintId} className="field-hint span-2">
                    {t('The rate your company pays.')}
                  </small>
                  <label className="field span-2">
                    <span>{t('Amount')}</span>
                    <input readOnly value={driveAmount === null ? '' : formatMoney(driveAmount, draft.currency)} />
                  </label>
                </>
              )}
              {askCurrency && (
                <p className="scan-question" role="status">
                  {t("Couldn't tell the currency from this receipt. Check that it's right.")}
                </p>
              )}
              {paidAbroad && (
                <div className="field span-2">
                  <label htmlFor={chargeId}>
                    <span>{t('Card charge in {currency} (optional)', { currency: home })}</span>
                  </label>
                  <input
                    id={chargeId}
                    ref={chargeInput}
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    placeholder={t('From your card statement')}
                    aria-invalid={invalid?.field === 'charge' || undefined}
                    aria-describedby={invalid?.field === 'charge' ? `${errorId} ${chargeHintId}` : chargeHintId}
                    value={chargeDraft}
                    onChange={(e) =>
                      set(home === 'USD' ? { chargedUsd: e.target.value } : { homeCharge: e.target.value, homeChargeIn: home })
                    }
                  />
                  <small id={chargeHintId} className="field-hint">
                    {t("Used for this expense instead of the report's exchange rate.")}
                  </small>
                </div>
              )}
              {problemWith('charge')}
              <label className="field">
                <span>{t('Date')}</span>
                <input
                  ref={dateInput}
                  type="date"
                  aria-invalid={invalid?.field === 'date' || undefined}
                  aria-describedby={invalid?.field === 'date' ? errorId : undefined}
                  value={draft.date}
                  onChange={(e) => set({ date: e.target.value })}
                />
              </label>
              <label className="field">
                <span>{t('Time (optional)')}</span>
                <input
                  ref={timeInput}
                  type="time"
                  aria-invalid={invalid?.field === 'time' || undefined}
                  aria-describedby={invalid?.field === 'time' ? errorId : undefined}
                  value={draft.time}
                  onChange={(e) => set({ time: e.target.value })}
                />
              </label>
              {problemWith('date', 'time')}
              {askDate && (
                <div className="scan-question" role="group" aria-labelledby={dateQuestionId}>
                  <span id={dateQuestionId}>{t('The day and month could be either way round. Which is it?')}</span>
                  <div className="currency-chips">
                    {dateChoices.map((date) => (
                      <button
                        key={date}
                        type="button"
                        className="currency-chip"
                        aria-pressed={draft.date === date}
                        onClick={() => chooseDate(date)}
                      >
                        {formatDate(date)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {(!unit || !!draft.merchant || !!existing?.merchant) && (
                <label className="field span-2">
                  <span>{t('Merchant')}</span>
                  <input
                    maxLength={MAX_FIELD_LENGTH}
                    placeholder={t("e.g. Joe's Diner")}
                    value={draft.merchant}
                    onChange={(e) => set({ merchant: e.target.value })}
                  />
                </label>
              )}
              <label className="field span-2">
                <span>{t('Category')}</span>
                <select value={draft.category} onChange={(e) => set({ category: e.target.value })}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t(c)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field span-2">
                <span>{t('Title')}</span>
                <input
                  ref={titleInput}
                  maxLength={MAX_FIELD_LENGTH}
                  placeholder={unit ? t('e.g. Home to the airport') : t('e.g. Team lunch')}
                  aria-invalid={invalid?.field === 'title' || undefined}
                  aria-describedby={invalid?.field === 'title' ? errorId : undefined}
                  value={draft.title}
                  onChange={(e) => set({ title: e.target.value })}
                />
              </label>
              {problemWith('title')}
            </div>

            {ownBill && (
              <p className="field-hint">
                {t('This was split off "{name}". If you change or delete it, check the amount there too.', {
                  name: ownBill.title || ownBill.merchant,
                })}
              </p>
            )}
            {existing && splitBefore.length > 0 && (
              <p className="field-hint">
                {t('{amount} of this bill is already split into other expenses.', {
                  amount: formatTotal(splitBefore),
                })}
              </p>
            )}
            {canSplit && (
              <div className="bill-items" ref={itemsBox}>
                {items.length === 0 ? (
                  <p className="field-hint">
                    {t('Is there food or anything else on this bill? Split it, and each item becomes its own expense with the same receipt.')}
                  </p>
                ) : (
                  items.map((item, i) => (
                    <div className="field-grid bill-item" role="group" aria-label={t('Item {n}', { n: i + 1 })} key={item.key}>
                      <label className="field">
                        <span>{t('Amount')}</span>
                        <input
                          type="number"
                          inputMode="decimal"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          aria-describedby={invalid?.field === 'items' ? errorId : undefined}
                          value={item.amount}
                          onChange={(e) => setItem(item.key, { amount: e.target.value })}
                        />
                      </label>
                      <label className="field">
                        <span>{t('Date')}</span>
                        <input type="date" value={item.date} onChange={(e) => setItem(item.key, { date: e.target.value })} />
                      </label>
                      <label className="field span-2">
                        <span>{t('Title')}</span>
                        <input
                          maxLength={MAX_FIELD_LENGTH}
                          placeholder={draft.merchant}
                          value={item.title}
                          onChange={(e) => setItem(item.key, { title: e.target.value })}
                        />
                      </label>
                      <label className="field">
                        <span>{t('Category')}</span>
                        <select value={item.category} onChange={(e) => setItem(item.key, { category: e.target.value })}>
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {t(c)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button
                        type="button"
                        className="btn ghost small with-icon"
                        onClick={() => changeItems(items.filter((other) => other.key !== item.key))}
                      >
                        <Icon name="trash" size={16} /> {t('Remove')}
                      </button>
                    </div>
                  ))
                )}
                {problemWith('items')}
                {items.length > 0 && leftOnBill > 0 && (
                  <p className="bill-left" role="status">
                    {t('{amount} stays on this expense.', { amount: formatMoney(leftOnBill, itemCurrency) })}
                  </p>
                )}
                <button type="button" className="btn ghost small" onClick={addItem}>
                  {items.length === 0 ? t('Split this bill') : t('Add another item')}
                </button>
              </div>
            )}

            <details
              className="more-details"
              ref={moreDetails}
              open={moreOpen}
              onToggle={(e) => setMoreOpen(e.currentTarget.open)}
            >
              <summary>
                {t('More details')} <Icon name="chevron-down" size={18} />
              </summary>
              <div className="field-grid">
                <label className="field span-2">
                  <span>{t('Personal amount (you repay)')}</span>
                  <input
                    ref={personalAmountInput}
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    max={(unit ? driveAmount : draft.amount) || undefined}
                    placeholder="0.00"
                    aria-invalid={invalid?.field === 'personalAmount' || undefined}
                    aria-describedby={invalid?.field === 'personalAmount' ? errorId : undefined}
                    value={draft.personalAmount}
                    onChange={(e) => set({ personalAmount: e.target.value })}
                  />
                </label>
                {problemWith('personalAmount')}
                <label className="field span-2">
                  <span>{t('Notes')}</span>
                  <textarea
                    rows={3}
                    maxLength={MAX_FIELD_LENGTH}
                    placeholder={t('Optional details for the report')}
                    value={draft.notes}
                    onChange={(e) => set({ notes: e.target.value })}
                  />
                </label>
              </div>
            </details>

            {/* Within reach of a thumb, unlike the Save in the bar. */}
            <div className="editor-actions">
              <button
                type="button"
                className="btn primary"
                onClick={() => void save()}
                disabled={saving || picking}
              >
                {t('Save expense')}
              </button>
              {!expenseId && onSavedScanNext && (
                <button
                  type="button"
                  className="btn ghost with-icon"
                  onClick={() => void save('scan-next')}
                  disabled={saving || picking}
                >
                  <Icon name="camera" size={16} /> {t('Save and scan next')}
                </button>
              )}
              {existing && onDeleted && (
                <button type="button" className="btn ghost danger-btn with-icon" onClick={() => void remove()}>
                  <Icon name="trash" size={16} /> {t('Delete expense')}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {zoomed && imageUrl && (
        <div className="receipt-zoom-backdrop" onClick={() => setZoomed(false)}>
          <div
            ref={zoomRef}
            className="receipt-zoom"
            role="dialog"
            aria-modal="true"
            aria-label={t('Receipt, full size')}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="icon-btn receipt-zoom-close" aria-label={t('Close')} onClick={() => setZoomed(false)}>
              <Icon name="close" />
            </button>
            {/* Scrolls both ways, and the page's own pinch zoom works on it. */}
            <div className="receipt-zoom-pages">
              {[imageUrl, ...extraImageUrls].map((url, i) => (
                <img key={url} src={url} alt={t('Receipt, page {n}', { n: i + 1 })} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
