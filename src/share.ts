/**
 * Hand a file to the OS share sheet if available (mobile: save to Files,
 * Drive, Dropbox, …); otherwise trigger a plain browser download.
 * Returns true if the file was handed off, false if the user cancelled the
 * share sheet or the handoff could not be initiated.
 *
 * Caveat callers must respect: the download path can only confirm that the
 * browser *accepted* the download, not that the user actually kept the file —
 * a plain <a download> fires no completion event. So a `true` here means
 * "handed to the browser", not "safely saved". Callers that record a backup as
 * complete (see backup.ts) should treat it as best-effort, not proof.
 *
 * The file is shared with no title. An iPhone treats a title as a second thing
 * to share, and saves it as a text file beside the real one.
 *
 * `onDownload` is called when the file went to a download, which on a phone
 * means it is still only on that phone.
 */
export async function shareOrDownloadFile(file: File, onDownload?: () => void): Promise<boolean> {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return true
    } catch (err) {
      if ((err as DOMException).name === 'AbortError') return false
      // Any other refusal falls through to the download below. The usual one
      // is NotAllowedError: the share sheet needs a recent tap, and building
      // a large PDF or backup can take longer than the browser allows. The
      // file is already made, so saving it beats reporting a failure that
      // retrying would only repeat.
    }
  }
  const url = URL.createObjectURL(file)
  try {
    const a = document.createElement('a')
    a.href = url
    a.download = file.name
    document.body.appendChild(a)
    a.click()
    a.remove()
  } catch {
    // The click was blocked/failed — report failure rather than a false success.
    URL.revokeObjectURL(url)
    return false
  }
  // Revoking synchronously right after click() can cancel the download before
  // the browser has read the blob (a known footgun on some browsers). Defer it.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  onDownload?.()
  return true
}

// Devices allow 255 bytes for a whole name, and a Japanese letter takes three.
const MAX_NAME_BYTES = 200

/** A file name without the characters that one platform or another can't have in one. */
export function safeFileName(name: string, fallback: string): string {
  // Letters in any script are kept. Stripping to ASCII turned a report named
  // in Japanese or Greek into "_".
  const cleaned = name.replace(/[\s\/\\:*?"<>|\u0000-\u001f]+/g, '_').replace(/^[._]+|[._]+$/g, '')
  // Cut between letters: half an emoji is no letter at all.
  let kept = ''
  let size = 0
  for (const letter of cleaned) {
    size += new TextEncoder().encode(letter).length
    if (size > MAX_NAME_BYTES) break
    kept += letter
  }
  return /[\p{L}\p{N}]/u.test(kept) ? kept : fallback
}

/** Put text on the clipboard. False when the browser would not. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
