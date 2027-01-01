// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TESSERACT_DIR } from './engineDirs'

const { loadBackupReader, keep, newerKept } = vi.hoisted(() => ({
  loadBackupReader: vi.fn().mockResolvedValue(undefined),
  keep: vi.fn().mockResolvedValue(undefined),
  newerKept: vi.fn(),
}))
vi.mock('./ocr', () => ({ loadBackupReader }))
vi.mock('./reader/files', () => ({ isKept: newerKept, keep }))
import { fetchReaderEarly } from './readerSetup'

const FILES = ['worker.min.js', 'tesseract-core-simd-lstm.wasm.js', 'eng.traineddata.gz']
let kept: string[] = []

/** What the browser says about itself; each test changes one thing. */
function browser({ saveData = false, onLine = true, controller = {} as object | null } = {}) {
  vi.stubGlobal('caches', { open: async () => ({ keys: async () => kept.map((url) => ({ url })) }) })
  Object.defineProperty(navigator, 'onLine', { value: onLine, configurable: true })
  Object.defineProperty(navigator, 'connection', { value: { saveData }, configurable: true })
  Object.defineProperty(navigator, 'serviceWorker', {
    value: { ready: Promise.resolve(), controller },
    configurable: true,
  })
}

beforeEach(() => {
  kept = []
  loadBackupReader.mockClear()
  keep.mockClear()
  newerKept.mockResolvedValue(true)
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const wait = () => vi.advanceTimersByTimeAsync(5000)

describe('getting the text reader ready', () => {
  it('fetches it when the device has none of it', async () => {
    browser()
    fetchReaderEarly()
    await wait()
    expect(loadBackupReader).toHaveBeenCalledOnce()
  })

  it('finishes a download that was cut short, or an older version', async () => {
    browser()
    kept = [...FILES.map((f) => `https://a.test/tesseract/old/${f}`), `https://a.test/${TESSERACT_DIR}/${FILES[0]}`]
    fetchReaderEarly()
    await wait()
    expect(loadBackupReader).toHaveBeenCalledOnce()
  })

  it.each([
    ['it is already kept', {}, true],
    ['the device is set to save data', { saveData: true }, false],
    ['there is no connection', { onLine: false }, false],
    ['no service worker would keep it', { controller: null }, false],
  ])('does nothing when %s', async (_why, state, have) => {
    browser(state)
    if (have) kept = FILES.map((f) => `https://a.test/${TESSERACT_DIR}/${f}`)
    fetchReaderEarly()
    newerKept.mockResolvedValue(have)
    await wait()
    expect(loadBackupReader).not.toHaveBeenCalled()
    expect(keep).not.toHaveBeenCalled()
  })

  it('gets the newer reader after the first one', async () => {
    browser()
    newerKept.mockResolvedValue(false)
    fetchReaderEarly()
    await wait()
    expect(keep).toHaveBeenCalledOnce()
    expect(loadBackupReader.mock.invocationCallOrder[0]).toBeLessThan(keep.mock.invocationCallOrder[0])
  })

  it('can be called off', async () => {
    browser()
    fetchReaderEarly()()
    await wait()
    expect(loadBackupReader).not.toHaveBeenCalled()
  })
})
