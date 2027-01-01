// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'

vi.mock('./files', () => ({
  isKept: async () => true,
  tooMuchForDevice: async () => false,
  noteStart: async () => {},
  noteEnd: async () => {},
  open: async () => ({}),
}))

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

// The reader is let go a minute after a scan. With two scans at once that was
// a minute after the first one, in the middle of a long second one.
it('is not let go while a picture is being read', async () => {
  vi.useFakeTimers()
  const reads: number[] = []
  const stopped = vi.fn()
  let say: (data: unknown) => void = () => {}
  const answer = (id: number) => say({ id, kind: 'done', lines: [] })
  vi.stubGlobal(
    'Worker',
    class {
      onmessage: ((e: unknown) => void) | null = null
      terminate = stopped
      postMessage(ask: { id: number; kind: string }) {
        say = (data) => this.onmessage?.({ data })
        if (ask.kind === 'load') queueMicrotask(() => answer(ask.id))
        else reads.push(ask.id)
      }
    },
  )
  vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} }))
  vi.stubGlobal('createImageBitmap', async () => ({ width: 1, height: 1, close() {} }))
  const ctx = { fillRect() {}, drawImage() {}, getImageData: () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 }) }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never)

  const { readWithNewer } = await import('.')
  const first = readWithNewer(new Blob())
  const second = readWithNewer(new Blob())
  await vi.advanceTimersByTimeAsync(0)
  expect(reads).toHaveLength(2)
  answer(reads[0])
  expect(await first).toEqual([])
  // Long, but never silent.
  for (let i = 0; i < 3; i++) {
    await vi.advanceTimersByTimeAsync(30_000)
    say({ id: reads[1], kind: 'progress', pct: 50 })
  }
  expect(stopped).not.toHaveBeenCalled()
  answer(reads[1])
  expect(await second).toEqual([])
  await vi.advanceTimersByTimeAsync(60_000)
  expect(stopped).toHaveBeenCalledOnce()
})
