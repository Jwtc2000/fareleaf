import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { READER_DIR } from '../engineDirs'
import { isKept, keep, noteEnd, noteStart, open, tooMuchForDevice } from './files'

/** A browser's file store, with what a test puts in `online` to be fetched. */
let kept: Map<string, string>
let online: boolean
const address = (r: string | { url: string }) => (typeof r === 'string' ? new URL(r, 'https://a.test').href : r.url)

beforeEach(() => {
  kept = new Map()
  online = true
  const cache = {
    match: async (r: string) => (kept.has(address(r)) ? new Response(kept.get(address(r))) : undefined),
    put: async (r: string, response: Response) => void kept.set(address(r), await response.text()),
    delete: async (r: string) => kept.delete(address(r)),
    keys: async () => [...kept.keys()].map((url) => ({ url })),
    addAll: async (urls: string[]) => {
      if (!online) throw new TypeError('Failed to fetch')
      for (const url of urls) kept.set(address(url), `content of ${url.split('/').pop()}`)
    },
  }
  vi.stubGlobal('caches', { open: async () => cache })
})
afterEach(() => vi.unstubAllGlobals())

describe("the newer reader's files", () => {
  it('are kept as one set, and an older version goes', async () => {
    kept.set('https://a.test/reader/old/engine.wasm', 'old')
    expect(await isKept()).toBe(false)
    await keep()
    expect(await isKept()).toBe(true)
    expect([...kept.keys()].every((url) => url.includes(`/${READER_DIR}/`))).toBe(true)
    expect(new TextDecoder().decode((await open())!.engine)).toBe('content of engine.wasm')
  })

  it('leave the older version alone when they cannot be got', async () => {
    kept.set('https://a.test/reader/old/engine.wasm', 'old')
    online = false
    await expect(keep()).rejects.toThrow()
    expect(kept.size).toBe(1)
    expect(await open()).toBeNull()
  })

  it('are not got when storage is nearly full, or the browser cannot run them', async () => {
    vi.stubGlobal('navigator', { storage: { estimate: async () => ({ quota: 400e6, usage: 300e6 }) } })
    await keep()
    vi.unstubAllGlobals()
    expect(kept.size).toBe(0)
    const validate = vi.spyOn(WebAssembly, 'validate').mockReturnValue(false)
    await keep()
    validate.mockRestore()
    expect(kept.size).toBe(0)
  })

  it('are left alone after two readings in a row that never ended', async () => {
    await noteStart()
    expect(await tooMuchForDevice()).toBe(false)
    await noteEnd()
    await noteStart()
    expect(await tooMuchForDevice()).toBe(false)
    await noteStart()
    expect(await tooMuchForDevice()).toBe(true)
  })
})
