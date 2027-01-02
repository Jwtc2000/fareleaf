// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { resetFakeIndexedDB } from './test/idb-reset'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from './test/sampleReport'

beforeEach(() => {
  resetFakeIndexedDB()
  window.history.replaceState(null, '', '/')
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

async function renderApp() {
  const db = await import('./db')
  await db.saveReport(SAMPLE_REPORT)
  await db.saveExpenses(SAMPLE_EXPENSES)
  const { default: App } = await import('./App')
  render(<App />)
  return db
}

/**
 * Taps a button once more as soon as a delete's records are gone, before the
 * screen hears of it: where a second tap on a slow phone lands.
 */
function tapAgainOnceDeleted(button: HTMLElement, store: string) {
  const real = IDBDatabase.prototype.transaction
  const spy = vi.spyOn(IDBDatabase.prototype, 'transaction').mockImplementation(function (this: IDBDatabase, ...args) {
    const tx = real.apply(this, args as Parameters<typeof real>)
    if (args[1] === 'readwrite' && [args[0]].flat().includes(store)) {
      spy.mockRestore()
      tx.addEventListener('complete', () => fireEvent.click(button))
    }
    return tx
  })
}

/** The browser's Back, and the popstate it fires once it has moved. */
async function browserBack() {
  // A menu is on the screen a moment before its history entry is made. A Back
  // in between is cancelled by that entry, and its popstate never comes.
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)))
  await act(async () => {
    window.history.back()
    await new Promise((resolve) => window.addEventListener('popstate', resolve, { once: true }))
  })
}

describe('Back and the address bar', () => {
  // Back used to leave the app: it kept no history entries of its own.
  it('goes back one screen, not out of the app', async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}`)

    await browserBack()
    await waitFor(() => expect(window.location.hash).toBe('#/'))
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
  })

  it('keeps the search a result was opened from, and starts without it on a later visit', async () => {
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Search expenses' }))
    fireEvent.change(screen.getByRole('textbox', { name: 'Search all expenses' }), { target: { value: 'Roasters' } })
    fireEvent.click(await screen.findByRole('button', { name: /Coffee/ }))
    await waitFor(() => expect(window.location.hash).toContain('/expense/s6'))

    await browserBack()
    expect(await screen.findByRole('button', { name: /Coffee/ })).toBeInTheDocument()
    const box = screen.getByRole('textbox', { name: 'Search all expenses' })
    expect(box).toHaveValue('Roasters')
    // On a phone, focus would bring the keyboard up over the results.
    expect(box).not.toHaveFocus()

    fireEvent.click(screen.getByRole('button', { name: 'Close search' }))
    fireEvent.click(await screen.findByRole('button', { name: /^Sample regional visit/ }))
    await waitFor(() => expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}`))
    await browserBack()
    await screen.findByRole('button', { name: /^Sample regional visit/ })
    expect(screen.queryByRole('textbox', { name: 'Search all expenses' })).toBeNull()
  })

  it('keeps a search in a report too, and only in that report', async () => {
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: /^Sample regional visit/ }))
    fireEvent.click(await screen.findByRole('button', { name: 'Search expenses' }))
    fireEvent.change(screen.getByRole('textbox', { name: 'Search expenses in this report' }), { target: { value: 'Roasters' } })
    fireEvent.click(await screen.findByRole('button', { name: /Coffee/ }))
    await waitFor(() => expect(window.location.hash).toContain('/expense/s6'))

    await browserBack()
    const box = await screen.findByRole('textbox', { name: 'Search expenses in this report' })
    expect(box).toHaveValue('Roasters')
    expect(box).not.toHaveFocus()

    await browserBack()
    await screen.findByRole('button', { name: 'Search expenses' })
    expect(screen.queryByRole('textbox')).toBeNull()
    fireEvent.click(await screen.findByRole('button', { name: /^Sample regional visit/ }))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    expect(screen.queryByRole('textbox')).toBeNull()
  })

  it('opens the screen in the address after a reload, with home behind it', async () => {
    window.history.replaceState(null, '', `/#/report/${SAMPLE_REPORT.id}`)
    await renderApp()
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    await browserBack()
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
  })

  // A reload (or an app update) on a report used to push home and the report
  // again on top of the history it already had, so Back needed one more press
  // for every reload before it left the app.
  it('adds no history entries when the app reloads on a screen', async () => {
    window.history.replaceState(null, '', '/#/')
    window.history.pushState({ rxIndex: 1 }, '', `/#/report/${SAMPLE_REPORT.id}`)
    const length = window.history.length
    await renderApp()
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    expect(window.history.length).toBe(length)

    await browserBack()
    await waitFor(() => expect(window.location.hash).toBe('#/'))
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
  })

  it("uses the browser's own Back for the app's back button, so Forward still works", async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    const back = vi.spyOn(window.history, 'back')
    fireEvent.click(screen.getByRole('button', { name: 'Back to reports' }))
    expect(back).toHaveBeenCalled()
  })

  it('asks before Back leaves an expense with unsaved changes, and stays when told to', async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    fireEvent.click(await screen.findByRole('button', { name: /add expense/i }))
    const amount = await screen.findByLabelText('Amount')
    fireEvent.change(amount, { target: { value: '12' } })

    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    await browserBack()
    expect(confirm).toHaveBeenCalledWith(expect.stringMatching(/^Discard this expense/))
    expect(screen.getByLabelText('Amount')).toHaveValue(12)
    expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}/new`)
  })
})

describe('Back over something open on the screen', () => {
  const openReport = async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
  }
  const settle = () => act(() => new Promise((r) => setTimeout(r, 50)))

  // On the home screen it left the app altogether.
  it('closes the menu on the home screen and stays there', async () => {
    vi.stubGlobal('__APP_VERSION__', '1.0.0')
    vi.stubGlobal('__COMMIT_HASH__', 'test')
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Menu' }))
    await screen.findByRole('dialog', { name: 'Menu' })
    await browserBack()
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Menu' })).toBeNull())
    expect(window.location.hash).toBe('#/')
    expect(screen.getByText(SAMPLE_REPORT.name)).toBeInTheDocument()
  })

  it("closes the report's menu first, and leaves the report on the next one", async () => {
    await openReport()
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    await screen.findByRole('dialog', { name: 'Report settings' })
    await browserBack()
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Report settings' })).toBeNull())
    expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}`)
    await browserBack()
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
  })

  it('needs one Back, not two, once the menu was closed by its own button', async () => {
    await openReport()
    for (let i = 0; i < 2; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
      const menu = await screen.findByRole('dialog', { name: 'Report settings' })
      fireEvent.click(within(menu).getByRole('button', { name: /close/i }))
      await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Report settings' })).toBeNull())
    }
    await browserBack()
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
    expect(window.location.hash).toBe('#/')
  })

  it('leaves no trace of a menu on the way to the next screen and back', async () => {
    await openReport()
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    const menu = await screen.findByRole('dialog', { name: 'Report settings' })
    fireEvent.click(within(menu).getByRole('button', { name: /close/i }))
    fireEvent.click(await screen.findByRole('button', { name: /add expense/i }))
    await screen.findByLabelText('Amount')
    await browserBack()
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    await browserBack()
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
  })

  it('goes home after Delete report in its menu, with nothing of the report behind it', async () => {
    window.history.replaceState(null, '', `/#/report/${SAMPLE_REPORT.id}`)
    await renderApp()
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Delete report' }))
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
    await settle()
    expect(window.location.hash).toBe('#/')
  })

  it('keeps the menu open over a trip date that cannot be saved, and asks again next time', async () => {
    await openReport()
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    const menu = await screen.findByRole('dialog', { name: 'Report settings' })
    fireEvent.change(within(menu).getAllByLabelText(/start|from/i)[0], { target: { value: '0026-07-01' } })
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    await browserBack()
    await browserBack()
    expect(confirm).toHaveBeenCalledTimes(2)
    expect(screen.getByRole('dialog', { name: 'Report settings' })).toBeInTheDocument()
    expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}`)
  })
})

describe('An address that names the wrong report', () => {
  // Forward after deleting a report, or a reopened tab, can open a new
  // expense for a report that is gone. Saved there, the expense belonged to
  // no report: it never showed, and a restore left it out.
  it('saves into a new report when the one in the address no longer exists', async () => {
    window.history.replaceState(null, '', '/#/report/gone-report/new')
    const db = await renderApp()
    fireEvent.change(await screen.findByLabelText('Amount'), { target: { value: '12' } })
    fireEvent.change(screen.getByLabelText('Merchant'), { target: { value: 'Sample Cafe' } })
    fireEvent.change(screen.getByLabelText('Currency'), { target: { value: 'USD' } })
    fireEvent.click(screen.getByRole('button', { name: /^save expense$/i }))
    await waitFor(async () => expect((await db.listAllExpenses()).length).toBe(SAMPLE_EXPENSES.length + 1))
    const reports = await db.listReports()
    const added = (await db.listAllExpenses()).find((e) => !SAMPLE_EXPENSES.some((s) => s.id === e.id))!
    expect(reports.some((r) => r.id === added.reportId)).toBe(true)
  })

  it('keeps an expense in its own report when the address names another', async () => {
    const db = await import('./db')
    await db.saveReport({ ...SAMPLE_REPORT, id: 'other-report', name: 'Other trip' })
    const expense = SAMPLE_EXPENSES[0]
    window.history.replaceState(null, '', `/#/report/other-report/expense/${expense.id}`)
    await renderApp()
    await waitFor(() => expect(screen.getByLabelText('Amount')).toHaveValue(expense.amount))
    fireEvent.change(screen.getByLabelText('Notes'), { target: { value: 'checked' } })
    fireEvent.click(screen.getByRole('button', { name: /^save expense$/i }))
    await waitFor(async () => expect((await db.getExpense(expense.id))?.notes).toBe('checked'))
    expect((await db.getExpense(expense.id))?.reportId).toBe(SAMPLE_REPORT.id)
  })
})

describe('Receipts from an email', () => {
  const EMAIL = '<p>Metro Ride</p><p>July 18, 2026</p><p>Total $34.18</p>'
  /** What a paste or a drop carries. */
  const carrying = (data: Record<string, string>, files: File[] = []) => ({
    files,
    types: [...Object.keys(data), ...(files.length ? ['Files'] : [])],
    getData: (type: string) => data[type] ?? '',
  })
  const withDrawnPages = async (run: () => Promise<void>) => {
    // jsdom's blobs are not ones vitest can make an address for.
    const url = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:page')
    vi.doMock('./emailPage', () => ({ drawEmail: () => Promise.resolve([new Blob(['page'])]) }))
    try {
      await run()
    } finally {
      vi.doUnmock('./emailPage')
      url.mockRestore()
    }
  }

  it('fills in an expense from an email pasted into the box', () =>
    withDrawnPages(async () => {
      await renderApp()
      fireEvent.click(await screen.findByRole('button', { name: 'Paste an email' }))
      fireEvent.paste(screen.getByRole('textbox', { name: 'Paste the email here' }), { clipboardData: carrying({ 'text/html': EMAIL }) })
      expect(await screen.findByRole('heading', { name: 'New expense' })).toBeInTheDocument()
      await waitFor(() => expect(screen.getByLabelText('Amount')).toHaveValue(34.18))
      expect(screen.getByLabelText('Merchant')).toHaveValue('Metro Ride')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    }))

  it('says so when what was pasted has no amount, and stays open', async () => {
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Paste an email' }))
    fireEvent.paste(screen.getByRole('textbox', { name: 'Paste the email here' }), { clipboardData: carrying({ 'text/plain': 'See you there' }) })
    expect(await screen.findByRole('alert')).toHaveTextContent(/no amount in what you pasted/)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('leaves text pasted into a field alone', async () => {
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Search expenses' }))
    const left = fireEvent.paste(screen.getByLabelText('Search all expenses'), { clipboardData: carrying({ 'text/plain': 'Total $5.00' }) })
    expect(left).toBe(true)
    expect(screen.queryByRole('heading', { name: 'New expense' })).not.toBeInTheDocument()
  })

  it('takes a file dropped on the page, but not under an open menu', async () => {
    vi.stubGlobal('__APP_VERSION__', '0.0.0')
    vi.stubGlobal('__COMMIT_HASH__', 'test')
    vi.stubGlobal('__COMMIT_HASH__', 'test')
    await renderApp()
    const photo = new File(['x'], 'a.jpg', { type: 'image/jpeg' })
    fireEvent.click(await screen.findByRole('button', { name: 'Menu' }))
    // Refused, and still kept from opening in place of the app.
    expect(fireEvent.drop(document.body, { dataTransfer: carrying({}, [photo]) })).toBe(false)
    expect(screen.queryByRole('heading', { name: 'New expense' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    fireEvent.drop(document.body, { dataTransfer: carrying({}, [photo]) })
    expect(await screen.findByRole('heading', { name: 'New expense' })).toBeInTheDocument()
  })

  it('turns a drive into an expense with a receipt when an email is dropped on it', () =>
    withDrawnPages(async () => {
      window.history.replaceState(null, '', '#/new')
      await renderApp()
      fireEvent.click(await screen.findByRole('button', { name: 'Mileage' }))
      await screen.findByLabelText('Distance')
      fireEvent.drop(document.body, { dataTransfer: carrying({ 'text/html': EMAIL }) })
      await waitFor(() => expect(screen.getByLabelText('Amount')).toHaveValue(34.18))
      expect(screen.queryByLabelText('Distance')).not.toBeInTheDocument()
    }))

  it('says what to do when a mail app drops only a link', async () => {
    await renderApp()
    fireEvent.drop(document.body, { dataTransfer: carrying({ 'text/uri-list': 'message:%3Cx%3E' }) })
    expect(await screen.findByText(/didn't hand over the email/)).toBeInTheDocument()
  })
})

describe('Adding many receipts', () => {
  const pick = (files: File[]) => fireEvent.change(screen.getByTestId('many-input'), { target: { files } })
  const photo = (name: string) => new File([name], name, { type: 'image/jpeg' })

  it('opens one file in the editor, to be reviewed like any other scan', async () => {
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Add many' }))
    pick([photo('a.jpg')])
    expect(await screen.findByRole('heading', { name: 'New expense' })).toBeInTheDocument()
  })

  // The second tap found the receipts gone, and its empty Undo took the place
  // of the one that could bring them back.
  it('puts every receipt back after Remove all is tapped twice', async () => {
    vi.doMock('./ocr', () => ({
      loadReader: () => Promise.resolve(),
      extractReceipt: vi.fn().mockResolvedValue({ merchant: 'Sample Cafe', total: 9, date: '2026-07-18', rawText: '' }),
      receiptFromText: vi.fn(),
    }))
    vi.doMock('./image', () => ({ compressImage: (file: File) => Promise.resolve(new Blob([file.name])) }))
    try {
      const db = await renderApp()
      fireEvent.click(await screen.findByRole('button', { name: 'Add many' }))
      pick([photo('a.jpg'), photo('b.jpg')])
      const remove = await screen.findByRole('button', { name: 'Remove all 2 again' })
      const added = (await db.listAllExpenses()).length
      expect(added).toBeGreaterThan(SAMPLE_EXPENSES.length)
      tapAgainOnceDeleted(remove, 'expenses')
      fireEvent.click(remove)
      await waitFor(() => expect(remove).not.toBeInTheDocument())
      await act(() => new Promise((r) => setTimeout(r, 60)))
      fireEvent.click(await screen.findByRole('button', { name: 'Undo' }))
      await waitFor(async () => expect((await db.listAllExpenses()).length).toBe(added))
    } finally {
      vi.doUnmock('./ocr')
      vi.doUnmock('./image')
    }
  })

  it('shows the list for several, asks before Back stops it, and stays when told to', async () => {
    vi.doMock('./ocr', () => ({ loadReader: () => new Promise(() => {}), extractReceipt: vi.fn(), receiptFromText: vi.fn() }))
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Add many' }))
    pick([photo('a.jpg'), photo('b.jpg')])
    expect(await screen.findByText('Reading receipt 1 of 2…')).toBeInTheDocument()

    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    await browserBack()
    expect(confirm).toHaveBeenCalledWith(expect.stringMatching(/^Stop adding receipts/))
    expect(screen.getByText('Reading receipt 1 of 2…')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Stop' }))
    expect(await screen.findByRole('button', { name: 'Try again (2 receipts)' })).toBeInTheDocument()
    await browserBack()
    expect(await screen.findByRole('button', { name: 'New report' })).toBeInTheDocument()
    expect(confirm).toHaveBeenCalledTimes(1)
    vi.doUnmock('./ocr')
  })
})

describe('Scan receipt inside a report', () => {
  it('opens the form in that report with the photo, and a cancelled camera leaves the report showing', async () => {
    URL.createObjectURL = vi.fn(() => 'blob:photo')
    URL.revokeObjectURL = vi.fn()
    const image = await import('./image')
    const compress = vi.spyOn(image, 'compressImage').mockImplementation(async (file) => file)
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    const opened = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => {})
    fireEvent.click(screen.getByRole('button', { name: 'Scan receipt' }))
    expect(opened).toHaveBeenCalledOnce()
    fireEvent.change(screen.getByTestId('scan-input'), { target: { files: [] } })
    expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}`)

    fireEvent.click(screen.getByRole('button', { name: 'Scan receipt' }))
    const photo = new File(['photo'], 'photo.jpg', { type: 'image/jpeg' })
    fireEvent.change(screen.getByTestId('scan-input'), { target: { files: [photo] } })
    await waitFor(() => expect(window.location.hash).toBe(`#/report/${SAMPLE_REPORT.id}/new`))
    await waitFor(() => expect(compress).toHaveBeenCalledOnce())
    // It is filed already, so nothing asks which report.
    expect(screen.queryByLabelText('Report')).toBeNull()
  })
})

describe('A receipt taken while the save before it failed', () => {
  // "Save and scan next" opens the camera as it saves. When the save failed,
  // the new photo was held, and attached to whichever expense was opened next.
  async function failThenTakePhoto() {
    URL.createObjectURL = vi.fn(() => 'blob:photo')
    URL.revokeObjectURL = vi.fn()
    const image = await import('./image')
    const compress = vi.spyOn(image, 'compressImage').mockImplementation(async (file) => file)
    const db = await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    fireEvent.click(await screen.findByRole('button', { name: /add expense/i }))
    fireEvent.change(await screen.findByLabelText('Amount'), { target: { value: '12' } })
    fireEvent.change(screen.getByLabelText('Merchant'), { target: { value: 'First Cafe' } })
    vi.spyOn(db, 'saveExpenseWithImage').mockRejectedValueOnce(new DOMException('', 'QuotaExceededError'))
    fireEvent.click(screen.getByRole('button', { name: /save and scan next/i }))
    await screen.findByText(/storage is full/)
    const photo = new File(['next'], 'next.jpg', { type: 'image/jpeg' })
    fireEvent.change(screen.getByTestId('scan-input'), { target: { files: [photo] } })
    return { db, compress }
  }

  it('is not attached to another expense opened afterwards', async () => {
    const { compress } = await failThenTakePhoto()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await browserBack()
    fireEvent.click(await screen.findByText('Travel adapter'))
    await waitFor(() => expect(screen.getByLabelText('Title')).toHaveValue('Travel adapter'))
    expect(compress).not.toHaveBeenCalled()
  })

  it('opens in the next editor once the first expense is saved', async () => {
    const { db, compress } = await failThenTakePhoto()
    fireEvent.click(screen.getByRole('button', { name: /^save expense$/i }))
    await waitFor(() => expect(compress).toHaveBeenCalledOnce())
    expect((await db.listAllExpenses()).some((e) => e.merchant === 'First Cafe')).toBe(true)
    expect(screen.getByLabelText('Merchant')).toHaveValue('')
  })
})

describe('Undo after a delete', () => {
  it('puts a deleted expense back on the report screen', async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    fireEvent.click(await screen.findByText('Travel adapter'))
    fireEvent.click(await screen.findByRole('button', { name: /delete expense/i }))
    expect(await screen.findByText('Deleted "Travel adapter"')).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByText('Travel adapter')).toBeNull())

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(await screen.findByText('Travel adapter')).toBeInTheDocument()
  })
  // The second tap snapshotted a report that was already going, and its Undo
  // replaced the first one's: the report came back without its photos, or not
  // at all.
  it('puts back everything after Delete report is tapped twice', async () => {
    const db = await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    const button = await screen.findByRole('button', { name: /delete report/i })
    tapAgainOnceDeleted(button, 'reports')
    fireEvent.click(button)
    await waitFor(() => expect(button).not.toBeInTheDocument())
    // Long enough for a second delete to finish, were there one.
    await act(() => new Promise((r) => setTimeout(r, 60)))
    fireEvent.click(await screen.findByRole('button', { name: 'Undo' }))
    await waitFor(async () => expect(await db.listReports()).toHaveLength(1))
    expect(await db.listAllExpenses()).toHaveLength(SAMPLE_EXPENSES.length)
  })

  it('puts back an expense after Delete expense is tapped twice', async () => {
    const db = await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    fireEvent.click(await screen.findByText('Travel adapter'))
    const button = await screen.findByRole('button', { name: /delete expense/i })
    tapAgainOnceDeleted(button, 'expenses')
    fireEvent.click(button)
    await waitFor(() => expect(button).not.toBeInTheDocument())
    // Long enough for a second delete to finish, were there one.
    await act(() => new Promise((r) => setTimeout(r, 60)))
    fireEvent.click(await screen.findByRole('button', { name: 'Undo' }))
    await waitFor(async () => expect(await db.listAllExpenses()).toHaveLength(SAMPLE_EXPENSES.length))
  })

  it('keeps a half-typed new report when Undo puts another one back', async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    fireEvent.click(await screen.findByRole('button', { name: /delete report/i }))
    await screen.findByRole('button', { name: 'Undo' })
    fireEvent.click(await screen.findByRole('button', { name: /new report/i }))
    fireEvent.change(screen.getByRole('textbox', { name: 'Report name' }), { target: { value: 'Next trip' } })
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(await screen.findByText(SAMPLE_REPORT.name)).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Report name' })).toHaveValue('Next trip')
  })
})

describe('Leaving a screen part-way through something', () => {
  it('saves what was typed in the report menu when Back is pressed', async () => {
    const db = await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    fireEvent.click(screen.getByRole('button', { name: 'Report settings' }))
    const allowance = await screen.findByLabelText('Daily meal allowance')
    // Opening the drawer moves focus into it just after it is drawn. Wait for
    // that, or it can take the focus back from the field.
    const drawer = screen.getByRole('dialog')
    await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement))
    allowance.focus()
    fireEvent.change(allowance, { target: { value: '91' } })
    await browserBack()
    await waitFor(async () => expect((await db.getReport(SAMPLE_REPORT.id))?.dailyMealAllowance).toBe(91))
  })

  // Shown for 7 seconds after a save, which is long enough to start the next
  // receipt under it.
  it("asks before the toast's Open leaves the next receipt behind", async () => {
    await renderApp()
    window.location.hash = '#/new'
    const fill = async (amount: string) => {
      fireEvent.change(await screen.findByLabelText('Amount'), { target: { value: amount } })
      fireEvent.change(screen.getByLabelText('Merchant'), { target: { value: 'Sample Cafe' } })
    }
    await fill('12')
    fireEvent.click(screen.getByRole('button', { name: /^save expense$/i }))
    await screen.findByRole('button', { name: 'Open' })
    // The toast can show while the saved receipt is still on the screen.
    await waitFor(() => expect(screen.queryByLabelText('Amount')).toBeNull())
    window.location.hash = '#/new'
    await fill('34')
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(confirm).toHaveBeenCalledWith(expect.stringMatching(/^Discard this expense/))
    expect(screen.getByLabelText('Amount')).toHaveValue(34)
  })

  it('goes back to the report when the address names a deleted expense', async () => {
    window.history.replaceState(null, '', `/#/report/${SAMPLE_REPORT.id}/expense/gone`)
    await renderApp()
    expect(await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })).toBeInTheDocument()
    expect(screen.queryByLabelText('Amount')).toBeNull()
  })

  // A skipped slide rejects, and unhandled that raised the notice that a
  // change may not have been saved.
  it('does not report a skipped screen slide as an error', async () => {
    const doc = document as unknown as { startViewTransition?: unknown }
    const caught = vi.fn()
    const ready = { catch: caught }
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    doc.startViewTransition = (update: () => void) => {
      update()
      return { finished: Promise.resolve(), ready }
    }
    try {
      await renderApp()
      fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
      await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
      expect(caught).toHaveBeenCalled()
    } finally {
      delete doc.startViewTransition
      vi.unstubAllGlobals()
    }
  })
})

describe('A new receipt that was not saved', () => {
  const fill = async () => {
    fireEvent.change(await screen.findByLabelText('Amount'), { target: { value: '12.50' } })
    fireEvent.change(screen.getByLabelText('Merchant'), { target: { value: 'Sample Cafe' } })
    const { listDrafts } = await import('./draftStore')
    await waitFor(async () => expect((await listDrafts())[0]?.fields.merchant).toBe('Sample Cafe'))
  }

  it('is offered on the home screen after the app closed, and comes back whole', async () => {
    window.history.replaceState(null, '', '/#/new')
    const db = await renderApp()
    await fill()
    // Closed by the phone: no Back, no question.
    cleanup()
    window.history.replaceState(null, '', '/')
    const { default: App } = await import('./App')
    render(<App />)
    fireEvent.click(await screen.findByRole('button', { name: 'Continue' }))
    await screen.findByText(/hadn't saved/)
    expect(screen.getByLabelText('Amount')).toHaveValue(12.5)
    fireEvent.click(screen.getByRole('button', { name: /^save expense$/i }))
    const added = (await screen.findByText(/^Added to/)).textContent!.replace('Added to ', '')
    expect((await db.listAllExpenses()).filter((e) => e.merchant === 'Sample Cafe')).toHaveLength(1)
    const { listDrafts } = await import('./draftStore')
    expect(await listDrafts()).toEqual([])
    // The note offers to open the report, and goes once that report is open.
    fireEvent.click(await screen.findByRole('button', { name: new RegExp(`^${added}`) }))
    await screen.findByText('Sample Cafe')
    expect(screen.queryByText(/^Added to/)).toBeNull()
  })

  it('comes back with the items being split off a hotel bill', async () => {
    window.history.replaceState(null, '', '/#/new')
    const db = await renderApp()
    await fill()
    fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Lodging' } })
    fireEvent.click(screen.getByRole('button', { name: 'Split this bill' }))
    fireEvent.change(within(screen.getByRole('group', { name: 'Item 1' })).getByLabelText('Amount'), { target: { value: '4' } })
    const { listDrafts } = await import('./draftStore')
    await waitFor(async () => expect((await listDrafts())[0]?.items?.[0].amount).toBe('4'))
    cleanup()
    const { default: App } = await import('./App')
    render(<App />)
    expect(within(await screen.findByRole('group', { name: 'Item 1' })).getByLabelText('Amount')).toHaveValue(4)
    fireEvent.click(screen.getByRole('button', { name: /^save expense$/i }))
    await waitFor(async () =>
      expect((await db.listAllExpenses()).filter((e) => e.merchant === 'Sample Cafe').map((e) => e.amount).sort()).toEqual([4, 8.5]),
    )
  })

  it('comes back by itself after a reload, and is let go when discarded', async () => {
    window.history.replaceState(null, '', '/#/new')
    await renderApp()
    await fill()
    cleanup()
    const { default: App } = await import('./App')
    render(<App />)
    await screen.findByText(/hadn't saved/)
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    await screen.findByRole('button', { name: 'New report' })
    const { listDrafts } = await import('./draftStore')
    await waitFor(async () => expect(await listDrafts()).toEqual([]))
    expect(screen.queryByText('Unsaved receipt')).toBeNull()
  })
})

describe('By keyboard and screen reader', () => {
  // A change of screen was silent: the focus fell to the top of the page.
  it('names each screen and puts the focus on its heading', async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    const heading = await screen.findByRole('heading', { level: 1, name: /Sample regional visit/ })
    await waitFor(() => expect(heading).toHaveFocus())
    expect(document.title).toBe(`${SAMPLE_REPORT.name} · Fareleaf`)

    fireEvent.click(screen.getByText('Travel adapter'))
    await waitFor(() => expect(screen.getByRole('heading', { level: 1, name: 'Edit expense' })).toHaveFocus())
    expect(document.title).toBe('Edit expense · Fareleaf')

    await browserBack()
    await browserBack()
    await screen.findByRole('button', { name: 'New report' })
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveFocus())
    expect(document.title).toBe('Fareleaf')
  })

  it('goes from a report to its trip summary and back, and keeps the summary through a reload', async () => {
    await renderApp()
    fireEvent.click(await screen.findByText(SAMPLE_REPORT.name))
    fireEvent.click(await screen.findByRole('button', { name: 'Export' }))
    await waitFor(() => expect(screen.getByRole('heading', { level: 1, name: /^Trip summary: Sample regional visit/ })).toHaveFocus())
    expect(document.title).toBe('Trip summary · Fareleaf')

    // An expense to check opens over the summary, and comes back to it.
    fireEvent.click(screen.getAllByRole('button', { name: /^No receipt / })[0])
    await screen.findByRole('heading', { level: 1, name: 'Edit expense' })
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    await screen.findByRole('heading', { level: 1, name: /^Trip summary/ })

    cleanup()
    const { default: App } = await import('./App')
    render(<App />)
    await screen.findByRole('heading', { level: 1, name: /^Trip summary/ })
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    await screen.findByText('Travel adapter')
  })

  it('opens Everything is included from the menu, and Back comes home', async () => {
    vi.stubGlobal('__APP_VERSION__', '0.0.0')
    vi.stubGlobal('__COMMIT_HASH__', 'test')
    await renderApp()
    fireEvent.click(await screen.findByRole('button', { name: 'Menu' }))
    fireEvent.click(screen.getByRole('button', { name: 'Everything is included' }))
    await waitFor(() => expect(screen.getByRole('heading', { level: 1, name: 'Everything is included' })).toHaveFocus())
    await browserBack()
    await screen.findByRole('button', { name: 'New report' })
  })

  it('goes back from a how-to article to the page it was opened from', async () => {
    vi.stubGlobal('__APP_VERSION__', '0.0.0')
    vi.stubGlobal('__COMMIT_HASH__', 'test')
    await renderApp()
    const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
    const arrivesAt = (name: string) => waitFor(() => expect(screen.getByRole('heading', { level: 1, name })).toHaveFocus())

    fireEvent.click(await screen.findByRole('button', { name: 'Menu' }))
    press('Help and FAQ')
    await arrivesAt('Help and FAQ')
    press('Back up your receipts')
    await arrivesAt('Back up your receipts')
    expect(document.title).toBe('Back up your receipts · Fareleaf')
    press('Back')
    await arrivesAt('Help and FAQ')
    press('Back')

    // What's new, from the menu, and an article from there.
    fireEvent.click(await screen.findByRole('button', { name: 'Menu' }))
    press("What's new")
    await arrivesAt("What's new")
    press('Show me how: Mileage')
    await arrivesAt('Add mileage')
    press('Back')
    await arrivesAt("What's new")
    press('Back')
    await screen.findByRole('button', { name: 'New report' })
  })
})
