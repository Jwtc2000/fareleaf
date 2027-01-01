// Halves the size of an ONNX model by storing its 32-bit weights with 16 bits.
// The reader's worker puts the model back together before use
// (src/reader/unpack.ts), so the engine gets the file it was made for.
//
// The packed file is: the length of the header (4 bytes), the header (JSON:
// the model's size and where its weights are), every other byte of the model,
// and the weights. Only the blocks of weights are looked for, by walking the
// file's protobuf; nothing in it is moved or renumbered.

const FLOAT = 1
// Small ones are shapes, scales and limits, where the saving is nothing.
const MIN_BYTES = 1024
// 16-bit floats end here.
const LARGEST = 65504

/** The fields of a protobuf message: number, where its content starts and ends, or its value. */
function* fields(bytes, start, end) {
  let at = start
  const varint = () => {
    let value = 0
    for (let scale = 1; ; scale *= 128) {
      const b = bytes[at++]
      value += (b & 127) * scale
      if (b < 128) return value
    }
  }
  while (at < end) {
    const key = varint()
    const no = Math.floor(key / 8)
    const type = key % 8
    if (type === 0) yield { no, value: varint() }
    else if (type === 2) {
      const length = varint()
      yield { no, from: at, to: at + length }
      at += length
    } else if (type === 1) at += 8
    else if (type === 5) at += 4
    else throw new Error(`Unknown protobuf type ${type} at byte ${at}`)
  }
  if (at !== end) throw new Error('The model file is cut off')
}

const inside = (bytes, part, no) => [...fields(bytes, part.from, part.to)].filter((f) => f.no === no)

/** Where the model's 32-bit weights are. */
function weightsOf(bytes) {
  const graphs = inside(bytes, { from: 0, to: bytes.length }, 7)
  const tensors = graphs.flatMap((graph) => [
    // Stored beside the nodes, or as the value of a Constant node.
    ...inside(bytes, graph, 5),
    ...inside(bytes, graph, 1).flatMap((node) => inside(bytes, node, 5).flatMap((attribute) => inside(bytes, attribute, 5))),
  ])
  return tensors
    .filter((tensor) => inside(bytes, tensor, 2)[0]?.value === FLOAT)
    .flatMap((tensor) => inside(bytes, tensor, 9))
    .filter(({ from, to }) => to - from >= MIN_BYTES)
    .sort((a, b) => a.from - b.from)
}

const float = new Float32Array(1)
const bits = new Uint32Array(float.buffer)

/** A number as a 16-bit float, rounded to the nearest. */
export function toHalf(n) {
  float[0] = Math.abs(n)
  const sign = n < 0 || Object.is(n, -0) ? 0x8000 : 0
  const exponent = (bits[0] >>> 23) - 112
  // Too small for a normal one: steps of 2^-24.
  if (exponent <= 0) return sign | roundEven(float[0] * 2 ** 24)
  return sign | ((exponent << 10) + roundEven((bits[0] & 0x7fffff) / 8192))
}

function roundEven(n) {
  const down = Math.floor(n)
  const rest = n - down
  return rest > 0.5 || (rest === 0.5 && down % 2) ? down + 1 : down
}

export function packModel(model) {
  const view = new DataView(model.buffer, model.byteOffset, model.byteLength)
  const packable = weightsOf(model).filter(({ from, to }) => {
    for (let at = from; at < to; at += 4) if (!(Math.abs(view.getFloat32(at, true)) <= LARGEST)) return false
    return true
  })
  const weights = packable.map(({ from, to }) => [from, (to - from) / 4])
  const header = Buffer.from(JSON.stringify({ size: model.length, weights }))
  const length = Buffer.alloc(4)
  length.writeUInt32LE(header.length)
  const rest = []
  const halves = []
  let done = 0
  for (const [from, count] of weights) {
    rest.push(model.subarray(done, from))
    done = from + count * 4
    const block = Buffer.alloc(count * 2)
    for (let i = 0; i < count; i++) block.writeUInt16LE(toHalf(view.getFloat32(from + i * 4, true)), i * 2)
    halves.push(block)
  }
  rest.push(model.subarray(done))
  return Buffer.concat([length, header, ...rest, ...halves])
}
