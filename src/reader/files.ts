import { READER_DIR } from '../engineDirs'
import type { ReaderFiles } from './worker'

// The newer reader's files: about 31 MB, so they are got once, in the
// background, and kept in a store of their own. The directory is named for the
// versions, so a new version is a new set of files.
const STORE = 'text-reader'
const DIR = `${import.meta.env.BASE_URL}${READER_DIR}/`
const NAMES = { engine: 'engine.wasm', detector: 'detector.bin', recogniser: 'recogniser.bin', letters: 'letters.json' }
const URLS = Object.values(NAMES).map((name) => DIR + name)
// Not a file: how many readings in a row were started and never ended.
const STARTED = `${DIR}started`
// Room to leave for receipts.
const ROOM = 300 * 1024 * 1024

// The smallest program that uses vector instructions, which the engine is built
// on. Browsers before Safari 16.4 don't have them, and would get the files for
// nothing.
const VECTORS = Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])

const store = () => caches.open(STORE)

/** Whether every file is on the device. */
export async function isKept(): Promise<boolean> {
  if (!('caches' in globalThis)) return false
  const cache = await store()
  const found = await Promise.all(URLS.map((url) => cache.match(url)))
  return found.every(Boolean)
}

/** Get the files and keep them, all or none, then drop an older version's. */
export async function keep(): Promise<void> {
  if (!WebAssembly.validate(VECTORS)) return
  const { quota, usage } = (await navigator.storage?.estimate?.()) ?? {}
  if (quota !== undefined && usage !== undefined && quota - usage < ROOM) return
  const cache = await store()
  await cache.addAll(URLS)
  for (const request of await cache.keys()) {
    if (!request.url.includes(DIR)) await cache.delete(request)
  }
}

/** The files as kept, or null when one is missing. */
export async function open(): Promise<ReaderFiles | null> {
  const cache = await store()
  const files: Partial<ReaderFiles> = {}
  for (const [name, file] of Object.entries(NAMES)) {
    const kept = await cache.match(DIR + file)
    if (!kept) return null
    files[name as keyof ReaderFiles] = await kept.arrayBuffer()
  }
  return files as ReaderFiles
}

/*
 * A phone short of memory closes the page in the middle of a reading, and
 * would do so again at the next. Each reading is noted before it starts and
 * the note removed when it ends, so that after two in a row that never ended
 * the older, lighter reader takes over. One is not enough: closing the app
 * during a scan leaves a note as well.
 */
const UNENDED = 2

const unended = async () => Number((await (await (await store()).match(STARTED))?.text()) ?? 0)

export async function tooMuchForDevice(): Promise<boolean> {
  return (await unended()) >= UNENDED
}

export async function noteStart(): Promise<void> {
  const count = (await unended()) + 1
  await (await store()).put(STARTED, new Response(String(count)))
}

export async function noteEnd(): Promise<void> {
  await (await store()).delete(STARTED)
}
