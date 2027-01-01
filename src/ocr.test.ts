import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { betterTotal, parseReceiptText, receiptFromText } from './ocr'
import { TESSERACT_DIR } from './engineDirs'

// The real library would be loaded (and a real worker started) just to read
// the options it was handed, so it is replaced with a recorder.
const { createWorker } = vi.hoisted(() => ({ createWorker: vi.fn() }))
vi.mock('tesseract.js', () => ({ createWorker }))

/**
 * tesseract.js defaults all three of these to a jsdelivr CDN — the worker
 * script, the WASM core, and the language data. Nothing about self-hosting is
 * automatic: it is these three lines in src/ocr.ts and nothing else. Delete
 * any one of them and the app silently starts downloading part of its OCR
 * engine from a third party the first time someone scans a receipt.
 *
 * That is not only a supply-chain question. docs/privacy.html section 5 tells
 * the reader that both engines "are served from this app's own address — the
 * app does not load code from external CDNs", and the CSP's `script-src 'self'`
 * would block the load, so the failure mode is a published false statement
 * plus a scanner that no longer works. The overrides had no test at all.
 */
describe('OCR engine assets are self-hosted', () => {
  beforeEach(() => {
    vi.resetModules()
    createWorker.mockReset()
    createWorker.mockResolvedValue({
      recognize: vi.fn().mockResolvedValue({ data: { text: '' } }),
    })
  })

  async function workerOptions(): Promise<Record<string, string>> {
    const { extractReceipt } = await import('./ocr')
    await extractReceipt(new Blob(['receipt']))
    expect(createWorker).toHaveBeenCalledTimes(1)
    return createWorker.mock.calls[0][2] as Record<string, string>
  }

  it.each(['workerPath', 'corePath', 'langPath'])(
    'overrides %s with a path under the app\'s own base URL',
    async (option) => {
      const options = await workerOptions()
      const value = options[option]
      expect(typeof value).toBe('string')
      expect(value.startsWith(import.meta.env.BASE_URL)).toBe(true)
      // Nothing with a scheme, and nothing protocol-relative — either would
      // leave the app's origin however the string was built.
      expect(value).not.toMatch(/^(?:[a-z][a-z0-9+.-]*:)?\/\//i)
      expect(value).not.toMatch(/jsdelivr|unpkg|cdn/i)
    },
  )

  it('points all three at the vendored, versioned copy under /tesseract', async () => {
    const options = await workerOptions()
    const base = `${import.meta.env.BASE_URL}${TESSERACT_DIR}`
    expect(base).toMatch(/tesseract\/\d/)
    expect(options.workerPath).toBe(`${base}/worker.min.js`)
    expect(options.corePath).toBe(base)
    expect(options.langPath).toBe(base)
    // The cached copy is keyed by this, so a new model is a new entry rather
    // than the old one silently reused (see src/ocrCache.test.ts).
    expect(options.cachePath).toBe(TESSERACT_DIR)
  })
})

describe('parseReceiptText dates', () => {
  it.each([
    ['ISO', 'Store\n2026-07-18', '2026-07-18'],
    ['US month first', 'Store\n07/18/2026', '2026-07-18'],
    ['day first when the first number cannot be a month', 'Store\n18/07/2026', '2026-07-18'],
    ['two-digit year', 'Store\n07-18-26', '2026-07-18'],
    ['month name first', 'Store\nJul 18, 2026', '2026-07-18'],
    ['day first with a month name', 'Store\n18 July 2026', '2026-07-18'],
    ['month name first, after an amount', 'Store\n$25.12 July 18, 2026', '2026-07-18'],
  ])('reads a %s date', (_label, text, expected) => {
    expect(parseReceiptText(text).date).toBe(expected)
  })

  it('rejects a day the month does not have instead of rolling it into the next month', () => {
    expect(parseReceiptText('Store\n04/31/2026').date).toBeUndefined()
  })

  it('skips a dotted phone number and finds the real date further down', () => {
    const text = ['Boulangerie', 'Tel 01.23.45.67.89', '2026-07-18'].join('\n')
    expect(parseReceiptText(text).date).toBe('2026-07-18')
  })

  it('does not read a month inside a longer word', () => {
    expect(parseReceiptText('Walmart 2041\nSupermarket 2026').date).toBeUndefined()
  })

  it('does not accept a date in the future', () => {
    expect(parseReceiptText('Trans 04-12-0033\n2026-07-18').date).toBe('2026-07-18')
  })

  it('takes the earliest date, which on a folio is the arrival rather than the printing', () => {
    const text = ['Lakeside Inn', 'Date: 03/09/26', 'Arrival Date: 03/02/26', 'Departure Date: 03/05/26', 'Total 312.40']
    expect(parseReceiptText(text.join('\n')).date).toBe('2026-03-02')
  })

  it('ignores a date far earlier than the rest, as a misread year', () => {
    expect(parseReceiptText('Store\n2026-07-18\nPrinted 2025-07-18').date).toBe('2026-07-18')
  })

  it('reads a month name with no space before the day, as OCR sometimes gives it', () => {
    expect(parseReceiptText('Mar14,2026, 10:25AM Receipt #10000001').date).toBe('2026-03-14')
  })

  it('reads a day written with an ordinal', () => {
    expect(parseReceiptText('Departing: Mar 2nd, 2026 06:00AM').date).toBe('2026-03-02')
  })
})

describe('parseReceiptText time', () => {
  it.each([
    ['24-hour', 'Store\n2026-07-18 14:22', '14:22'],
    ['with seconds', 'Store\n07/18/2026 14:22:09', '14:22'],
    ['PM glued to the minutes', 'Mar14,2026, 10:25PM Receipt #10000001', '22:25'],
    ['a.m. with dots', 'Store\nJul 18, 2026 7:05 a.m.', '07:05'],
    ['12 AM as midnight', 'Store\n2026-07-18 12:10 AM', '00:10'],
    ['12 PM as noon', 'Store\n2026-07-18 12:10 PM', '12:10'],
  ])('reads a %s time', (_label, text, expected) => {
    expect(parseReceiptText(text).time).toBe(expected)
  })

  it('prefers the time on the date line to one elsewhere', () => {
    const text = ['Diner', 'Open 7:00 AM - 9:00 PM', 'Total 18.40', '07/18/2026 19:42']
    expect(parseReceiptText(text.join('\n')).time).toBe('19:42')
  })

  it('falls back to the first time when no line has a date', () => {
    expect(parseReceiptText('Cafe\nTime: 08:15\nTotal 4.50').time).toBe('08:15')
  })

  it('does not read an amount, an impossible time or a reference as one', () => {
    expect(parseReceiptText('Store\nTotal 12.30').time).toBeUndefined()
    expect(parseReceiptText('Store\n2026-07-18 25:10').time).toBeUndefined()
    expect(parseReceiptText('Store\nRef 0412:3051').time).toBeUndefined()
    expect(parseReceiptText('Store\n13:05 PM').time).toBeUndefined()
  })
})

describe('parseReceiptText merchant', () => {
  it('keeps accented letters', () => {
    expect(parseReceiptText('Café Rouge\nTotal 4.50').merchant).toBe('Café Rouge')
  })

  it('keeps the combining marks a script writes vowels with', () => {
    expect(parseReceiptText('किराना स्टोर\nTotal 20.00').merchant).toBe('किराना स्टोर')
  })

  it('accepts a two-letter brand', () => {
    expect(parseReceiptText('H&M\n12 High Street\nTotal 20.00').merchant).toBe('H&M')
  })
})

describe('parseReceiptText', () => {
  // The integer part of an amount was once capped at three digits with no
  // left boundary, so these lost their leading digits (234.56, 0, 345).
  it.each([
    ['Total 1234.56', 1234.56],
    ['Total 1000.00', 1000],
    ['TOTAL $12345.00', 12345],
    ['Total 1,234.56', 1234.56],
    ['Total 1.234,56', 1234.56],
    ['Total €19,50', 19.5],
  ])('reads the whole amount in %j', (line, expected) => {
    expect(parseReceiptText(`Store\n${line}`).total).toBe(expected)
  })

  it('ignores a keyword line reading 0.00 when there is a real amount', () => {
    // No other keyword line: before the fix, the 0.00 was taken as the total.
    const text = ['Cafe', 'Coffee 4.50', 'Balance due 0.00'].join('\n')
    expect(parseReceiptText(text).total).toBe(4.5)
  })

  it('does not take the day and month of a dotted date for an amount', () => {
    const text = ['Shop', '18.07.2026', 'Coffee 3.50', 'Bagel 4.25'].join('\n')
    expect(parseReceiptText(text).total).toBe(4.25)
  })

  it('picks the largest keyword-matched total over a plain subtotal', () => {
    const text = ['Joe\'s Diner', 'Subtotal 18.00', 'Tax 1.50', 'Total 19.50'].join('\n')
    expect(parseReceiptText(text).total).toBe(19.5)
  })

  it('ignores discount/tax lines that happen to say "total"', () => {
    const text = ['Joe\'s Diner', 'Total Savings 5.00', 'Total Tax 2.00', 'Total 22.00'].join('\n')
    expect(parseReceiptText(text).total).toBe(22)
  })

  it('parses an ISO date', () => {
    expect(parseReceiptText('Store\n2026-07-18\nTotal 10.00').date).toBe('2026-07-18')
  })

  it('parses a US-style month/day/year date', () => {
    expect(parseReceiptText('Store\n07/18/2026\nTotal 10.00').date).toBe('2026-07-18')
  })

  it('picks the first plausible line as the merchant', () => {
    expect(parseReceiptText('STARBUCKS\n123 Main St\nTotal 5.00').merchant).toBe('Starbucks')
  })

  it('does not let an earlier price line poison a later merchant check (regression)', () => {
    // Before the fix, MONEY_RE.test() (a stateful `g`-flag regex) left a
    // non-zero lastIndex after matching "12.34" on the first line, causing
    // the match on "42.00 Foods" to be missed and that line wrongly picked
    // as the merchant.
    const text = ['Roma 12.34', '42.00 Foods', 'Total 42.00'].join('\n')
    expect(parseReceiptText(text).merchant).not.toBe('42.00 Foods')
  })

  it('skips lines that are mostly digits or too long to be a merchant name', () => {
    const text = ['0000123456789', 'Corner Bakery', 'Total 8.00'].join('\n')
    expect(parseReceiptText(text).merchant).toBe('Corner Bakery')
  })

  it('passes over a greeting line to the store name below it', () => {
    // Until 1.19.0 the first short line won, and this read "Welcome".
    const text = ['*** WELCOME ***', 'Starbucks', '123 Main St', 'Total 5.00'].join('\n')
    expect(parseReceiptText(text).merchant).toBe('Starbucks')
  })

  it('takes the name from "receipt for ..." over the app name above it', () => {
    const text = ['Mar 3, 2026', 'Food Courier 2:15 PM', "Here's your receipt for Taco Palace (12 Elm St).", 'Total $21.40']
    expect(parseReceiptText(text.join('\n')).merchant).toBe('Taco Palace')
  })

  it("takes an emailed receipt's sender name, without the mailbox word", () => {
    const text = [
      'eTicket Itinerary and Receipt for Confirmation ABC123',
      'From: Coastal Air Receipts <receipts@coastal.example>',
      'Date: Wed, Mar 4, 2026, 9:10 AM',
      'Total 35.00',
    ]
    expect(parseReceiptText(text.join('\n')).merchant).toBe('Coastal Air')
  })

  it('does not take the customer an order is for as the merchant', () => {
    expect(parseReceiptText('Corner Bakery\nOrder for Jane Doe\nTotal 9.75').merchant).toBe('Corner Bakery')
    expect(parseReceiptText('Your order from Taco Palace\nTotal 9.75').merchant).toBe('Taco Palace')
  })

  it('takes the name from "Thank you for choosing ..."', () => {
    expect(parseReceiptText('Thank you for choosing Coastal Air.\nTotal 20.00').merchant).toBe('Coastal Air')
  })

  it('cuts a field label off the end of the name line', () => {
    expect(parseReceiptText('ACME CAR RENTAL CORPORATION Rental Agreement No: 1234567\nTotal 10.00').merchant).toBe(
      'Acme Car Rental Corporation',
    )
    expect(parseReceiptText('Lakeside Inn & Suites Account: 1234567890\nTotal 10.00').merchant).toBe(
      'Lakeside Inn & Suites',
    )
  })

  it('drops a lone digit read in front of the name', () => {
    expect(parseReceiptText('4 Lakeside Inn & Suites\nTotal 10.00').merchant).toBe('Lakeside Inn & Suites')
  })

  it('leaves the merchant empty rather than take an address, a date or a till field', () => {
    const text = ['Receipt', 'Mar 3, 2026', '100 Main Avenue, Ste A', 'Millbrook, ST 12345', 'Server: Pat', 'Check #6 Table B4', 'Total 41.10']
    expect(parseReceiptText(text.join('\n')).merchant).toBeUndefined()
  })

  it('stops at the first priced line instead of taking an item', () => {
    const text = ['Receipt', 'Blueberry Muffin $4.50', 'Orange Juice', 'Total 9.75']
    expect(parseReceiptText(text.join('\n')).merchant).toBeUndefined()
  })

  it('does not take the town the store is in for its name', () => {
    const text = ['Millbrook | #100', '10 Oak Dr', 'Millbrook, ST 12345', 'Total 30.00']
    expect(parseReceiptText(text.join('\n')).merchant).toBeUndefined()
  })

  it('knows the town line even when OCR misreads a digit of the ZIP', () => {
    const text = ['Millbrook | #100', '10 Oak Dr', 'Millbrook, ST B2345', 'Total 30.00']
    expect(parseReceiptText(text.join('\n')).merchant).toBeUndefined()
  })

  it('accepts a one-word name read with little confidence, but not a line of fragments', () => {
    const line = (words: [string, number][]) => ({ text: words.map(([w]) => w).join(' '), words: words.map(([text, confidence]) => ({ text, confidence })) })
    const fragments = [line([['VRN', 45], ['QLT', 47], ['ZO', 44]]), line([['Total', 96], ['9.10', 96]])]
    expect(parseReceiptText(fragments.map((l) => l.text).join('\n'), fragments).merchant).toBeUndefined()
    const logo = [line([['FUELMART', 47]]), line([['Total', 96], ['9.10', 96]])]
    expect(parseReceiptText(logo.map((l) => l.text).join('\n'), logo).merchant).toBe('Fuelmart')
  })

  it("does not take a chain's town and store number line for its name", () => {
    expect(parseReceiptText('Millbrook | #4410\n10 Oak Dr\nTotal 30.00').merchant).toBeUndefined()
  })

  it('knows a city line by its shape when OCR has mangled the state and ZIP', () => {
    const line = (words: [string, number][]) => ({ text: words.map(([w]) => w).join(' '), words: words.map(([text, confidence]) => ({ text, confidence })) })
    const lines = [
      line([['Vrn', 20], ['Ka', 10]]),
      line([['MILLBROOK', 90]]),
      line([['12', 30], ['OAK', 90], ['ST', 90]]),
      line([['Millbrook,', 80], ['&T', 70], ['2Q425', 80]]),
      line([['Total', 96], ['30.00', 96]]),
    ]
    // Not the town above its own city line, not the street with its number
    // trimmed off as noise, and not the city line itself.
    expect(parseReceiptText(lines.map((l) => l.text).join('\n'), lines).merchant).toBeUndefined()
  })

  it('finds a name given only in the footer, above the street address', () => {
    const text = [
      'Pickup order #12AB confirmed!',
      'Order Summary',
      '1 Burger $12.00',
      'Total $14.20',
      'Taco Palace Co. Taco Palace Co.',
      '10 Oak St. Suite 2, Millbrook, ST 12345',
    ]
    expect(parseReceiptText(text.join('\n')).merchant).toBe('Taco Palace Co.')
  })

  it("uses OCR confidence to skip a photo's background and trim it off a line's edges", () => {
    const line = (words: [string, number][]) => ({ text: words.map(([w]) => w).join(' '), words: words.map(([text, confidence]) => ({ text, confidence })) })
    const lines = [
      line([['Vrn', 20], ['Ka', 10], ['Tt', 15], ['OQX', 30]]),
      line([['ae', 30], ['Millbrook', 90], ['Corner', 90], ['Diner', 90], ['j', 5]]),
      line([['Total', 96], ['9.10', 96]]),
    ]
    const text = lines.map((l) => l.text).join('\n')
    expect(parseReceiptText(text, lines).merchant).toBe('Millbrook Corner Diner')
  })

  // The "¥" a sideways photo is misread into set the currency of the amount
  // the person then typed.
  it('gives no currency when it found no amount', () => {
    const { total, currency } = parseReceiptText('VSIA\n¥ VLOL\nxe] )')
    expect(total).toBeUndefined()
    expect(currency).toBeUndefined()
    expect(parseReceiptText('Total ¥1,980').currency).toBe('JPY')
  })

  it('parses a comma-decimal, currency-symbol total (European format)', () => {
    const text = ['Cafe Central', 'Total €19,50'].join('\n')
    expect(parseReceiptText(text).total).toBe(19.5)
  })

  it('parses a pound-sterling total', () => {
    const text = ['Corner Shop', 'Total £7.99'].join('\n')
    expect(parseReceiptText(text).total).toBe(7.99)
  })
})

describe('parseReceiptText total, checked against the other lines', () => {
  const total = (lines: string[]) => parseReceiptText(lines.join('\n')).total

  it('restores a decimal point OCR lost when the result agrees with subtotal plus tax', () => {
    // A larger printed total earlier on does not outweigh the reading that agrees.
    expect(total(['Corner Bakery', 'Total 300.00', 'Subtotal 186.96', 'Tax 15.42', 'TOTAL 20238'])).toBe(202.38)
  })

  it('reads a "$" taken for a digit off the total when that agrees with subtotal plus tax', () => {
    expect(total(['Corner Bakery', 'SUBTOTAL 9.26', 'TAX 0.65', 'TOTAL 49.91'])).toBe(9.91)
  })

  it('checks a total against the card payment', () => {
    expect(total(['Corner Bakery', 'Total 300.00', 'TOTAL $22233', 'VISA ****1234 $222.33'])).toBe(222.33)
  })

  it('keeps the printed total when a tip makes it more than subtotal plus tax', () => {
    expect(total(['Corner Bakery', 'Subtotal 30.00', 'Tax 2.40', 'Tip 6.00', 'Total 38.40'])).toBe(38.4)
  })

  it('keeps a total printed after a tip over the one before it that agrees', () => {
    const lines = ['Corner Bakery', 'Subtotal 30.00', 'Tax 2.40', 'Total 32.40', 'Tip 6.00', 'Grand Total 38.40']
    expect(total(lines)).toBe(38.4)
  })

  it('adds up several tax lines, or uses the total tax line when there is one', () => {
    expect(total(['Corner Bakery', 'Subtotal 100.00', 'State Tax 6.00', 'Local Tax 2.00'])).toBe(108)
    // The total tax line wins over adding up the lines: these add up to 16.
    expect(total(['Corner Bakery', 'Subtotal 100.00', 'Tax 8.00', 'Tax 8.00', 'Total Tax 8.00'])).toBe(108)
    expect(total(['Corner Bakery', 'Subtotal 100.00', 'Taxable amount 100.00', 'Tax 8.00'])).toBe(108)
  })

  it('checks distinct tax lines only together', () => {
    // 100 + 6 agrees with the first total; only 100 + 6 + 2 is the tax.
    const lines = ['Corner Bakery', 'Total 106.00', 'Subtotal 100.00', 'State Tax 6.00', 'Local Tax 2.00', 'TOTAL 10800']
    expect(total(lines)).toBe(108)
  })

  it('does not take two different taxes of the same amount for one printed twice', () => {
    const lines = ['Corner Bakery', 'Total 104.00', 'Subtotal 100.00', 'State Tax 4.00', 'Local Tax 4.00', 'TOTAL 10800']
    expect(total(lines)).toBe(108)
  })

  it('checks a tax line printed twice, word for word, once', () => {
    // 100 + 8 + 8 agrees with nothing; 100 + 8 agrees with the total.
    expect(total(['Corner Bakery', 'Subtotal 100.00', 'Tax 8.00', 'Tax 8.00', 'Total 300.00', 'TOTAL 10800'])).toBe(108)
  })

  it('checks a total against a tax of 0.00', () => {
    expect(total(['Corner Bakery', 'Subtotal 9.91', 'Tax 0.00', 'TOTAL 49.91'])).toBe(9.91)
  })

  it('never takes a tax rate for money', () => {
    expect(total(['Corner Bakery', 'Subtotal 20.00', 'Tax 8.25% 1.65', 'Total 21.65'])).toBe(21.65)
    expect(total(['Corner Bakery', 'Tax 8.25%'])).toBeUndefined()
  })

  it('does not take cash handed over or change for the total', () => {
    expect(total(['Corner Bakery', 'Coffee 4.50', 'CASH 20.00', 'CHANGE 15.50'])).toBe(4.5)
  })

  it('adds subtotal and tax when no total line was read', () => {
    expect(total(['Corner Bakery', 'Subtotal 106.95', 'Tax 8.82'])).toBe(115.77)
  })

  it('reads "TOTAL" as OCR misspells it', () => {
    expect(total(['Corner Bakery', 'SUBTOTAL $131.34', 'TAX $9.10', 'TOTAS $140.53'])).toBe(140.53)
  })

  it('does not repair three digits of noise at the end of a total line', () => {
    expect(total(['Corner Bakery', 'Paper 50.16', 'Total Ti aad i900'])).toBe(50.16)
  })
})

describe('receiptFromText', () => {
  const invoice = ['Acme Car Rental', 'Invoice Date: 03/05/2026', 'Rental charges 150.00', 'Tax 12.00', 'Total Amount Due 162.00'].join('\n')

  it('reads a receipt from a PDF text layer', async () => {
    const { receiptFromText } = await import('./ocr')
    expect(receiptFromText(invoice)).toMatchObject({ merchant: 'Acme Car Rental', date: '2026-03-05', total: 162 })
  })

  it('refuses text too short to be a receipt, such as a stamped page number', async () => {
    const { receiptFromText } = await import('./ocr')
    expect(receiptFromText('Page 1 of 1  1.00')).toBeNull()
  })

  it('refuses text with no amount, so OCR can still look at the picture', async () => {
    const { receiptFromText } = await import('./ocr')
    expect(receiptFromText('Scanned with the office copier on the third floor')).toBeNull()
  })

  it('refuses text from a font with no Unicode map', async () => {
    const { receiptFromText } = await import('./ocr')
    // Private-use code points, as such fonts produce, mixed into real text.
    expect(receiptFromText(`${invoice}\n\ue001\ue002\ue003`)).toBeNull()
    expect(receiptFromText(invoice.replace(/[a-z]/g, '\ufffd'))).toBeNull()
  })

  it('refuses text that is mostly symbols', async () => {
    const { receiptFromText } = await import('./ocr')
    expect(receiptFromText(`${invoice}\n${'¤¦§¨©ª«¬®¯°±²³'.repeat(6)}`)).toBeNull()
  })
})

describe('extractReceipt', () => {
  const page = (text: string) => ({ data: { text, blocks: null } })

  beforeEach(() => {
    vi.resetModules()
    createWorker.mockReset()
  })

  it('asks the engine for word confidences as well as the text', async () => {
    const recognize = vi.fn().mockResolvedValue(page('Store\nTotal 5.00'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    await extractReceipt(new Blob(['receipt']))
    expect(recognize.mock.calls[0][2]).toEqual({ text: true, blocks: true })
  })

  it('reads further pages of a scan only until it finds a total', async () => {
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(page('Coastal Air\nItinerary, Mar 2, 2026'))
      .mockResolvedValueOnce(page('Bag fee\nTotal 35.00'))
      .mockResolvedValueOnce(page('Conditions of carriage'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    const got = await extractReceipt([new Blob(['1']), new Blob(['2']), new Blob(['3'])])
    expect(recognize).toHaveBeenCalledTimes(2)
    expect(got).toMatchObject({ merchant: 'Coastal Air', date: '2026-03-02', total: 35 })
  })

  it('does not stop at a page whose only amount is the largest number on it', async () => {
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(page('Coastal Air\nFare 100.00\nTax 12.00'))
      .mockResolvedValueOnce(page('Total 112.00'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    const got = await extractReceipt([new Blob(['1']), new Blob(['2'])])
    expect(recognize).toHaveBeenCalledTimes(2)
    expect(got.total).toBe(112)
  })

  it('falls back to the largest amount when no page has a total line', async () => {
    const recognize = vi.fn().mockResolvedValueOnce(page('Coastal Air\nFare 100.00')).mockResolvedValueOnce(page('Conditions'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    const got = await extractReceipt([new Blob(['1']), new Blob(['2'])])
    expect(recognize).toHaveBeenCalledTimes(2)
    expect(got.total).toBe(100)
  })

  it('reads at most five pages', async () => {
    const recognize = vi.fn().mockResolvedValue(page('Terms and conditions'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    await extractReceipt(Array.from({ length: 8 }, () => new Blob(['page'])))
    expect(recognize).toHaveBeenCalledTimes(5)
  })
})

describe('extractReceipt second reading for dotted print', () => {
  // One block holding the given lines, as tesseract.js reports them.
  const read = (rows: [string, number][][]) => ({
    data: {
      text: rows.map((r) => r.map(([w]) => w).join(' ')).join('\n'),
      blocks: [
        {
          paragraphs: [
            { lines: rows.map((r) => ({ text: r.map(([w]) => w).join(' '), words: r.map(([text, confidence]) => ({ text, confidence })) })) },
          ],
        },
      ],
    },
  })
  const joined = new Blob(['joined'])
  const cleaned = new Blob(['cleaned'])
  // Each test sets whether a cleaned-up copy can be made.
  const cleanUp = vi.fn<() => Promise<Blob | null>>()

  beforeEach(() => {
    vi.resetModules()
    createWorker.mockReset()
    cleanUp.mockReset().mockResolvedValue(null)
    vi.doMock('./ocrPrep', () => ({
      invertDarkBands: (image: Blob) => Promise.resolve(image),
      joinDots: () => Promise.resolve(joined),
      cleanUp,
    }))
  })
  afterEach(() => vi.doUnmock('./ocrPrep'))

  it('reads an unsure page again with the dots joined, and keeps the clearer reading', async () => {
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(read([[['VRN', 30], ['Q', 20], ['LT', 25]], [['Total', 40], ['3O.0O', 30]]]))
      .mockResolvedValueOnce(read([[['FUELMART', 85]], [['Total', 90], ['30.00', 88]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    const got = await extractReceipt(new Blob(['receipt']))
    expect(recognize).toHaveBeenCalledTimes(2)
    expect(recognize.mock.calls[1][0]).toBe(joined)
    expect(got).toMatchObject({ merchant: 'Fuelmart', total: 30 })
  })

  it('keeps the first reading when the second reads less with confidence, even if its average is higher', async () => {
    // A photo on a textured table: the first reading has the name and a lot
    // of low-confidence noise; the second drops the noise and the name.
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(
        read([[['ii', 5], ['mm', 6], ['rr', 4]], [['oo', 10], ['ed', 12], ['Taco', 95], ['Palace', 93]], [['fe', 8], ['Total', 95], ['9.75', 95]]]),
      )
      .mockResolvedValueOnce(read([[['Tao', 82], ['Pal', 81]], [['Total', 90], ['9.75', 90]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    expect((await extractReceipt(new Blob(['receipt']))).merchant).toBe('Taco Palace')
    expect(recognize).toHaveBeenCalledTimes(2)
  })

  it('keeps the first reading when neither reads anything with confidence', async () => {
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(read([[['Corner', 66], ['Bakery', 66]], [['Total', 66], ['9.75', 66]]]))
      .mockResolvedValueOnce(read([[['Comer', 72], ['Bakeny', 72]], [['Total', 72], ['9.75', 72]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    expect((await extractReceipt(new Blob(['receipt']))).merchant).toBe('Corner Bakery')
    expect(recognize).toHaveBeenCalledTimes(2)
  })

  it('keeps the first reading when the second one fails', async () => {
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(read([[['Corner', 66], ['Bakery', 66]], [['Total', 66], ['9.75', 66]]]))
      .mockRejectedValueOnce(new Error('worker crashed'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    await expect(extractReceipt(new Blob(['receipt']))).resolves.toMatchObject({ merchant: 'Corner Bakery', total: 9.75 })
    expect(recognize).toHaveBeenCalledTimes(2)
  })

  it('still fails when the first reading fails', async () => {
    const recognize = vi.fn().mockRejectedValueOnce(new Error('worker crashed'))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    await expect(extractReceipt(new Blob(['receipt']))).rejects.toThrow('worker crashed')
  })

  it('reads a cleaned-up copy when the dot-joined one is no clearer, and keeps it when it is', async () => {
    cleanUp.mockResolvedValue(cleaned)
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(read([[['Comer', 50], ['Bakey', 50]], [['Tota', 40], ['9.7S', 30]]]))
      .mockResolvedValueOnce(read([[['C0mer', 45]], [['T0ta', 40]]]))
      .mockResolvedValueOnce(read([[['Corner', 92], ['Bakery', 92]], [['Total', 95], ['9.75', 95]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    const got = await extractReceipt(new Blob(['receipt']))
    expect(recognize).toHaveBeenCalledTimes(3)
    expect(recognize.mock.calls[2][0]).toBe(cleaned)
    expect(got).toMatchObject({ merchant: 'Corner Bakery', total: 9.75 })
  })

  it('does not read the cleaned-up copy when the dot-joined one already won', async () => {
    cleanUp.mockResolvedValue(cleaned)
    const recognize = vi
      .fn()
      .mockResolvedValueOnce(read([[['VRN', 30], ['Q', 20], ['LT', 25]], [['Total', 40], ['3O.0O', 30]]]))
      .mockResolvedValueOnce(read([[['FUELMART', 85]], [['Total', 90], ['30.00', 88]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    await extractReceipt(new Blob(['receipt']))
    expect(recognize).toHaveBeenCalledTimes(2)
    expect(cleanUp).not.toHaveBeenCalled()
  })

  it('fills a field the clearer reading left empty from the first reading', async () => {
    cleanUp.mockResolvedValue(cleaned)
    const recognize = vi
      .fn()
      // The first reading has the date; the clearer one loses it.
      .mockResolvedValueOnce(read([[['Comer', 50], ['Bakey', 50]], [['2026-03-14', 60]], [['Tota', 40], ['9.7S', 30]]]))
      .mockResolvedValueOnce(read([[['C0mer', 45]]]))
      .mockResolvedValueOnce(read([[['Corner', 92], ['Bakery', 92]], [['Total', 95], ['9.75', 95]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    expect(await extractReceipt(new Blob(['receipt']))).toMatchObject({ merchant: 'Corner Bakery', date: '2026-03-14', total: 9.75 })
  })

  it('reads a confident page only once', async () => {
    const recognize = vi.fn().mockResolvedValueOnce(read([[['Corner', 95], ['Bakery', 95]], [['Total', 96], ['9.75', 96]]]))
    createWorker.mockResolvedValue({ recognize })
    const { extractReceipt } = await import('./ocr')
    await extractReceipt(new Blob(['receipt']))
    expect(recognize).toHaveBeenCalledTimes(1)
  })
})

describe('sureLetters', () => {
  it('counts the letters and digits of words read with confidence 80 or more', async () => {
    const { sureLetters } = await import('./ocr')
    const words = (pairs: [string, number][]) => [{ text: '', words: pairs.map(([text, confidence]) => ({ text, confidence })) }]
    expect(sureLetters(words([['Bakery', 90], ['9.75', 80], ['noise', 79]]))).toBe(9)
  })
})

describe('readingConfidence', () => {
  it('weighs each word by its letters and digits, and scores an empty page 0', async () => {
    const { readingConfidence } = await import('./ocr')
    const words = (pairs: [string, number][]) => [{ text: '', words: pairs.map(([text, confidence]) => ({ text, confidence })) }]
    expect(readingConfidence(words([['Bakery', 90], ['|', 0]]))).toBe(90)
    expect(readingConfidence(words([['ab', 90], ['abcdef', 50]]))).toBe(60)
    expect(readingConfidence([])).toBe(0)
  })
})

describe('patterns found on real receipts', () => {
  const total = (...lines: string[]) => parseReceiptText(lines.join('\n')).total
  const merchant = (...lines: string[]) => parseReceiptText(lines.join('\n')).merchant
  const date = (line: string) => parseReceiptText(line).date

  it('does not take the total saved for the total paid', () => {
    expect(total('**** BALANCE 41.18', 'PAYMENT AMOUNT 41.18', 'YOUR SAVINGS', 'Store Savings 7.30', 'Total 7.30')).toBe(41.18)
  })

  it('keeps a total that comes after the savings', () => {
    expect(total('Your Savings', 'Coupon 2.00', 'Total 12.40')).toBe(12.4)
  })

  it('reads a grocery balance as the total, but not a gift card balance', () => {
    expect(total('Milk 3.10', 'Cash back 40.00', '**** BALANCE 23.10')).toBe(23.1)
    expect(total('Total 9.50', 'Gift card balance 40.50')).toBe(9.5)
  })

  it('leaves out the totals of suggested tips', () => {
    expect(total('Subtotal $10.00', 'Tax $0.80', '$10.80', '18%: (Tip $1.80 Total $12.60)', '20%: (Tip $2.00 Total $12.80)')).toBe(10.8)
  })

  it('takes the card slip over a total nothing else agrees with', () => {
    expect(total('TOTAL $38.14', 'Debit Card $28.14', 'USD$ 28.14')).toBe(28.14)
  })

  it('keeps the total of a bill split between cards', () => {
    expect(total('Burger 25.00', 'Steak 25.00', 'TOTAL 50.00', 'VISA 25.00', 'VISA 25.00')).toBe(50)
    expect(total('TOTAL $60.00', 'Visa ****1111 $20.00', 'Visa ****2222 $20.00', 'Mastercard $20.00')).toBe(60)
    // The odd cent, and a third share paid in cash.
    expect(total('TOTAL $50.00', 'Visa $16.67', 'Visa $16.67', 'Amex $16.66')).toBe(50)
    expect(total('TOTAL $60.00', 'Visa $20.00', 'Visa $20.00', 'Cash $20.00')).toBe(60)
  })

  it('adds up the payments on a hotel bill settled in full', () => {
    const bill = ['GUEST ROOM $100.00', 'STATE TAX $9.00', 'Credit: ****1111 ($109.00)', 'GUEST ROOM $100.00', 'STATE TAX $9.00']
    expect(total(...bill, 'Credit: ****1111 ($109.00)', '** BALANCE ** $0.00')).toBe(218)
    // The "$" in the parentheses read as an 8.
    expect(total(...bill, 'Credit: ****1111 (8109.00)', '** BALANCE ** $0.00')).toBe(218)
  })

  it('reads a tax whose dollar sign became an 8', () => {
    expect(total('SUB-TOTAL $12.00', 'TAX 81.08', 'Tota) $13.08')).toBe(13.08)
  })

  it('reads misread subtotal and amount due labels', () => {
    expect(total('Stotal: $30.00', 'Amt Due: $36.20')).toBe(36.2)
    expect(total('Sutotal 11.00', 'Tax 0.90', 'otal: 11.90')).toBe(11.9)
  })

  it('reads the short dates tills print', () => {
    expect(date("Mar18'26 10:54AM")).toBe('2026-03-18')
    expect(date('Mar18°26 10:54AM')).toBe('2026-03-18')
    expect(date("25 Mar'26 6:54 AM")).toBe('2026-03-25')
    expect(date("Room 12 Mar '26")).toBe('2026-03-12')
    expect(date("Class of Mar'26")).toBeUndefined()
  })

  it('takes the name under "Your order is complete", not the address above it', () => {
    const screen = ['Order Complete', '12 N Elm Ave, Springfield, IL', '62701-1223, United States', 'Your order is complete. Enjoy!']
    expect(merchant(...screen, 'Tidal Bowls (5', '1 item', 'Total $9.10')).toBe('Tidal Bowls')
  })

  it('takes the name on the line after a thank-you', () => {
    expect(merchant('Check 12', '9.10', 'Thank you for visiting', 'Lakeside Tacos')).toBe('Lakeside Tacos')
    expect(merchant('Lakeside Tacos', 'Thank you for visiting', 'Please come again')).toBe('Lakeside Tacos')
    expect(merchant('Rental Agreement # 4XX11X', 'Total $90.00', 'Thank you for renting', 'with Enterprise Rent-A-', 'Car')).toBe('Enterprise')
  })

  it('does not take a slogan, a field or part of an address for the name', () => {
    for (const line of ['Your Guest Number is 78', 'How was your visit?', 'Springfield iL 62701', '62701, USA', 'United States', 'Credit Card Voucher', 'See back for your chance to win', 'Guests 2']) {
      expect(merchant(line, 'Total 5.00')).toBeUndefined()
    }
  })

  it('finds a chain named further down when the header has no name', () => {
    expect(merchant('Order 12', 'Taco 3.00', 'Tell us about your visit at www.tacobell.com')).toBe('Taco Bell')
  })

  it('gives the same answer for a PDF with text', () => {
    expect(receiptFromText('Lakeside Tacos\n12 Elm St\nTotal $12.40\nVisa $12.40')).toEqual(
      expect.objectContaining({ merchant: 'Lakeside Tacos', total: 12.4 }),
    )
    expect(receiptFromText('Lakeside Tacos\n12 Elm St\nTotal $12.40\nVisa $12.40')).not.toHaveProperty('totalIsConfirmed')
  })
})

describe('betterTotal', () => {
  const guess = (total?: number) => ({ total, totalIsLabelled: false })
  const labelled = (total: number) => ({ total, totalIsLabelled: true })

  it('takes a total another reading bears out', () => {
    expect(betterTotal(labelled(3.4), [{ ...labelled(8.4), totalIsConfirmed: true }])?.total).toBe(8.4)
  })

  it('takes a labelled total two readings agree on', () => {
    expect(betterTotal(labelled(3.4), [labelled(8.4), guess(8.4)])?.total).toBe(8.4)
  })

  it('keeps the total when the others each say something else', () => {
    expect(betterTotal(labelled(3.4), [labelled(8.4), guess(9.4)])).toBeUndefined()
    expect(betterTotal(labelled(3.4), [guess(9.4), guess(9.4)])).toBeUndefined()
  })

  it('fills in a total the first reading has none of', () => {
    expect(betterTotal(guess(), [guess(9.4)])?.total).toBe(9.4)
  })
})

describe('patterns found on receipts from Indonesia, Malaysia and the UK', () => {
  const read = (...lines: string[]) => parseReceiptText(lines.join('\n'))

  it('reads a total printed in thousands with no cents', () => {
    expect(read('Nasi 12,000', 'Teh 8,000', 'TOTAL 20,000', 'CASH 50,000', 'CHANGE 30,000').total).toBe(20000)
    expect(read('Nasi 12.000', 'Teh 8.000', 'TOTAL (Qty=2.00) 20.000', 'CASH 50.000').total).toBe(20000)
    expect(read('Total Rp. 118.000', 'Kembali Rp 0')).toMatchObject({ total: 118000, currency: 'IDR' })
    expect(read('Subtotal: Rp 165000.00', 'Total: Rp 165000.00', 'Paid Cash: Rp 200,000.00')).toMatchObject({ total: 165000, currency: 'IDR' })
  })

  it('does not take litres and prices a litre for amounts in thousands', () => {
    expect(read('ARAL Tankstelle', 'MwSt 19%', 'Super E10 45,123 l', '1,899 EUR/l', '1,899', 'Gesamtbetrag 85,69 EUR')).toMatchObject({
      total: 85.69,
      currency: 'EUR',
    })
    expect(read('Diesel 45.123 L', '1.899', '1.899', 'Total 85.69').total).toBe(85.69)
  })

  it('leaves a US fuel receipt with three-decimal figures alone', () => {
    expect(read('GALLONS 10.345', 'PRICE/GAL 3.899', 'PUMP 1.000', 'Springfield, IL 62701', 'TOTAL $40.34').total).toBe(40.34)
    expect(read('GALLONS 10.345', 'PRICE/GAL 3.899', 'ODOMETER 41.200', 'TOTAL $40.34').total).toBe(40.34)
  })

  it('reads ringgit, but not a room number', () => {
    expect(read('Teh RM 4.50', 'Total RM 4.50').currency).toBe('MYR')
    expect(read('RM 304', 'Total $90.00').currency).not.toBe('MYR')
  })

  it('takes the total after rounding, and not the one before tax or a count', () => {
    expect(read('Total Amt Incl. GST: 6.36', 'Rounding: -0.01', 'Total Amt Payable: 6.35').total).toBe(6.35)
    expect(read('Total: 28.02', 'Rounding: 0.02-', 'Total: 28.00', 'Paid: 100.00').total).toBe(28)
    expect(read('Total : 2.99', 'Rounding Adjustment: 0.01', 'Amount To Be Paid : 3.00').total).toBe(3)
    expect(read('Total 28.02', 'Thank you', 'Deposit 28.00').total).toBe(28.02)
    expect(read('Total (Excluding GST): 60.00', 'Total (Inclusive of GST): 53.60').total).toBe(53.6)
    expect(read('Total Qty: 12.00', 'Total 9.40').total).toBe(9.4)
    expect(read('Total Incl. GST@6% RM 27.20', 'CASH RM 27.20', 'GST @6% included in total RM 1.54').total).toBe(27.2)
    expect(read('Total 27.50', '(Total Included GST @6% : 1.55)').total).toBe(27.5)
  })

  it('reads a two-digit year after a month name when a time follows', () => {
    expect(read('03 Mar 26 05:16:55 PM').date).toBe('2026-03-03')
    expect(read('3 Mar 26 pcs').date).toBeUndefined()
    expect(read('Jun 26, 25 04:55 PM').date).toBe('2025-06-26')
    expect(read('FEB 18/25 8:19PM').date).toBe('2025-02-18')
    expect(read('May 21. 2025').date).toBe('2025-05-21')
  })

  it('reads a date with the time run on behind it', () => {
    expect(read('Tax 1.00', '05/23/2026-13:19:16').date).toBe('2026-05-23')
  })

  it('does not take "Keep receipt for returns" for the shop', () => {
    expect(read('LAKESIDE CORNER SHOP', 'TOTAL 9.40', 'KEEP RECEIPT FOR RETURNS').merchant).toBe('Lakeside Corner Shop')
  })
})

describe('receipts in Japanese, Chinese and Korean', () => {
  const read = (...lines: string[]) => parseReceiptText(lines.join('\n'))

  it('reads dates and times written with characters', () => {
    expect(read('見本商店', '2025年12月5日(金) 15時52分', '合計 ¥1,184')).toMatchObject({ date: '2025-12-05', time: '15:52' })
    expect(read('2025年12月 6日 9:05')).toMatchObject({ date: '2025-12-06', time: '09:05' })
    expect(read('令和7年11月3日').date).toBe('2025-11-03')
    expect(read('7年11月3日').date).toBe('2025-11-03')
    expect(read('25年11月3日').date).toBe('2025-11-03')
    expect(read('2025년 7월 18일 14시 7분')).toMatchObject({ date: '2025-07-18', time: '14:07' })
  })

  it('takes the labelled total, not the balance left on a card or the cash', () => {
    expect(read('小計 ¥1,097', '合 計 ¥1,184', '支払 ¥1,184', '残高 ¥5,267')).toMatchObject({ total: 1184, currency: 'JPY' })
    expect(read('10%対象合計 ¥900', '合計 ¥510', 'お預り ¥1,550').total).toBe(510)
    expect(read('合計点数 1,200点', '合言十 980円', 'お預り 2,000円')).toMatchObject({ total: 980, currency: 'JPY' })
    expect(read('合計 ¥1,540', 'お預り合計 ¥10,100', 'お釣り ¥8,560').total).toBe(1540)
    expect(read('小計 ¥2,837', '0720034 合計 ¥2,011').total).toBe(2011)
    expect(read('サンドイッチ ¥638', 'お支払金 803円', 'お預かり 1,000円').total).toBe(803)
    expect(read('税込合計 ¥2,200', '消費税合計 ¥9,999').total).toBe(2200)
    expect(read('합계 12,500원', '받은금액 20,000원')).toMatchObject({ total: 12500, currency: 'KRW' })
  })

  it('tells the yuan from the yen', () => {
    expect(read('小计 ¥88', '总计 ¥88')).toMatchObject({ total: 88, currency: 'CNY' })
    expect(read('合計 ¥88', 'ありがとうございました').currency).toBe('JPY')
  })
})

describe('a time run on behind a date', () => {
  const read = (...lines: string[]) => parseReceiptText(lines.join('\n'))

  it('is taken apart', () => {
    expect(read('18-06-201814:20:08')).toMatchObject({ date: '2018-06-18', time: '14:20' })
    expect(read('18/01/1611:41:47')).toMatchObject({ date: '2016-01-18', time: '11:41' })
    expect(read('2018-11-18185834').date).toBe('2018-11-18')
    expect(read('2018-11-1818:58')).toMatchObject({ date: '2018-11-18', time: '18:58' })
  })
})

describe('totals on receipts from Portugal and Japan', () => {
  const total = (...lines: string[]) => parseReceiptText(lines.join('\n')).total
  const PT = ['MERCEARIA EXEMPLO', 'NIF: 500000000', 'Contribuinte: Consumidor final']

  it('takes what is to pay, not what was handed over', () => {
    expect(total(...PT, 'TOTAL A PAGAR 6,76', 'TOTAL PAGO 10,00', 'TROCO 3,24')).toBe(6.76)
    // OCR reads the G as an L.
    expect(total(...PT, 'TOTAL A PAGAR 8,61', 'TOTAL PALO 20,00')).toBe(8.61)
  })

  it('takes the total after a discount', () => {
    expect(total(...PT, 'TOTAL 20,13', 'TOTAL POUPANCA (1,24)', 'TOTAL A PAGAR 18,89')).toBe(18.89)
  })

  it('does not take the amounts before tax for the total', () => {
    expect(total(...PT, '1 Pao 13% 25,00', 'TOTAL INCIDENCIAS: 2,88 22,12', 'Eur 25,00')).toBe(25)
  })

  it('corrects a misread total by the cash less the change', () => {
    expect(total(...PT, 'Artigo 7,99', 'TOTAL FATURA 1,99', 'Dinheiro 10,00', 'TROCO 2,01')).toBe(7.99)
  })

  it('keeps the total when the change is misread', () => {
    expect(total(...PT, 'Artigo 7,99', 'TOTAL 7,99', 'Dinheiro 10,00', 'TROCO 5,01')).toBe(7.99)
  })

  it('takes cash paid with no change for the total when no line says total', () => {
    expect(total(...PT, '1 Pizza 6,00', 'VALOR ENTREGUE: 12,50 EUR')).toBe(12.5)
  })

  it('finds the total before cash and change, when their words are not read', () => {
    expect(total('a ¥1,190', 'b ¥1,130', 'c ¥2,320', 'd ¥10,500', 'e ¥8,180')).toBe(2320)
  })

  it('takes the total with tax over the one before it', () => {
    expect(total('a ¥1,390', 'b ¥1,501', 'c ¥111')).toBe(1501)
    // The gap is OCR's.
    expect(total('a ¥1,390', 'b ¥1, 501')).toBe(1501)
  })

  it('does not take the tax for the total', () => {
    expect(total('a ¥600', 'b ¥2,310', 'c ¥25,410', 'd ¥2,310', 'e ¥25,410', 'f ¥2,310', 'g ¥23,100')).toBe(25410)
  })

  it('does not take the balance of a prepaid card', () => {
    expect(total('a ¥149', 'b ¥149', 'c ¥1,882')).toBe(149)
    expect(total('2 x ¥150', 'a ¥150', 'b ¥300')).toBe(300)
  })
})

describe('a tip written on a signed slip', () => {
  const slip = (...end: string[]) => parseReceiptText(['Corner Grill', 'Subtotal $40.00', 'Tax $3.00', 'Total $43.00', 'Approval Code 11111Z', 'Amount $43.00', ...end].join('\n')).total

  it('is added when the total written under it cannot be read', () => {
    expect(slip('+ Tip: $6.00', '= Total: $4ZL0', 'Merchant Copy')).toBe(49)
  })

  it('is added when that total was left blank', () => {
    expect(slip('Tip 6.00', 'Total ______')).toBe(49)
  })

  it('leaves a total that can be read, or one without a tip, alone', () => {
    expect(slip('+ Tip: $6.00', '= Total: $49.00')).toBe(49)
    expect(slip('+ Tip: ______', '= Total: ______')).toBe(43)
    expect(slip('Tip: $0.00', 'Total: ______')).toBe(43)
  })

  it('is not added to a total that has it already', () => {
    expect(parseReceiptText('Corner Grill\nSubtotal 40.00\nTip 6.00\nTotal 46.00\nVisa 46.00\nThank you').total).toBe(46)
    expect(slip('20% (Tip $8.00 Total $51.00)', '15% (Tip $6.00 Total $49.00)')).toBe(43)
  })
})

describe('a year with its last digit misread', () => {
  beforeEach(() => void vi.useFakeTimers({ now: new Date(2027, 0, 20) }))
  afterEach(() => void vi.useRealTimers())
  const date = (...lines: string[]) => parseReceiptText(['Corner Fuel, Aspen, CO 81611', ...lines, 'Total $20.00'].join('\n')).date

  it('is the latest one that is not in the future', () => {
    expect(date('11/05/202E 05:52:19')).toBe('2026-11-05')
    expect(date('01/05/202T 05:52')).toBe('2027-01-05')
  })

  it('does not stand over a date that reads right, or stretch to another decade', () => {
    expect(date('11/05/202E', '11/04/2026')).toBe('2026-11-04')
    expect(date('11/05/201E')).toBeUndefined()
  })
})

describe('the header of a Japanese receipt', () => {
  const read = (...lines: string[]) => parseReceiptText([...lines, '合計 ¥1,200'].join('\n'))

  it('takes the name, not what the paper is called', () => {
    expect(read('【領収証】', '青空薬局', '東京都港区1-2-3').merchant).toBe('青空薬局')
    expect(read('收証', '青空葉局').merchant).toBe('青空薬局')
    expect(read('領収書', '2026年9月6日', '海風ベーカリー').merchant).toBe('海風ベーカリー')
  })

  it('takes the time behind the date, not the opening hours', () => {
    expect(read('青空薬局', '2026年09月06日(日)10.45 レジ1', 'TEL 03-0000-0000(10:00-19:00)').time).toBe('10:45')
    expect(read('青空薬局', '2026年09月06日', '営業時間 10:00-19:00').time).toBeUndefined()
  })
})

describe('a receipt from China, Taiwan or Hong Kong', () => {
  const read = (...lines: string[]) => parseReceiptText(lines.join('\n'))

  it('takes the amount due, not what was handed over', () => {
    expect(read('青山便利店', '矿泉水 2.50', '面包 8.80', '应收金额:11.30', '实收:20.00', '找零:8.70').total).toBe(11.3)
    expect(read('青山便利店', '合计 50.00', '优惠 5.00', '实付 45.00', '微信支付 45.00')).toMatchObject({ total: 45, currency: 'CNY' })
  })

  it('reads dollars without cents', () => {
    expect(read('藍海咖啡館', '拿鐵咖啡 NT$150', '蛋糕 NT$120', '總計 NT$270', '現金 500', '找零 230')).toMatchObject({ total: 270, currency: 'TWD' })
    expect(read('金龍茶餐廳', '奶茶 HK$22', '總計 HK$1,036', '八達通 HK$1,036')).toMatchObject({ total: 1036, currency: 'HKD' })
    expect(read('金龍茶餐廳', '奶茶 HK$22.00', '總計 HK$36.50')).toMatchObject({ total: 36.5, currency: 'HKD' })
  })
})
