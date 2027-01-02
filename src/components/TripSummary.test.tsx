// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { resetFakeIndexedDB } from '../test/idb-reset'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from '../test/sampleReport'

// Only the edges are replaced: the PDF builder (its own output is pinned in
// pdf.test.ts) and the share sheet, which is where a file leaves the app. The
// CSV is built for real.
const { exportReportPdf, shareOrDownloadFile } = vi.hoisted(() => ({
  exportReportPdf: vi.fn(),
  shareOrDownloadFile: vi.fn(),
}))
vi.mock('../pdf', () => ({ exportReportPdf }))
vi.mock('../share', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../share')>()),
  shareOrDownloadFile,
}))

beforeEach(() => {
  resetFakeIndexedDB()
  localStorage.clear()
  exportReportPdf.mockReset().mockResolvedValue(true)
  shareOrDownloadFile.mockReset().mockResolvedValue(true)
})

afterEach(() => {
  cleanup()
})

async function renderSummary({ report = SAMPLE_REPORT, expenses = SAMPLE_EXPENSES } = {}) {
  const db = await import('../db')
  await db.saveReport(report)
  await db.saveExpenses(expenses)
  const { default: TripSummary } = await import('./TripSummary')
  const props = { reportId: report.id, onBack: vi.fn(), onFinished: vi.fn(), onCopy: vi.fn(), onEditExpense: vi.fn() }
  render(<TripSummary {...props} />)
  if (expenses.length > 0) await screen.findByRole('heading', { level: 1, name: /^Trip summary/ })
  return { db, props }
}

const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const ready = () => screen.findByRole('heading', { level: 1, name: 'Your report is ready' })

describe('the trip summary', () => {
  it('opens on what is missing, and goes to the expense', async () => {
    const receipts = SAMPLE_EXPENSES.map((e) => ({ ...e, imageId: 'i' }))
    const { props } = await renderSummary({ expenses: receipts })
    const check = screen.getByRole('region', { name: 'Before you export' })
    expect(within(check).getByText('GBP has no exchange rate, so the USD total leaves it out')).toBeInTheDocument()
    fireEvent.click(within(check).getByRole('button', { name: /^No date/ }))
    expect(props.onEditExpense).toHaveBeenCalledWith('s8')
  })

  it("gives the trip's length, not the number of days with a receipt", async () => {
    await renderSummary({
      report: { ...SAMPLE_REPORT, startDate: '2026-12-28', endDate: '2027-01-03' },
      expenses: [{ ...SAMPLE_EXPENSES[3], date: '2026-12-29' }],
    })
    expect(screen.getByText('1 expense · 7 days')).toBeInTheDocument()
  })

  it('lists a few of many, and counts the rest', async () => {
    const { props } = await renderSummary()
    press('4 more expenses to check')
    expect(props.onBack).toHaveBeenCalled()
  })

  it('says so when nothing is missing', async () => {
    await renderSummary({ expenses: [{ ...SAMPLE_EXPENSES[3], imageId: 'i' }] })
    expect(screen.getByText('Every expense has a date, an amount and a receipt.')).toBeInTheDocument()
    expect(screen.queryByText('Before you export')).toBeNull()
  })

  it('reads out each day in full, and the meals against the allowance', async () => {
    await renderSummary()
    expect(screen.getByText('$412.30', { selector: 'li .sr-only' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Meal allowance' })).toBeInTheDocument()
  })

  it('has no meal allowance for a report without one', async () => {
    await renderSummary({ report: { ...SAMPLE_REPORT, dailyMealAllowance: undefined } })
    expect(screen.queryByRole('heading', { name: 'Meal allowance' })).toBeNull()
  })

  it('goes back from a report with nothing to export', async () => {
    const { props } = await renderSummary({ expenses: [] })
    await waitFor(() => expect(props.onBack).toHaveBeenCalled())
  })

  it('saves the theme picked, and wears it', async () => {
    await renderSummary()
    expect(screen.getByText('Fareleaf theme, in English')).toBeInTheDocument()
    const before = document.querySelector<HTMLElement>('.cover')!.style.background
    fireEvent.click(screen.getByRole('radio', { name: 'Ocean' }))
    expect(screen.getByText('Ocean theme, in English')).toBeInTheDocument()
    expect(document.querySelector<HTMLElement>('.cover')!.style.background).not.toBe(before)
    const { getProfile } = await import('../profile')
    expect(getProfile().pdfTheme).toBe('ocean')
  })

  it('opens the screen for copying into an expense system', async () => {
    const { props } = await renderSummary()
    press('Copy to expense system')
    expect(props.onCopy).toHaveBeenCalled()
  })
})

describe('exporting', () => {
  it('builds the PDF from the report and every expense in it, and records it', async () => {
    const { db } = await renderSummary()
    press('Export as PDF')
    await ready()
    const [report, expenses] = exportReportPdf.mock.calls[0]
    expect(report).toMatchObject({ id: SAMPLE_REPORT.id, name: SAMPLE_REPORT.name })
    expect(expenses.map((e: { id: string }) => e.id).sort()).toEqual(SAMPLE_EXPENSES.map((e) => e.id).sort())
    expect((await db.getReport(SAMPLE_REPORT.id))?.exportedAt).toEqual(expect.any(Number))
    expect(screen.getByText(/^8 expenses in one PDF\./)).toBeInTheDocument()
  })

  it('shows the export is under way, and allows no second one meanwhile', async () => {
    await renderSummary()
    let finish!: (handedOver: boolean) => void
    exportReportPdf.mockReturnValue(new Promise((resolve) => (finish = resolve)))
    press('Export as PDF')
    expect(await screen.findByRole('button', { name: 'Exporting PDF…' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Export as CSV' })).toBeDisabled()
    await act(async () => finish(true))
    await ready()
  })

  it('stays, and records nothing, when the person cancels', async () => {
    const { db } = await renderSummary()
    exportReportPdf.mockResolvedValue(false)
    press('Export as PDF')
    await waitFor(() => expect(screen.getByRole('button', { name: 'Export as PDF' })).toBeEnabled())
    expect(screen.getByRole('heading', { level: 1, name: /^Trip summary/ })).toBeInTheDocument()
    expect((await db.getReport(SAMPLE_REPORT.id))?.exportedAt).toBeUndefined()
  })

  // A swallowed failure looks the same as success.
  it('says so when the PDF could not be made, until dismissed', async () => {
    await renderSummary()
    exportReportPdf.mockRejectedValue(new Error('out of memory'))
    press('Export as PDF')
    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/Couldn't create the PDF/)
    fireEvent.click(within(alert).getByRole('button', { name: 'Dismiss' }))
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('hands a CSV of every expense to the share sheet, named after the report', async () => {
    await renderSummary()
    press('Export as CSV')
    await ready()
    const [file] = shareOrDownloadFile.mock.calls[0] as [File]
    expect(file.name).toBe('Sample_regional_visit.csv')
    const lines = (await file.text()).replace(/^\uFEFF/, '').split('\r\n')
    expect(lines).toHaveLength(1 + SAMPLE_EXPENSES.length)
    expect(lines.some((l) => l.includes('Travel adapter'))).toBe(true)
  })

  it('says so when the CSV could not be made', async () => {
    await renderSummary()
    shareOrDownloadFile.mockRejectedValue(new Error('share failed'))
    press('Export as CSV')
    expect(await screen.findByRole('alert')).toHaveTextContent(/Couldn't create the CSV/)
  })

  it('marks the report filed from the finish, which stays until it is closed', async () => {
    const { db, props } = await renderSummary()
    press('Export as PDF')
    expect(await ready()).toHaveFocus()
    press('Mark as filed')
    expect(await screen.findByText(/^Filed\./)).toBeInTheDocument()
    expect((await db.getReport(SAMPLE_REPORT.id))?.filedAt).toEqual(expect.any(Number))
    expect(props.onBack).not.toHaveBeenCalled()
    press('Done')
    expect(props.onFinished).toHaveBeenCalled()
  })

  it('exports the other kind, or the same again, from the finish', async () => {
    await renderSummary()
    press('Export as PDF')
    await ready()
    press('Export as CSV')
    expect(await screen.findByText(/^8 expenses in one CSV\./)).toBeInTheDocument()
    press('Export again')
    await waitFor(() => expect(shareOrDownloadFile).toHaveBeenCalledTimes(2))
  })
})

describe('a report changed in another tab', () => {
  // The whole record was written back from this screen's copy, which undid the
  // other tab's change, or brought back a report deleted there.
  it('keeps the other change when this tab records an export', async () => {
    const { db } = await renderSummary()
    await db.updateReport(SAMPLE_REPORT.id, (r) => ({ ...r, name: 'Renamed elsewhere' }))
    press('Export as PDF')
    await ready()
    expect((await db.getReport(SAMPLE_REPORT.id))?.exportedAt).toBeDefined()
    expect((await db.getReport(SAMPLE_REPORT.id))?.name).toBe('Renamed elsewhere')
  })

  it('stays deleted, and this tab goes back', async () => {
    const { db, props } = await renderSummary()
    await db.deleteReport(SAMPLE_REPORT.id)
    press('Export as PDF')
    await waitFor(() => expect(props.onBack).toHaveBeenCalled())
    expect(await db.listReports()).toEqual([])
  })
})
