// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { safeFileName, shareOrDownloadFile } from './share'

function makeFile(): File {
  return new File(['x'], 'test.txt', { type: 'text/plain' })
}

beforeEach(() => {
  // jsdom implements neither the Web Share API nor createObjectURL — both
  // need explicit stubs to exercise this module at all.
  vi.stubGlobal('URL', {
    ...URL,
    createObjectURL: vi.fn(() => 'blob:mock-url'),
    revokeObjectURL: vi.fn(),
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  Reflect.deleteProperty(navigator, 'canShare')
  Reflect.deleteProperty(navigator, 'share')
})

describe('shareOrDownloadFile', () => {
  it('shares the file and returns true when the share sheet succeeds', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true })
    Object.defineProperty(navigator, 'share', { value: share, configurable: true })

    const result = await shareOrDownloadFile(makeFile())

    expect(result).toBe(true)
    // Nothing but the file: an iPhone saves a title as a text file of its own.
    expect(share.mock.calls).toEqual([[{ files: [expect.any(File)] }]])
  })

  it('returns false, not an error, when the user cancels the share sheet', async () => {
    Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true })
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockRejectedValue(new DOMException('cancelled', 'AbortError')),
      configurable: true,
    })

    await expect(shareOrDownloadFile(makeFile())).resolves.toBe(false)
  })

  // The usual cause is NotAllowedError: the share sheet needs a recent tap,
  // and a large export can outlast it. The file is already built, so it is
  // downloaded rather than reported as a failure that a retry would repeat.
  it('falls back to a download when the share sheet refuses for any reason other than cancel', async () => {
    Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true })
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockRejectedValue(new DOMException('no recent tap', 'NotAllowedError')),
      configurable: true,
    })
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})

    await expect(shareOrDownloadFile(makeFile())).resolves.toBe(true)
    expect(click).toHaveBeenCalled()
  })

  it('falls back to a download link and returns true when canShare is unavailable', async () => {
    Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true })
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})

    const result = await shareOrDownloadFile(makeFile())

    expect(result).toBe(true)
    expect(clickSpy).toHaveBeenCalledOnce()
  })

  it('returns false, not a false success, when the download click is blocked', async () => {
    Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true })
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
      throw new Error('blocked by browser')
    })
    const revokeSpy = vi.spyOn(URL, 'revokeObjectURL')

    const result = await shareOrDownloadFile(makeFile())

    expect(result).toBe(false)
    // The failed download's object URL is revoked immediately rather than
    // leaking, unlike the success path's deferred revoke.
    expect(revokeSpy).toHaveBeenCalledWith('blob:mock-url')
  })
})

describe('safeFileName', () => {
  it('keeps letters in any script', () => {
    expect(safeFileName('東京 出張', 'x')).toBe('東京_出張')
  })

  it('replaces characters no file system allows', () => {
    expect(safeFileName('Q3: NYC/Boston?', 'x')).toBe('Q3_NYC_Boston')
  })

  it('is never longer than a device takes, and is not cut inside a letter', () => {
    expect(safeFileName('a'.repeat(500), 'x')).toBe('a'.repeat(200))
    expect(safeFileName('出'.repeat(500), 'x')).toBe('出'.repeat(66))
    expect(safeFileName(`trip${'🎉'.repeat(200)}`, 'x')).toBe(`trip${'🎉'.repeat(49)}`)
  })

  it('falls back when nothing usable is left', () => {
    expect(safeFileName('???', 'expense_report')).toBe('expense_report')
  })
})
