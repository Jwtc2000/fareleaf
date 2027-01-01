// Puts the newer text reader into public/reader: the engine that runs it, its
// two models (one finds the lines of print, one reads them) and the letters
// they know. All of it is served from the app's own address.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { READER_DIR, READER_MODEL, root, version } from './engine-dirs.mjs'
import { packModel } from './pack-model.mjs'

const dest = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'public', READER_DIR)
if (!process.argv[2]) fs.rmSync(path.join(root, 'public', 'reader'), { recursive: true, force: true })
fs.mkdirSync(dest, { recursive: true })

// The package is somebody's copy of PaddlePaddle's PP-OCRv6 models. These are
// the sums of the files PaddlePaddle publishes itself, so an update of the
// package that is not those models stops the build:
// https://huggingface.co/PaddlePaddle/PP-OCRv6_small_det_onnx and ..._rec_onnx
const MODELS = {
  detector: ['det.onnx', 'd73e0058b7a8086bbd57f3d10b8bcd4ff95363f67e06e2762b5e814fe9c9410e'],
  recogniser: ['rec.onnx', '5435fd747c9e0efe15a96d0b378d5bd157e9492ed8fd80edf08f30d02fa24634'],
}
const from = path.join(root, 'node_modules', READER_MODEL)
for (const [name, [file, sum]] of Object.entries(MODELS)) {
  const model = fs.readFileSync(path.join(from, file))
  const found = createHash('sha256').update(model).digest('hex')
  if (found !== sum) throw new Error(`${READER_MODEL}/${file} is not the published model (sha256 ${found})`)
  fs.writeFileSync(path.join(dest, `${name}.bin`), packModel(model))
}
fs.copyFileSync(path.join(from, 'dictionary.json'), path.join(dest, 'letters.json'))
fs.copyFileSync(path.join(from, 'LICENSE'), path.join(dest, 'LICENSE-PP-OCRv6.txt'))
fs.copyFileSync(path.join(root, 'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm'), path.join(dest, 'engine.wasm'))
// The package has no license text for the libraries compiled into the engine.
// This is the list its project publishes for the same version, so an update of
// the package stops here until the new one is added.
fs.copyFileSync(
  path.join(root, `third-party/onnxruntime-${version('onnxruntime-web')}-ThirdPartyNotices.txt`),
  path.join(dest, 'engine-ThirdPartyNotices.txt'),
)
console.log(`Copied the newer text reader to ${path.relative(root, dest)}/`)
