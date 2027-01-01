/** Every 16-bit float as the number it stands for. */
function halves(): Float32Array {
  const table = new Float32Array(65536)
  for (let n = 0; n < 32768; n++) {
    const exponent = n >> 10
    const fraction = n & 1023
    table[n] = exponent ? (1024 + fraction) * 2 ** (exponent - 25) : fraction * 2 ** -24
    table[n + 32768] = -table[n]
  }
  return table
}

let table: Float32Array | undefined

/** Put a model packed by scripts/pack-model.mjs back together: see there for the format. */
export function unpackModel(packed: Uint8Array): Uint8Array {
  const view = new DataView(packed.buffer, packed.byteOffset, packed.byteLength)
  const start = 4 + view.getUint32(0, true)
  const { size, weights } = JSON.parse(new TextDecoder().decode(packed.subarray(4, start))) as { size: number; weights: [number, number][] }
  const model = new Uint8Array(size)
  const out = new DataView(model.buffer)
  table ??= halves()
  let at = start
  let done = 0
  const copyTo = (end: number) => {
    model.set(packed.subarray(at, at + end - done), done)
    at += end - done
    done = end
  }
  for (const [from, count] of weights) {
    copyTo(from)
    done += count * 4
  }
  copyTo(size)
  for (const [from, count] of weights) {
    for (let i = 0; i < count; i++, at += 2) out.setFloat32(from + i * 4, table[view.getUint16(at, true)], true)
  }
  if (at !== packed.length) throw new Error('The packed model is not whole')
  return model
}
