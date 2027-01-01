// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'

const drawn = vi.hoisted(() => vi.fn())
vi.mock('./emailPage', () => ({ drawEmail: drawn }))

import { openEmail, receiptFiles, textAsReceipt, type OpenedEmail } from './emailReceipt'

interface Part {
  type: string
  name: string
  size?: number
  body?: string
}

/** An invented email, with these attached. */
function eml(headers: Record<string, string>, body: string, attached: Part[] = [], name = 'mail.eml'): File {
  const head = { From: 'Coastal Air <no-reply@coastalair.example>', Subject: 'Your trip', Date: 'Thu, 03 Dec 2026 12:00:00 +0000', ...headers }
  const lines = [
    ...Object.entries(head).map(([k, v]) => `${k}: ${v}`),
    'Content-Type: multipart/mixed; boundary=b',
    '',
    '--b',
    'Content-Type: text/html; charset=utf-8',
    '',
    body,
    ...attached.flatMap((a) => [
      '--b',
      `Content-Type: ${a.type}`,
      `Content-Disposition: attachment; filename="${a.name}"`,
      '',
      a.body ?? 'x'.repeat(a.size ?? 30_000),
    ]),
    '--b--',
  ]
  return new File([lines.join('\r\n')], name, { type: 'message/rfc822' })
}

const pdf = (name: string): Part => ({ type: 'application/pdf', name })
const RECEIPT = '<p>December 2, 2026</p><table><tr><td>Ticket</td><td>$180.00</td></tr><tr><td>Total</td><td>$198.20</td></tr></table>'
const noPdf = () => Promise.reject(new Error('unexpected'))
const open = async (file: File, openPdf: (f: File) => Promise<Blob[]> = noPdf) => (await openEmail(file, openPdf)) as OpenedEmail

beforeEach(() => {
  drawn.mockReset()
  drawn.mockResolvedValue([new Blob(['page'])])
})

describe('openEmail', () => {
  it("reads an email's own text, with the merchant from its sender", async () => {
    const { fromText, pages } = await open(eml({}, RECEIPT))
    expect(fromText).toMatchObject({ merchant: 'Coastal Air', total: 198.2, date: '2026-12-02' })
    expect(fromText.totalIsGuess).toBeUndefined()
    expect(pages).toHaveLength(1)
  })

  it.each([
    ['Your receipt from Acme Books, Inc. #1234-5678', 'Acme Books'],
    ['Your order with Taco Palace', 'Taco Palace'],
    ['Receipt from December 2', 'Coastal Air'],
    ['Your receipt from Apple.', 'Apple'],
  ])('takes the merchant from "%s" when it names one', async (Subject, merchant) => {
    expect((await open(eml({ Subject }, RECEIPT))).fromText.merchant).toContain(merchant)
  })

  it('does not take whoever forwarded it for the merchant', async () => {
    const { fromText } = await open(
      eml(
        { From: 'Pat Example <pat@gmail.com>', Subject: 'Fwd: Your trip' },
        `<p>---------- Forwarded message ---------</p><p>From: Coastal Air Receipts &lt;no-reply@coastalair.example&gt;</p>${RECEIPT}`,
      ),
    )
    expect(fromText.merchant).toBe('Coastal Air')
  })

  it('does not take a greeting for the merchant', async () => {
    const html = `<p><img alt="Metro Ride"></p><p>December 2, 2026</p><h1>Thanks for riding, Pat</h1><p>Total $9.00</p><p>Metro Ride Inc., 1 Example St, San Francisco, CA 94103</p>`
    expect((await open(new File([html], 'x', { type: 'text/html' }))).fromText.merchant).toBe('Metro Ride')
  })

  it('names the chain when what was pasted opens with a greeting or a link', async () => {
    const pasted = async (html: string) => (await open(new File([html], 'Pasted email', { type: 'text/html' }))).fromText
    const ride = '<p>Thanks for riding, Sam</p><p>Total $16.50</p><p>Uber One credits earned</p><p>Trip fare $16.50</p><p>Uber Cash $16.50</p>'
    expect((await pasted(ride)).merchant).toBe('Uber')
    // Once may be the word.
    expect((await pasted('<p>Hi Sam,</p><p>Enterprise plan $20.00</p><p>Total $20.00</p>')).merchant).not.toBe('Enterprise')
    const ticket = '<p>Printer Friendly</p><p>Total Amount: 426.80 USD</p><p>SEA-SLC Alaska Airlines 2009</p><p>Issue date 29Dec25</p>'
    expect(await pasted(ticket)).toMatchObject({ merchant: 'Alaska Airlines', total: 426.8, date: '2025-12-29' })
  })

  it('works out the year from the weekday', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-01T12:00:00') })
    try {
      const on = async (day: string) => (await open(new File([`<p>Date: ${day} 02:45 PM</p><p>Total: $165.30</p>`], 'x', { type: 'text/html' }))).fromText.date
      expect(await on('Sun Dec 13')).toBe('2026-12-13')
      // Neither this year nor last, and still to come.
      expect(await on('Tue Dec 13')).toBeUndefined()
      expect(await on('Mon Feb 1')).toBeUndefined()
    } finally {
      vi.useRealTimers()
    }
  })

  it('goes by the day it was sent when it gives no date', async () => {
    expect((await open(eml({}, '<p>Thank you for your purchase today</p><p>Total $9.00</p>'))).fromText.date).toBe('2026-12-03')
  })

  it('settles day and month by the day it was sent', async () => {
    const body = '<p>Thank you for your purchase</p><p>03/12/2026</p><p>Total 9.00</p>'
    const { fromText } = await open(eml({}, body))
    expect(fromText.date).toBe('2026-12-03')
    expect(fromText.otherDate).toBeUndefined()
  })

  it('puts an attached PDF on the same expense, and says when one is left out', async () => {
    const openPdf = (f: File) => (f.name === 'ok.pdf' ? Promise.resolve([new Blob(['1']), new Blob(['2'])]) : Promise.reject(new Error('locked')))
    const { pages } = await open(eml({}, RECEIPT, [pdf('ok.pdf'), pdf('locked.pdf')]), openPdf)
    expect(pages).toHaveLength(3)
    expect(drawn.mock.calls[0][0].attached).toBe('ok.pdf, locked.pdf (not included)')
  })

  it('gives back the one receipt an email only carries', async () => {
    const opened = await openEmail(eml({}, '<p>Your receipt is attached.</p>', [pdf('r.pdf')]), noPdf)
    expect(opened).toBeInstanceOf(File)
    expect((opened as File).name).toBe('r.pdf')
  })

  it('says what to do about several, an old Outlook file, and an empty one', async () => {
    await expect(open(eml({}, '<p>See attached.</p>', [pdf('a.pdf'), pdf('b.pdf')]))).rejects.toThrow(/2 receipts/)
    await expect(open(new File(['x'], 'mail.msg'))).rejects.toThrow(/Outlook/)
    await expect(open(eml({}, ''))).rejects.toThrow(/no text/)
  })
})

describe('receiptFiles', () => {
  const names = async (files: File[]) => (await receiptFiles(files)).map((f) => f.name)

  it('takes the receipts out of an email that only carries them, and leaves the rest', async () => {
    const photo = new File(['x'], 'a.jpg', { type: 'image/jpeg' })
    const carrier = eml({}, '<p>Receipts from the trip</p>', [
      pdf('one.pdf'),
      { type: 'image/jpeg', name: 'two.jpg' },
      { type: 'image/png', name: 'signature.png', size: 900 },
    ])
    expect(await names([photo, carrier, eml({}, RECEIPT, [pdf('same.pdf')], 'own.eml')])).toEqual(['a.jpg', 'one.pdf', 'two.jpg', 'own.eml'])
  })

  it('opens emails forwarded as attachments', async () => {
    const inner = (n: number) => `From: shop@example.com\r\nSubject: ${n}\r\n\r\nThank you for your order\r\nTotal $${n}.00`
    const outer = eml({}, '<p>Both attached</p>', [
      { type: 'message/rfc822', name: 'one.eml', body: inner(1) },
      { type: 'message/rfc822', name: 'two.eml', body: inner(2) },
    ])
    expect(await names([outer])).toEqual(['one.eml', 'two.eml'])
  })
})

describe('textAsReceipt', () => {
  it('takes what has an amount in it, as the web page when there is one', () => {
    expect(textAsReceipt(RECEIPT, 'Total $198.20')?.type).toBe('text/html')
    expect(textAsReceipt('', 'Coastal Air ticket receipt\nTotal $198.20')?.type).toBe('text/plain')
  })

  it('refuses what has none', () => {
    expect(textAsReceipt('', 'https://example.com/receipts/view/abcdefgh')).toBeNull()
    expect(textAsReceipt('', '')).toBeNull()
  })
})
