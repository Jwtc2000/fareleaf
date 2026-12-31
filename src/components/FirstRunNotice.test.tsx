// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useEffect, useRef, useState } from 'react'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FirstRunNotice from './FirstRunNotice'
import { MAX_EXPORT_IMAGE_BYTES } from '../backup'
import { TERMS_VERSION, readAcceptance } from '../terms'
import { resetFakeIndexedDB } from '../test/idb-reset'
import { SAMPLE_EXPENSES, SAMPLE_REPORT } from '../test/sampleReport'

const { shareOrDownloadFile } = vi.hoisted(() => ({ shareOrDownloadFile: vi.fn() }))
vi.mock('../share', () => ({ shareOrDownloadFile }))

// The disclaimers and the liability cap in the Terms are only worth anything
// if the agreement actually formed. That makes this gate load-bearing in a way
// a dismissible banner isn't, so what's asserted here is the shape the 9th
// Circuit's browsewrap cases turn on: notice the user cannot miss, links they
// can follow first, and a button whose label is an unambiguous act of assent.
beforeEach(() => {
  resetFakeIndexedDB()
  localStorage.clear()
  shareOrDownloadFile.mockReset().mockResolvedValue(true)
})

afterEach(cleanup)

describe('FirstRunNotice', () => {
  it('blocks on first run with an accessible modal dialog', () => {
    render(<FirstRunNotice />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    // Labelled by its own heading, so a screen reader announces what it is.
    expect(dialog).toHaveAccessibleName('Before you start')
  })

  it('tells someone who accepted before the rename that this is the same app', () => {
    localStorage.setItem(
      'br.termsAccepted',
      JSON.stringify({ version: '2026-11-23.4', acceptedAt: '2026-11-24T10:00:00.000Z' }),
    )
    render(<FirstRunNotice />)

    expect(screen.getByRole('dialog')).toHaveAccessibleName('Receipts Express is now Fareleaf')
    expect(screen.getByText(/back up first: deleting the icon can delete its receipts/)).toBeInTheDocument()
  })

  it.each([
    ['2026-11-23.4', 'Receipts Express is now Fareleaf'],
    ['2026-12-22', 'The terms have changed'],
  ])('tells someone who accepted %s that the app may not be sold and stays free to use', (version, title) => {
    localStorage.setItem(
      'br.termsAccepted',
      JSON.stringify({ version, acceptedAt: '2026-12-22T10:00:00.000Z' }),
    )
    render(<FirstRunNotice />)

    expect(screen.getByRole('dialog')).toHaveAccessibleName(title)
    expect(screen.getByText(/nobody may sell this app.*stays free, at work too/)).toBeInTheDocument()
  })

  it('tells someone who accepted the last version what is new in the privacy policy', () => {
    localStorage.setItem(
      'br.termsAccepted',
      JSON.stringify({ version: '2026-12-23', acceptedAt: '2026-12-24T10:00:00.000Z' }),
    )
    render(<FirstRunNotice />)

    expect(screen.getByRole('dialog')).toHaveAccessibleName('The privacy policy has changed')
    expect(screen.getByText(/figures about visits, including IP addresses/)).toBeInTheDocument()
    expect(screen.queryByText(/nobody may sell this app/)).toBeNull()
  })

  it('does not tell a new user that anything changed', () => {
    render(<FirstRunNotice />)
    expect(screen.queryByText(/New in the privacy policy/)).toBeNull()
    expect(screen.queryByText(/nobody may sell this app/)).toBeNull()
  })

  it('puts the assent notice and both policy links above the button', () => {
    render(<FirstRunNotice />)

    const terms = screen.getByRole('link', { name: 'Terms of Use' })
    const privacy = screen.getByRole('link', { name: 'Privacy Policy' })
    expect(terms).toHaveAttribute('href', './docs/terms.html')
    expect(privacy).toHaveAttribute('href', './docs/privacy.html')

    // Reachable before agreeing — a user must be able to read what they are
    // agreeing to without first agreeing to it.
    const button = screen.getByRole('button', { name: 'I Agree' })
    expect(button.compareDocumentPosition(terms)).toBe(Node.DOCUMENT_POSITION_PRECEDING)
    expect(button.compareDocumentPosition(privacy)).toBe(Node.DOCUMENT_POSITION_PRECEDING)
  })

  it('focuses the button so the dialog is reachable by keyboard alone', () => {
    render(<FirstRunNotice />)
    expect(screen.getByRole('button', { name: 'I Agree' })).toHaveFocus()
  })

  it('records acceptance and dismisses itself when the button is pressed', async () => {
    const user = userEvent.setup()
    render(<FirstRunNotice />)

    await user.click(screen.getByRole('button', { name: 'I Agree' }))

    expect(screen.queryByRole('dialog')).toBeNull()
    const acceptance = readAcceptance()
    expect(acceptance?.version).toBe(TERMS_VERSION)
    expect(Number.isNaN(Date.parse(acceptance!.acceptedAt))).toBe(false)
  })

  it('stays out of the way once the current version has been accepted', () => {
    localStorage.setItem(
      'br.termsAccepted',
      JSON.stringify({ version: TERMS_VERSION, acceptedAt: new Date().toISOString() }),
    )

    render(<FirstRunNotice />)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  // A material change bumps TERMS_VERSION, and everyone is asked again —
  // otherwise the record would say people agreed to terms they never saw.
  it('asks again when the accepted version is stale', () => {
    localStorage.setItem(
      'br.termsAccepted',
      JSON.stringify({ version: 'an-older-version', acceptedAt: new Date().toISOString() }),
    )

    render(<FirstRunNotice />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  // RCW 19.373.020(1)(b), as the Washington AG reads it, wants a separate and
  // distinct link to the consumer health data policy rather than that policy
  // being folded into "Privacy Policy". A receipt from a pharmacy is consumer
  // health data, and this dialog is the first place anyone sees any of the
  // three policies, so this is where "separate and distinct" has to hold.
  it('links the consumer health data policy separately, by its own name', () => {
    render(<FirstRunNotice />)

    const health = screen.getByRole('link', { name: 'Consumer Health Data Privacy Policy' })
    expect(health).toHaveAttribute('href', './docs/consumer-health-data.html')

    // All three, and the button after all three.
    expect(screen.getAllByRole('link')).toHaveLength(3)
    const button = screen.getByRole('button', { name: 'I Agree' })
    expect(button.compareDocumentPosition(health)).toBe(Node.DOCUMENT_POSITION_PRECEDING)
  })
})

/**
 * Painting over the app is not blocking it. A backdrop stops a pointer and
 * nothing else: Tab walks straight underneath it, and a screen reader reads
 * through it. If that is possible then the app can be used in full without the
 * acceptance ever being recorded, which is precisely the browsewrap failure
 * this dialog exists to avoid — and it would fail for exactly the users who
 * navigate by keyboard.
 *
 * Two mechanisms hold it, and they are independent: the dialog traps Tab
 * itself, and main.tsx marks the wrapper around everything else `inert`.
 */
describe('FirstRunNotice keyboard containment', () => {
  it('cycles Tab from the last control back to the first instead of leaving the dialog', async () => {
    const user = userEvent.setup()
    render(
      <>
        <button type="button">A control in the app behind</button>
        <FirstRunNotice />
      </>,
    )

    const button = screen.getByRole('button', { name: 'I Agree' })
    expect(button).toHaveFocus()

    await user.tab()

    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'A control in the app behind' })).not.toHaveFocus()
  })

  it('cycles Shift+Tab from the first control back to the last', async () => {
    const user = userEvent.setup()
    render(
      <>
        <button type="button">A control in the app behind</button>
        <FirstRunNotice />
      </>,
    )

    screen.getByRole('link', { name: 'Terms of Use' }).focus()
    await user.tab({ shift: true })

    expect(screen.getByRole('button', { name: 'I Agree' })).toHaveFocus()
  })

  it('pulls focus back in when it has fallen outside the dialog', async () => {
    // Clicking the backdrop leaves focus on <body>, which belongs to no
    // element in the trap's list — without the outside case the next Tab
    // would start walking the app from the top.
    const user = userEvent.setup()
    render(
      <>
        <button type="button">A control in the app behind</button>
        <FirstRunNotice />
      </>,
    )

    ;(document.activeElement as HTMLElement | null)?.blur()
    expect(document.body).toHaveFocus()

    await user.tab()

    const dialog = screen.getByRole('dialog')
    expect(dialog.contains(document.activeElement)).toBe(true)
  })

  it('does not let Escape dismiss the gate', async () => {
    // Deliberate, and load-bearing: pressing "I Agree" is the act of assent
    // being recorded, so it has to be the only way out. A gate Escape closes
    // records nothing and is not a gate.
    const user = userEvent.setup()
    render(<FirstRunNotice />)

    await user.keyboard('{Escape}')

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(readAcceptance()).toBeNull()
  })
})

// Changed terms shut the whole app until they are accepted, and nothing but
// this app can read what it stored. Without a way to save it from this screen,
// people would have to agree to something new to reach their own receipts.
describe('saving a backup without agreeing', () => {
  const EARLIER = JSON.stringify({ version: '2026-12-23', acceptedAt: '2026-12-24T10:00:00.000Z' })
  const NAME = 'Save a backup without agreeing'

  /** Imported afresh, so that it reads the database this test set up. */
  async function open({ record = EARLIER, reports = true } = {}) {
    localStorage.setItem('br.termsAccepted', record)
    if (reports) {
      const db = await import('../db')
      await db.saveReport(SAMPLE_REPORT)
      await db.saveExpenses(SAMPLE_EXPENSES)
    }
    const { default: Notice } = await import('./FirstRunNotice')
    render(<Notice />)
  }

  it('hands over a file that restores everything, and records no agreement', async () => {
    const user = userEvent.setup()
    await open()

    await user.click(screen.getByRole('button', { name: NAME }))

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Backup file created'))
    const { validateBackup } = await import('../backup')
    const { counts } = await validateBackup(shareOrDownloadFile.mock.calls[0][0])
    expect(counts).toMatchObject({ reports: 1, expenses: SAMPLE_EXPENSES.length })
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(localStorage.getItem('br.termsAccepted')).toBe(EARLIER)
  })

  it.each([
    ['was cancelled', () => shareOrDownloadFile.mockResolvedValue(false), 'Backup cancelled'],
    ['failed', () => shareOrDownloadFile.mockRejectedValue(new Error('x')), 'Backup failed. Try again.'],
  ])('says when it %s, and can be tried again', async (_what, setUp, message) => {
    const user = userEvent.setup()
    setUp()
    await open()

    await user.click(screen.getByRole('button', { name: NAME }))

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(message))
    expect(screen.getByRole('button', { name: NAME })).toHaveFocus()
  })

  it('is offered when the reports are here but the record of agreeing is gone', async () => {
    await open({ record: 'not json' })
    expect(await screen.findByRole('button', { name: NAME })).toBeInTheDocument()
  })

  it('is not offered to a new user, who has nothing to save', async () => {
    await open({ record: '', reports: false })
    await new Promise((r) => setTimeout(r, 50))
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  // The notice has to stay next to the button it is about.
  it('comes after I Agree, by eye and by Tab', async () => {
    const user = userEvent.setup()
    await open()

    const agree = screen.getByRole('button', { name: 'I Agree' })
    const save = screen.getByRole('button', { name: NAME })
    expect(agree.nextElementSibling).toBe(save)
    expect(agree).toHaveFocus()
    await user.tab()
    expect(save).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveFocus()
  })

  it('is promised by the terms, up to the size one backup can hold', () => {
    const terms = readFileSync(resolve(process.cwd(), 'docs/terms.html'), 'utf-8').replace(/\s+/g, ' ')
    expect(terms).toContain('Saving a backup from the screen that asks you to agree does not count as accepting')
    expect(terms).toContain('without your accepting anything')
    expect(terms).toContain(`up to about ${MAX_EXPORT_IMAGE_BYTES / (1024 * 1024)} MB of receipt images`)
  })
})

/**
 * main.tsx wraps everything except the gate in one element and toggles `inert`
 * on it, because the three overlays mount and unmount on their own schedule so
 * no pre-existing node means "everything but the gate".
 *
 * main.tsx creates a React root on import and so cannot be rendered here. What
 * is exercised instead is the contract it depends on — FirstRunNotice
 * reporting open/closed through onOpenChange — in a harness built the same way,
 * plus a check that main.tsx is still wired to it. jsdom does not implement
 * inert, so the attribute is what is asserted; the behaviour it buys is the
 * browser's.
 */
describe('the app behind the gate', () => {
  function AppBehindGate() {
    const [gateOpen, setGateOpen] = useState(false)
    const behindRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
      behindRef.current?.toggleAttribute('inert', gateOpen)
    }, [gateOpen])
    return (
      <>
        <div ref={behindRef} data-testid="behind" style={{ display: 'contents' }}>
          <button type="button">A control in the app behind</button>
        </div>
        <FirstRunNotice onOpenChange={setGateOpen} />
      </>
    )
  }

  it('is inert while the gate is open and reachable again once it is accepted', async () => {
    const user = userEvent.setup()
    render(<AppBehindGate />)

    expect(screen.getByTestId('behind')).toHaveAttribute('inert')

    await user.click(screen.getByRole('button', { name: 'I Agree' }))

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByTestId('behind')).not.toHaveAttribute('inert')
  })

  it('is never made inert when the gate does not open at all', () => {
    localStorage.setItem(
      'br.termsAccepted',
      JSON.stringify({ version: TERMS_VERSION, acceptedAt: new Date().toISOString() }),
    )

    render(<AppBehindGate />)

    expect(screen.getByTestId('behind')).not.toHaveAttribute('inert')
  })

  it('main.tsx still wires the gate to the inert wrapper', () => {
    // Read from the project root rather than relative to import.meta.url:
    // this file runs under jsdom, where import.meta.url is an http URL that
    // fileURLToPath refuses.
    const main = readFileSync(resolve(process.cwd(), 'src/main.tsx'), 'utf-8')
    expect(main).toContain('onOpenChange')
    expect(main).toContain("toggleAttribute('inert'")
  })
})
