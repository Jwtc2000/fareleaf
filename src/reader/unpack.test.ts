import { describe, expect, it } from 'vitest'
import { unpackModel } from './unpack'
// @ts-expect-error -- plain .mjs build script, no type declarations
import { packModel, toHalf } from '../../scripts/pack-model.mjs'

const varint = (n: number): number[] => (n < 128 ? [n] : [(n % 128) + 128, ...varint(Math.floor(n / 128))])
const part = (no: number, content: number[]) => [...varint(no * 8 + 2), ...varint(content.length), ...content]
const number = (no: number, value: number) => [...varint(no * 8), ...varint(value)]
const floats = (values: number[]) => [...new Uint8Array(new Float32Array(values).buffer)]
/** An ONNX tensor: its type (1 is a 32-bit float) and its raw bytes. */
const tensor = (type: number, raw: number[]) => [...number(1, raw.length), ...number(2, type), ...part(9, raw)]

const weights = Array.from({ length: 400 }, (_, i) => (i - 200) / 64)
const model = (a: number[], b: number[]) =>
  Uint8Array.from([
    ...number(1, 9),
    ...part(7, [
      // A Constant node's value, then a stored tensor.
      ...part(1, part(5, part(5, tensor(1, floats(a))))),
      ...part(5, tensor(1, floats(b))),
      ...part(5, tensor(7, floats(weights))),
      ...part(5, tensor(1, floats([1 / 3, 2]))),
    ]),
    ...part(2, [1, 2, 3]),
  ])

describe('a packed model', () => {
  it('comes back byte for byte when its weights fit in 16 bits', () => {
    const whole = model(weights, weights.map((w) => -w))
    const packed = new Uint8Array(packModel(whole))
    expect(packed.length).toBeLessThan(whole.length - 1500)
    expect(unpackModel(packed)).toEqual(whole)
  })

  it('leaves weights too large for 16 bits as they are', () => {
    const whole = model(weights.map((w) => w * 1e6), weights)
    expect(unpackModel(new Uint8Array(packModel(whole)))).toEqual(whole)
  })

  it('refuses one that was cut off', () => {
    const packed = new Uint8Array(packModel(model(weights, weights)))
    expect(() => unpackModel(packed.slice(0, -10))).toThrow()
  })

  it('rounds to the nearest 16-bit number', () => {
    expect(toHalf(1)).toBe(0x3c00)
    expect(toHalf(-2)).toBe(0xc000)
    expect(toHalf(65504)).toBe(0x7bff)
    expect(toHalf(2 ** -24)).toBe(1)
    expect(toHalf(2 ** -14)).toBe(0x0400)
    expect(toHalf(1 / 3)).toBe(0x3555)
    expect(toHalf(0)).toBe(0)
  })
})
