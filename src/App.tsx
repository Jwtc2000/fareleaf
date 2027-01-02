import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import ReportList from './components/ReportList'
import ReportView from './components/ReportView'
import ExpenseEditor, { type SavedTo } from './components/ExpenseEditor'
import EntryScreen from './components/EntryScreen'
import TripSummary from './components/TripSummary'
import IncludedScreen from './components/IncludedScreen'
import { ArticleScreen, HelpScreen, NewsScreen } from './components/HelpScreens'
import ImportScreen from './components/ImportScreen'
import UndoToast, { UNDO_MS, type Toast } from './components/UndoToast'
import { prefersReducedMotion } from './hooks/usePresence'
import { closeTopLayer, onLayerOpened, openLayers } from './layers'
import { useBatch } from './hooks/useBatch'
import { useArrivals, type Arrival } from './hooks/useArrivals'
import PasteSheet from './components/PasteSheet'
import { isEmailReceipt, receiptFiles, RECEIPT_FILES } from './emailReceipt'
import { deleteExpense, deleteReport, listExpenses, restoreSnapshot, snapshotExpense, snapshotReport, type Snapshot } from './db'
import { DEPTH, hashForView, parentView, sameView, viewFromHash, type View } from './navigation'
import { rememberScroll, restoreScroll, scrollToTop } from './scroller'
import { confirmDiscard, hasUnsavedWork, isDiscardConfirmed } from './unsavedWork'
import { t, tn, useLanguage } from './i18n'

export type { View } from './navigation'

type StartViewTransition = (update: () => void) => { finished: Promise<void>; ready?: Promise<void> }
let latestTransition: { finished: Promise<void> } | null = null

/** What the app keeps in each history entry it makes: its place in the app's own stack. */
interface EntryState {
  rxIndex: number
  /**
   * Set on an entry made for something opened over the screen, such as a menu:
   * how many were open. It stays behind when that is closed by its own button,
   * and the next screen opened takes its place.
   */
  layer?: number
}

const layerOf = (state: unknown) => (state as EntryState | null)?.layer ?? 0

const STOP_MESSAGE = 'Stop adding receipts? The ones already read stay in the app.'
const DISCARD_MESSAGE = 'Discard this expense? Your typed details and photo will be lost.'

function urlFor(view: View): string {
  return `${window.location.pathname}${window.location.search}${hashForView(view)}`
}

/**
 * The screens leading to one opened straight from its address, so Back from
 * a reloaded expense goes to its report and then home, as it would have.
 */
function stackFor(view: View): View[] {
  const stack: View[] = [view]
  for (let v = view; v.name !== 'reports'; ) {
    v = parentView(v)
    stack.unshift(v)
  }
  return stack
}

export default function App() {
  useLanguage()
  const [view, setViewState] = useState<View>(() => viewFromHash(window.location.hash))
  const viewRef = useRef(view)
  // Whether the screen showing was come back to; null for the first one.
  const cameBack = useRef<boolean | null>(null)
  const address = hashForView(view)
  useLayoutEffect(() => {
    if (cameBack.current !== null) restoreScroll(address, cameBack.current)
  }, [address])
  // The app's own picture of the history entries it made, and which is current.
  const entries = useRef<View[]>([])
  const index = useRef(0)
  const [toast, setToast] = useState<Toast | null>(null)
  // Bumped when an Undo puts records back, so the screen showing reads them again.
  const [dataVersion, setDataVersion] = useState(0)
  // A new editor is a new component: "Save and scan next" opens a fresh one.
  const [editorKey, setEditorKey] = useState(0)
  // A receipt picked from the camera before its editor was showing, and the
  // editor it is for.
  const [pending, setPending] = useState<{ file: File; forKey: number } | null>(null)
  // The editor that brings back a receipt not saved yet: the one the app was
  // reloaded on, or one opened from the home screen's reminder.
  const [resume, setResume] = useState<{ forKey: number; id?: string } | null>(() =>
    view.name === 'expense' && !view.expenseId ? { forKey: 0 } : null,
  )
  // The search a result was opened from, for the home screen or the report to come back to.
  // Let go once it is showing again, so that a later visit starts without it.
  const [keptSearch, setKeptSearch] = useState({ screen: '', text: '' })
  const searchScreen = view.name === 'reports' ? 'reports' : view.name === 'report' ? view.reportId : ''
  useEffect(() => {
    if (searchScreen) setKeptSearch({ screen: '', text: '' })
  }, [searchScreen])
  const searchToRestore = keptSearch.screen === searchScreen ? keptSearch.text : ''
  const scanInput = useRef<HTMLInputElement>(null)
  const scanForKey = useRef(0)
  // Many receipts picked together, and the report they were picked for, if any.
  const manyInput = useRef<HTMLInputElement>(null)
  const pasteFileInput = useRef<HTMLInputElement>(null)
  const manyFor = useRef<string | undefined>(undefined)
  const batch = useBatch()
  const batchRef = useRef(batch)
  batchRef.current = batch

  // Screens change through the browser's View Transitions where it has them:
  // the old screen and the new one are snapshots the browser animates, so the
  // header stays put while the content slides (see ::view-transition in
  // styles.css). Without it, or with reduced motion asked for, the screen
  // swaps at once as it always has.
  const show = useCallback((next: View, afterUpdate?: () => void) => {
    const previous = viewRef.current
    viewRef.current = next
    if (!sameView(previous, next)) {
      rememberScroll(hashForView(previous))
      cameBack.current = DEPTH[next.name] < DEPTH[previous.name]
    }
    const apply = () => {
      setViewState(next)
      afterUpdate?.()
    }
    const start = (document as Document & { startViewTransition?: StartViewTransition }).startViewTransition
    if (!start || prefersReducedMotion() || sameView(previous, next)) {
      apply()
      return
    }
    const root = document.documentElement
    root.dataset.nav = DEPTH[next.name] < DEPTH[previous.name] ? 'back' : 'forward'
    const transition = start.call(document, () => flushSync(apply))
    latestTransition = transition
    // Skipping a slide rejects its `ready`. The screen still changes, so it is
    // not an error; unhandled, it raised the "your last change may not have
    // been saved" notice after two quick taps.
    transition.ready?.catch(() => {})
    // A second tap before the first slide ends skips the first; only the
    // latest one may clear the direction it set.
    void transition.finished.finally(() => {
      if (latestTransition === transition) delete root.dataset.nav
    })
  }, [])

  // The entries for the screen the app opened on, home first.
  useEffect(() => {
    const saved = window.history.state as EntryState | null
    if (saved && typeof saved.rxIndex === 'number') {
      // A reload (an update, or the browser's own): the entries before and
      // after this one are already in the history. Pushing home and its
      // children again put a copy of them on top at every reload, so Back
      // had to be pressed once more for each. Their screens are read back
      // from their addresses when Back or Forward reaches them.
      entries.current = []
      entries.current[saved.rxIndex] = viewRef.current
      index.current = saved.rxIndex
      return
    }
    const stack = stackFor(viewRef.current)
    entries.current = stack
    index.current = stack.length - 1
    stack.forEach((v, i) => {
      const state: EntryState = { rxIndex: i }
      if (i === 0) window.history.replaceState(state, '', urlFor(v))
      else window.history.pushState(state, '', urlFor(v))
    })
  }, [])

  // Something opened over the screen gets an entry of its own, for Back to use up.
  const pushLayer = useCallback((depth: number) => {
    if (layerOf(window.history.state) >= depth) return
    index.current += 1
    entries.current = [...entries.current.slice(0, index.current), viewRef.current]
    const state: EntryState = { rxIndex: index.current, layer: depth }
    window.history.pushState(state, '', urlFor(viewRef.current))
  }, [])
  useEffect(() => onLayerOpened(pushLayer), [pushLayer])

  // What to do once the history is back at the screen's own entry.
  const atScreenEntry = useRef<(() => void) | null>(null)
  /** Run `then` from this screen's own entry, leaving any made for its menus. */
  const fromScreenEntry = useCallback((then: () => void) => {
    const layer = layerOf(window.history.state)
    if (layer === 0) {
      then()
      return
    }
    atScreenEntry.current = then
    window.history.go(-layer)
  }, [])
  /** The screen before this one in the history. */
  const viewBefore = () => entries.current[index.current - layerOf(window.history.state) - 1] as View | undefined

  /**
   * Whether the screen showing may be left. An expense with unsaved changes
   * asks first, as the editor's own Back button does, and so does leaving
   * receipts still being read.
   */
  const mayLeave = useCallback(() => {
    if (viewRef.current.name === 'import' && batchRef.current.state?.running) {
      if (!window.confirm(t(STOP_MESSAGE))) return false
      batchRef.current.stop()
      return true
    }
    if (viewRef.current.name !== 'expense' || !hasUnsavedWork() || isDiscardConfirmed()) return true
    if (!window.confirm(t(DISCARD_MESSAGE))) return false
    confirmDiscard()
    return true
  }, [])

  // Back and Forward, from the browser or the system.
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const state = event.state as EntryState | null
      const current = viewRef.current
      const then = atScreenEntry.current
      if (then && state) {
        atScreenEntry.current = null
        index.current = state.rxIndex
        then()
        return
      }
      const wentBack = !!state && state.rxIndex < index.current
      let nextIndex: number
      let next: View
      if (state && typeof state.rxIndex === 'number' && entries.current[state.rxIndex]) {
        nextIndex = state.rxIndex
        next = entries.current[nextIndex]
      } else if (state && typeof state.rxIndex === 'number') {
        // An entry made before a reload: its screen is in its address.
        nextIndex = state.rxIndex
        next = viewFromHash(window.location.hash)
        entries.current[nextIndex] = next
      } else {
        // An address typed or pasted into the bar: a new entry after this one.
        nextIndex = index.current + 1
        next = viewFromHash(window.location.hash)
        entries.current = [...entries.current.slice(0, nextIndex), next]
        window.history.replaceState({ rxIndex: nextIndex } satisfies EntryState, '', urlFor(next))
      }
      if (wentBack && sameView(current, next)) {
        index.current = nextIndex
        const layer = layerOf(state)
        if (openLayers() > layer) {
          flushSync(closeTopLayer)
          // It stayed, so the next Back is for it as well.
          if (openLayers() > layer) pushLayer(openLayers())
        } else {
          // Only an entry left over from a menu already closed: go on to the
          // screen before, or this Back would seem to do nothing.
          window.history.back()
        }
        return
      }
      // Staying puts this screen back on top of the history.
      if (!sameView(current, next) && !mayLeave()) {
        index.current = nextIndex + 1
        entries.current = [...entries.current.slice(0, index.current), current]
        window.history.pushState({ rxIndex: index.current } satisfies EntryState, '', urlFor(current))
        return
      }
      // Menu fields and the report's name save when they lose focus, and
      // removing a field from the page does not count as that: what was typed
      // was dropped. Leave the field first, as a tap on the app's Back does.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
      index.current = nextIndex
      show(next)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [show, mayLeave, pushLayer])

  /** Open a screen one level in, as a new history entry. */
  const go = useCallback(
    (next: View) => {
      // A second tap before the first has changed the screen: one entry, or
      // Back would seem to do nothing the first time.
      if (sameView(viewRef.current, next)) return
      // In place of an entry left over from a menu, or after this screen's own.
      const over = layerOf(window.history.state) > 0
      if (!over) index.current += 1
      entries.current = [...entries.current.slice(0, index.current), next]
      const state: EntryState = { rxIndex: index.current }
      if (over) window.history.replaceState(state, '', urlFor(next))
      else window.history.pushState(state, '', urlFor(next))
      show(next)
    },
    [show],
  )

  /**
   * Come back out to `target` (by default the screen above this one). When the
   * entry before this one is that screen, it is the browser's own Back, so the
   * history stays as the person would expect; otherwise this entry becomes it.
   */
  const up = useCallback(
    (target?: View) => {
      const to = target ?? parentView(viewRef.current)
      const before = viewBefore()
      if (before && sameView(before, to)) {
        // Already answered by the screen that asked to leave.
        confirmDiscard()
        const layer = layerOf(window.history.state)
        if (layer) window.history.go(-1 - layer)
        else window.history.back()
        return
      }
      fromScreenEntry(() => {
        entries.current[index.current] = to
        window.history.replaceState({ rxIndex: index.current } satisfies EntryState, '', urlFor(to))
        show(to)
      })
    },
    [show, fromScreenEntry],
  )

  /** Leave an expense: back to the list of receipts just added, or the trip summary, when it was opened from there. */
  const leaveExpense = (target?: View) => {
    const before = viewBefore()
    up(before?.name === 'import' || before?.name === 'summary' ? before : target)
  }

  /** Swap this screen for another without a history entry of its own. */
  const replace = useCallback(
    (next: View, afterUpdate?: () => void) => {
      fromScreenEntry(() => {
        entries.current[index.current] = next
        window.history.replaceState({ rxIndex: index.current } satisfies EntryState, '', urlFor(next))
        show(next, afterUpdate)
      })
    },
    [show, fromScreenEntry],
  )

  /**
   * A fresh editor. A receipt still waiting for an editor that never opened is
   * let go: matched by its number alone, it was attached to whichever expense
   * was opened next, in place of that expense's own photo.
   */
  const freshEditor = () => {
    setPending(null)
    setEditorKey((k) => k + 1)
  }

  /**
   * Open the camera for a receipt. Called straight from a tap, because a
   * browser opens a file picker only in answer to one; the picked file goes
   * to the editor that is showing when it arrives (see `pending`).
   */
  const openCamera = useCallback((forKey: number) => {
    scanForKey.current = forKey
    scanInput.current?.click()
  }, [])

  const notify = useCallback((next: Toast) => setToast({ ...next, id: Date.now() }), [])
  // "Added to Denver · Open" has nothing left to offer once Denver is open.
  const openId = view.name === 'report' ? view.reportId : undefined
  useEffect(() => {
    if (openId) setToast((current) => (current?.reportId === openId ? null : current))
  }, [openId])
  /** A toast whose action is an Undo: once it has run, the screen reloads its records. */
  const notifyUndo = useCallback(
    (message: string, undo: () => Promise<void>) =>
      notify({
        message,
        ms: UNDO_MS,
        action: {
          label: t('Undo'),
          run: async () => {
            await undo()
            setDataVersion((v) => v + 1)
          },
        },
      }),
    [notify],
  )

  /** The saved expense gives way to a new one, for the next receipt. */
  const nextReceipt = (reportId: string | undefined, savedTo: SavedTo) => {
    const key = editorKey + 1
    replace({ name: 'expense', reportId: reportId ? savedTo.id : undefined }, () => {
      setEditorKey(key)
      // Often the same address, so nothing else brings the new photo into view.
      scrollToTop()
    })
    notify({ message: t('Saved to {report}. Ready for the next receipt.', { report: savedTo.name }), reportId: savedTo.id })
  }
  // A receipt taken with "Save and scan next" while the save itself failed. It
  // waits for this expense to be saved, and then has the next editor.
  const nextIsWaiting = pending !== null && pending.forKey === editorKey + 1

  /** The toast's Open: it can still be showing over the next receipt. */
  const openReport = (reportId: string) => {
    if (!mayLeave()) return
    const report: View = { name: 'report', reportId }
    if (viewRef.current.name === 'expense') replace(report)
    else go(report)
  }

  /** The report a scan was started in, or none for one from the home screen. */
  const scanFor = useRef<string | undefined>(undefined)
  const startScan = (reportId?: string) => {
    scanFor.current = reportId
    openCamera(editorKey + 1)
  }

  const onScanPicked = (file: File | undefined) => {
    if (!file) return
    const forKey = scanForKey.current
    setPending({ file, forKey })
    // From the home screen or a report, the editor opens once there is a
    // receipt to put in it; cancelling the camera leaves the screen as it was.
    if (viewRef.current.name !== 'expense') {
      setEditorKey(forKey)
      go({ name: 'expense', reportId: scanFor.current })
    }
  }

  /** Choose many photos or files, for one report or (from home) to file by date. */
  const openMany = (reportId?: string) => {
    manyFor.current = reportId
    manyInput.current?.click()
  }

  /** Add receipts to one report, or (from home) each to the one its date belongs in. */
  const addFiles = (files: File[], reportId?: string) => {
    if (files.length === 0) return
    if (files.length === 1) {
      // One is reviewed before it is saved, like any other scan.
      const key = editorKey + 1
      setPending({ file: files[0], forKey: key })
      setEditorKey(key)
      go({ name: 'expense', reportId })
      return
    }
    // "Added to Denver · Open" belongs to the receipt before these. An Undo stays.
    setToast((current) => (current?.reportId ? null : current))
    batch.start(files, reportId)
    go({ name: 'import' })
  }

  const onManyPicked = (files: File[]) => {
    const reportId = manyFor.current
    setPasteOpen(false)
    // An email may only carry its receipts, which are then added in its place.
    if (files.some(isEmailReceipt)) void receiptFiles(files).then((receipts) => addFilesRef.current(receipts, reportId))
    else addFiles(files, reportId)
  }

  // ---- Receipts pasted, or dropped onto the page ----
  const [pasteOpen, setPasteOpen] = useState(false)
  const [pasteProblem, setPasteProblem] = useState<string | null>(null)
  const openPaste = () => {
    setPasteProblem(null)
    setPasteOpen(true)
  }

  const onArrival = async (arrival: Arrival) => {
    if ('problem' in arrival) {
      const message =
        arrival.problem === 'no-amount'
          ? t("There's no amount in what you pasted. Copy the whole email and paste it again. If the receipt is attached to it, save the attachment and add that.")
          : t("Your mail app didn't hand over the email. Copy its text and paste it here, or save the email first and add the file.")
      if (pasteOpen) setPasteProblem(message)
      else notify({ message })
      return
    }
    const on = viewRef.current
    if (on.name === 'import' && batch.state?.running) {
      notify({ message: t('Wait until these receipts are read, then add more.') })
      return
    }
    const receipts = await receiptFiles(arrival.files)
    setPasteOpen(false)
    if (on.name !== 'expense') {
      addFilesRef.current(receipts, on.name === 'report' || on.name === 'entry' || on.name === 'summary' ? on.reportId : undefined)
    } else if (receipts.length === 1) {
      setPending({ file: receipts[0], forKey: editorKey })
    } else {
      notify({ message: t('One receipt at a time here. To add several, go back and use Add many.') })
    }
  }
  // After a file has been read, the screens may have moved on.
  const addFilesRef = useRef(addFiles)
  addFilesRef.current = addFiles
  const appRef = useRef<HTMLDivElement>(null)
  const dragging = useArrivals({
    // main.tsx makes the app inert while the terms are waiting for an answer.
    enabled: () => !appRef.current?.closest('[inert]') && openLayers() <= (pasteOpen ? 1 : 0),
    onArrival: (arrival) => void onArrival(arrival),
  })

  /** Take out what a batch added, with the report made for it if that leaves it empty. */
  // The receipts being taken out, or just taken out. A second tap found them
  // gone, and its empty Undo replaced the first one's.
  const removing = useRef<string[]>([])
  const undoBatch = async (expenseIds: string[]) => {
    if (expenseIds.some((id) => removing.current.includes(id))) return
    removing.current = expenseIds
    const taken: Snapshot[] = []
    try {
      for (const id of expenseIds) {
        taken.push(await snapshotExpense(id))
        await deleteExpense(id)
      }
      const made = batch.state?.madeReportId
      if (made && (await listExpenses(made)).length === 0) {
        taken.push(await snapshotReport(made))
        await deleteReport(made)
      }
    } catch (err) {
      removing.current = []
      throw err
    }
    up(batch.state?.reportId ? { name: 'report', reportId: batch.state.reportId } : { name: 'reports' })
    notifyUndo(tn(expenseIds.length, 'Removed {n} receipt', 'Removed {n} receipts'), async () => {
      await restoreSnapshot({
        reports: taken.flatMap((s) => s.reports),
        expenses: taken.flatMap((s) => s.expenses),
        images: taken.flatMap((s) => s.images),
      })
      removing.current = []
    })
  }

  return (
    <div className="app" ref={appRef}>
      {/* First in the page, though drawn at the foot of it, so that a keyboard
          reaches its Undo from the top rather than after every receipt. */}
      {toast && <UndoToast toast={toast} onClose={() => setToast(null)} />}
      <input
        ref={manyInput}
        type="file"
        accept={RECEIPT_FILES}
        multiple
        hidden
        data-testid="many-input"
        onChange={(e) => {
          // Copied out first: clearing the field empties its list.
          const files = Array.from(e.target.files ?? [])
          e.target.value = ''
          onManyPicked(files)
        }}
      />
      {/* For the expense that is open, from the sheet for pasting an email. */}
      <input
        ref={pasteFileInput}
        type="file"
        accept={RECEIPT_FILES}
        hidden
        onChange={(e) => {
          const files = Array.from(e.target.files ?? [])
          e.target.value = ''
          if (files.length > 0) void onArrival({ files })
        }}
      />
      <input
        ref={scanInput}
        type="file"
        accept="image/*,application/pdf"
        capture="environment"
        hidden
        data-testid="scan-input"
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          onScanPicked(file)
        }}
      />
      {view.name === 'reports' && (
        <ReportList
          dataVersion={dataVersion}
          initialSearch={searchToRestore}
          onOpenReport={(reportId) => go({ name: 'report', reportId })}
          onEditExpense={(reportId, expenseId, search) => {
            setKeptSearch({ screen: 'reports', text: search })
            freshEditor()
            go({ name: 'expense', reportId, expenseId })
          }}
          onContinueDraft={(id, reportId) => {
            freshEditor()
            setResume({ forKey: editorKey + 1, id })
            go({ name: 'expense', reportId })
          }}
          onScan={() => startScan()}
          onAddMany={() => openMany()}
          onPasteEmail={openPaste}
          onIncluded={() => go({ name: 'included' })}
          onHelp={() => go({ name: 'help' })}
          onNews={() => go({ name: 'news' })}
        />
      )}
      {view.name === 'included' && <IncludedScreen onBack={() => up()} />}
      {view.name === 'help' && (
        <HelpScreen onBack={() => up()} onOpenArticle={(articleId) => go({ name: 'article', articleId })} onNews={() => go({ name: 'news' })} />
      )}
      {view.name === 'news' && (
        <NewsScreen
          // Opened from the menu or from Help, and goes back to whichever it was.
          onBack={() => up(viewBefore()?.name === 'reports' ? { name: 'reports' } : undefined)}
          onOpenArticle={(articleId) => go({ name: 'article', articleId })}
        />
      )}
      {view.name === 'article' && (
        <ArticleScreen id={view.articleId} onBack={() => up(viewBefore()?.name === 'news' ? { name: 'news' } : undefined)} />
      )}
      {view.name === 'import' && batch.state && (
        <ImportScreen
          batch={batch.state}
          onBack={() =>
            up(batch.state?.reportId ? { name: 'report', reportId: batch.state.reportId } : { name: 'reports' })
          }
          onStop={batch.stop}
          onResume={batch.resume}
          onOpenReport={(reportId) => up({ name: 'report', reportId })}
          onOpenExpense={(reportId, expenseId) => {
            batch.markSeen(expenseId)
            freshEditor()
            go({ name: 'expense', reportId, expenseId })
          }}
          onUndo={(ids) => void undoBatch(ids)}
        />
      )}
      {view.name === 'report' && (
        <ReportView
          key={`${view.reportId}:${dataVersion}`}
          reportId={view.reportId}
          onBack={() => up({ name: 'reports' })}
          onAddExpense={() => {
            freshEditor()
            go({ name: 'expense', reportId: view.reportId })
          }}
          onScan={() => startScan(view.reportId)}
          onAddMany={() => openMany(view.reportId)}
          onExport={() => go({ name: 'summary', reportId: view.reportId })}
          initialSearch={searchToRestore}
          onEditExpense={(expenseId, search) => {
            setKeptSearch({ screen: view.reportId, text: search })
            freshEditor()
            go({ name: 'expense', reportId: view.reportId, expenseId })
          }}
          onDeleted={(message, undo) => {
            up({ name: 'reports' })
            notifyUndo(message, undo)
          }}
        />
      )}
      {view.name === 'entry' && (
        <EntryScreen
          key={`${view.reportId}:${dataVersion}`}
          reportId={view.reportId}
          onBack={() => {
            const before = viewBefore()
            up(before?.name === 'summary' ? before : undefined)
          }}
        />
      )}
      {view.name === 'summary' && (
        <TripSummary
          key={`${view.reportId}:${dataVersion}`}
          reportId={view.reportId}
          onBack={() => up()}
          onFinished={() => up({ name: 'reports' })}
          onCopy={() => go({ name: 'entry', reportId: view.reportId })}
          onEditExpense={(expenseId) => {
            freshEditor()
            go({ name: 'expense', reportId: view.reportId, expenseId })
          }}
        />
      )}
      {view.name === 'expense' && (
        <ExpenseEditor
          key={editorKey}
          reportId={view.reportId}
          expenseId={view.expenseId}
          initialFile={pending && pending.forKey === editorKey ? pending.file : null}
          resume={resume?.forKey === editorKey ? resume : undefined}
          onInitialFileTaken={() => setPending(null)}
          onPasteEmail={openPaste}
          onDone={(savedTo) => {
            if (savedTo && nextIsWaiting) {
              nextReceipt(view.reportId, savedTo)
              return
            }
            setPending(null)
            // An expense started from the home screen goes back there, and
            // says which report it went into.
            if (!view.reportId && savedTo) {
              up({ name: 'reports' })
              notify({
                message: t('Added to {report}', { report: savedTo.name }),
                action: { label: t('Open'), run: () => openReport(savedTo.id) },
                reportId: savedTo.id,
              })
              return
            }
            leaveExpense(savedTo ? { name: 'report', reportId: savedTo.id } : undefined)
          }}
          // The camera opens on the tap itself, while the save runs: a browser
          // opens a picker only in answer to a tap, not after an await.
          onScanNext={() => {
            if (!nextIsWaiting) openCamera(editorKey + 1)
          }}
          onSavedScanNext={(savedTo) => nextReceipt(view.reportId, savedTo)}
          onDeleted={(reportId, message, undo) => {
            leaveExpense({ name: 'report', reportId })
            notifyUndo(message, undo)
          }}
        />
      )}
      {pasteOpen && (
        <PasteSheet
          problem={pasteProblem}
          onClose={() => setPasteOpen(false)}
          onChooseFile={() => {
            if (viewRef.current.name === 'expense') pasteFileInput.current?.click()
            else openMany()
          }}
        />
      )}
      {dragging && (
        <div className="drop-hint" aria-hidden="true">
          <span>{t('Drop to add')}</span>
        </div>
      )}
    </div>
  )
}
