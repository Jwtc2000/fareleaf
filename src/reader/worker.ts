/// <reference lib="webworker" />
import * as ort from 'onnxruntime-web/wasm'
import { detectInput, detectSize, findStrips, inRows, lettersIn, readInput, READ_HEIGHT, type Picture, type ReadStrip } from './lines'
import { unpackModel } from './unpack'

/** The engine, the two models as packed by scripts/pack-model.mjs, and the letters they know. */
export interface ReaderFiles {
  engine: ArrayBuffer
  detector: ArrayBuffer
  recogniser: ArrayBuffer
  letters: ArrayBuffer
}

/** What the page asks of this worker. `id` comes back with every answer. */
export type Ask =
  | { id: number; kind: 'load'; files: ReaderFiles }
  | { id: number; kind: 'read'; picture: Picture }

export type Answer =
  | { id: number; kind: 'done'; lines?: Line[] }
  | { id: number; kind: 'progress'; pct: number }
  | { id: number; kind: 'failed'; message: string }

/** A row of print, with the confidence (0-100) in each word. */
export interface Line {
  text: string
  words: { text: string; confidence: number }[]
}

interface Reader {
  detector: ort.InferenceSession
  recogniser: ort.InferenceSession
  letters: string[]
}

let reader: Reader | null = null

// The longest side the detector sees. At 1800 it took half as long again and
// read no more totals or dates right; the strips it finds are read at full size.
const MAX_SIDE = 1280
// A strip read with less than this is background, not print.
const SURE = 0.5

async function load(files: ReaderFiles): Promise<Reader> {
  ort.env.wasm.numThreads = 1
  ort.env.wasm.wasmBinary = files.engine
  const options: ort.InferenceSession.SessionOptions = { executionProviders: ['wasm'], enableMemPattern: false }
  const letters = JSON.parse(new TextDecoder().decode(files.letters)) as string[]
  const detector = await ort.InferenceSession.create(unpackModel(new Uint8Array(files.detector)), options)
  const recogniser = await ort.InferenceSession.create(unpackModel(new Uint8Array(files.recogniser)), options)
  return { detector, recogniser, letters }
}

async function run(session: ort.InferenceSession, data: Float32Array, dims: number[]): Promise<ort.Tensor> {
  const out = await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', data, dims) })
  return out[session.outputNames[0]]
}

// The detector's share of the work, for the progress bar.
const DETECT_PCT = 25

async function read({ detector, recogniser, letters }: Reader, picture: Picture, progress: (pct: number) => void): Promise<Line[]> {
  const { width, height } = detectSize(picture.width, picture.height, MAX_SIDE)
  const map = await run(detector, detectInput(picture, width, height), [1, 3, height, width])
  const strips = findStrips(map.data as Float32Array, width, height, picture)
  progress(DETECT_PCT)
  const found: ReadStrip[] = []
  for (const [i, strip] of strips.entries()) {
    const input = readInput(picture, strip)
    const scores = await run(recogniser, input.data, [1, 3, READ_HEIGHT, input.width])
    const { text, score } = lettersIn(scores.data as Float32Array, scores.dims[1], letters)
    if (text && score >= SURE) found.push({ ...strip, text, score })
    progress(Math.round(DETECT_PCT + ((100 - DETECT_PCT) * (i + 1)) / strips.length))
  }
  return inRows(found).map((row) => ({
    text: row.map((s) => s.text).join(' '),
    words: row.flatMap((s) => s.text.split(/\s+/).map((text) => ({ text, confidence: s.score * 100 }))),
  }))
}

const post = (answer: Answer) => self.postMessage(answer)

self.onmessage = async ({ data: ask }: MessageEvent<Ask>) => {
  try {
    if (ask.kind === 'load') {
      reader ??= await load(ask.files)
      post({ id: ask.id, kind: 'done' })
    } else {
      if (!reader) throw new Error('Not loaded')
      const lines = await read(reader, ask.picture, (pct) => post({ id: ask.id, kind: 'progress', pct }))
      post({ id: ask.id, kind: 'done', lines })
    }
  } catch (err) {
    post({ id: ask.id, kind: 'failed', message: String(err) })
  }
}
