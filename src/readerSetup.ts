import { TESSERACT_DIR } from './engineDirs'

// The app's own first screen comes first: the reader is several megabytes.
const WAIT_MS = 3000
// The worker script, its engine and the English model.
const READER_FILES = 3

/** Whether the service worker already keeps every file of this version of Tesseract. */
async function isKept(): Promise<boolean> {
  const cache = await caches.open('tesseract-engine')
  const kept = (await cache.keys()).filter((request) => request.url.includes(`/${TESSERACT_DIR}/`))
  return kept.length >= READER_FILES
}

/**
 * Fetch the text readers before the first scan, so the first scan is quick and
 * works without a connection: Tesseract first, which is small and can read at
 * once, then the newer one, which takes over when it has arrived. Only what isn't on the device yet, and never
 * on a connection set to save data. The service worker is what keeps the files,
 * so without one there is nothing to gain. Returns a function that calls it off.
 */
export function fetchReaderEarly(): () => void {
  const timer = setTimeout(() => {
    void (async () => {
      const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
      if (!navigator.onLine || connection?.saveData || !navigator.serviceWorker || !('caches' in window)) return
      await navigator.serviceWorker.ready
      if (!navigator.serviceWorker.controller) return
      if (!(await isKept())) {
        const { loadBackupReader } = await import('./ocr')
        await loadBackupReader()
      }
      const newer = await import('./reader/files')
      if (!(await newer.isKept())) await newer.keep()
    })().catch(() => {
      // Only a head start: the first scan loads the reader itself.
    })
  }, WAIT_MS)
  return () => clearTimeout(timer)
}
