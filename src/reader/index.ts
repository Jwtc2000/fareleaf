import workerUrl from './worker?worker&url'
import { isKept, noteEnd, noteStart, open, tooMuchForDevice } from './files'
import type { Answer, Ask, Line } from './worker'
import type { Picture } from './lines'

/*
 * The newer text reader: two small neural networks that find the lines of
 * print in a photo and read them, in Latin letters, Japanese and Chinese. It
 * reads far more receipts right than Tesseract and needs a larger download and
 * more memory, so Tesseract reads whenever this one isn't on the device yet or
 * can't run.
 */

// A reading that says nothing for this long has stopped.
const SILENCE_MS = 45_000
// It holds a few hundred megabytes, so it is let go when no scan follows.
const IDLE_MS = 60_000

interface Running {
  ask: (ask: AskWithoutId, transfer: Transferable[], onProgress?: (pct: number) => void) => Promise<Line[] | undefined>
  stop: () => void
}
type AskWithoutId = Ask extends infer A ? (A extends Ask ? Omit<A, 'id'> : never) : never

let running: Promise<Running> | null = null
let loaded = false
// Set when it fails here; Tesseract reads for the rest of the visit.
let broken = false
let idle: ReturnType<typeof setTimeout> | undefined
// Pictures being read now. One scan can start before another has finished.
let reading = 0

function letGo(): void {
  const going = running
  running = null
  loaded = false
  void going?.then((r) => r.stop()).catch(() => {})
}

/** Started from a blob: address, so that it runs under the page's content policy, as the PDF reader does. */
function startWorker(): Running {
  const source = `import ${JSON.stringify(new URL(workerUrl, location.href).href)}`
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))
  const worker = new Worker(url, { type: 'module' })
  const waiting = new Map<number, { settle: (answer: Answer | Error) => void }>()
  let last = 0
  worker.onmessage = ({ data }: MessageEvent<Answer>) => waiting.get(data.id)?.settle(data)
  worker.onerror = (event) => {
    event.preventDefault()
    for (const { settle } of waiting.values()) settle(new Error(event.message || 'The reader stopped'))
  }
  return {
    stop: () => {
      worker.terminate()
      URL.revokeObjectURL(url)
    },
    ask: (ask, transfer, onProgress) =>
      new Promise((resolve, reject) => {
        const id = ++last
        let silence: ReturnType<typeof setTimeout>
        const listen = () => {
          clearTimeout(silence)
          silence = setTimeout(() => settle(new Error('The reader went silent')), SILENCE_MS)
        }
        const settle = (answer: Answer | Error) => {
          if (!(answer instanceof Error) && answer.kind === 'progress') {
            listen()
            onProgress?.(answer.pct)
            return
          }
          clearTimeout(silence)
          waiting.delete(id)
          if (answer instanceof Error) reject(answer)
          else if (answer.kind === 'failed') reject(new Error(answer.message))
          else resolve(answer.lines)
        }
        waiting.set(id, { settle })
        listen()
        worker.postMessage({ ...ask, id }, transfer)
      }),
  }
}

async function start(): Promise<Running> {
  const files = await open()
  if (!files) throw new Error('Not on the device')
  const reader = startWorker()
  try {
    await reader.ask({ kind: 'load', files }, Object.values(files))
  } catch (err) {
    reader.stop()
    throw err
  }
  return reader
}

/** Whether the reader is running, with nothing left to load. */
export function isNewerLoaded(): boolean {
  return loaded
}

/** Start the reader if it is on the device and works here. False means Tesseract has to read. */
export async function loadNewer(): Promise<boolean> {
  if (broken) return false
  try {
    if (!running) {
      if (!(await isKept()) || (await tooMuchForDevice())) return false
      await noteStart()
      running ??= start()
    }
    await running
    await noteEnd()
    loaded = true
    letGoLater()
    return true
  } catch (err) {
    giveUp(err)
    return false
  }
}

function giveUp(err: unknown): void {
  console.warn('The newer text reader failed; using the other one.', err)
  broken = true
  letGo()
}

function letGoLater(): void {
  clearTimeout(idle)
  // Not from under a picture still being read: it would never be answered.
  if (reading === 0) idle = setTimeout(letGo, IDLE_MS)
}

async function pictureOf(image: Blob): Promise<Picture> {
  const bitmap = await createImageBitmap(image)
  const canvas = document.createElement('canvas')
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('No canvas')
  // White under a picture with see-through parts.
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close()
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  // Safari holds on to a canvas's memory until it is made small.
  canvas.width = canvas.height = 0
  return { data, width, height }
}

/** Read a picture, or null when this reader can't. */
export async function readWithNewer(image: Blob, onProgress?: (pct: number) => void): Promise<Line[] | null> {
  if (!(await loadNewer())) return null
  clearTimeout(idle)
  reading++
  try {
    return await read(image, onProgress)
  } finally {
    reading--
    if (running) letGoLater()
  }
}

async function read(image: Blob, onProgress?: (pct: number) => void): Promise<Line[] | null> {
  let picture: Picture
  try {
    picture = await pictureOf(image)
  } catch {
    return null
  }
  try {
    await noteStart()
    const reader = await running!
    const lines = await reader.ask({ kind: 'read', picture }, [picture.data.buffer], onProgress)
    return lines ?? []
  } catch (err) {
    giveUp(err)
    return null
  } finally {
    await noteEnd().catch(() => {})
  }
}
