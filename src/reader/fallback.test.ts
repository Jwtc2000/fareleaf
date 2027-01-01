import { beforeEach, describe, expect, it, vi } from 'vitest'

const { createWorker, recognize, loadNewer, readWithNewer } = vi.hoisted(() => ({
  createWorker: vi.fn(),
  recognize: vi.fn(),
  loadNewer: vi.fn(),
  readWithNewer: vi.fn(),
}))
vi.mock('tesseract.js', () => ({ createWorker }))
vi.mock('./index', () => ({ loadNewer, readWithNewer, isNewerLoaded: () => false }))

const line = (text: string) => ({ text, words: text.split(' ').map((w) => ({ text: w, confidence: 97 })) })
const page = new Blob(['x'])

beforeEach(() => {
  vi.resetModules()
  vi.clearAllMocks()
  const lines = [line('CORNER CAFE'), line('Total $9.40')]
  recognize.mockResolvedValue({ data: { text: 'CORNER CAFE\nTotal $9.40', blocks: [{ paragraphs: [{ lines }] }] } })
  createWorker.mockResolvedValue({ recognize })
})

describe('choosing a reader', () => {
  it('reads with the newer one alone when it is there', async () => {
    loadNewer.mockResolvedValue(true)
    readWithNewer.mockResolvedValue([line('見本商店'), line('２０２５年１２月５日'), line('合計 ￥１，１８４')])
    const { extractReceipt } = await import('../ocr')
    expect(await extractReceipt(page)).toMatchObject({ total: 1184, date: '2025-12-05', currency: 'JPY' })
    expect(createWorker).not.toHaveBeenCalled()
  })

  it.each([
    ['is not on the device', false, null],
    ['stops part-way', true, null],
    ['finds nothing', true, []],
  ])('reads with Tesseract when the newer one %s', async (_why, loads, lines) => {
    loadNewer.mockResolvedValue(loads)
    readWithNewer.mockResolvedValue(lines)
    const { extractReceipt } = await import('../ocr')
    expect(await extractReceipt(page)).toMatchObject({ total: 9.4, merchant: 'Corner Cafe' })
  })

  it('says so when neither can be loaded', async () => {
    loadNewer.mockResolvedValue(false)
    createWorker.mockRejectedValue(new Error('offline'))
    const { extractReceipt, loadReader } = await import('../ocr')
    await expect(loadReader()).rejects.toThrow()
    await expect(extractReceipt(page)).rejects.toMatchObject({ name: 'ReaderUnavailable' })
  })
})
