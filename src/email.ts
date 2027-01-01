/**
 * Reading a saved email (.eml): its headers, its text and what is attached.
 *
 * Works on the file alone. Nothing an email points to is ever loaded: a
 * picture in one is most often there to tell the sender it was opened.
 */

export interface EmailAttachment {
  name: string
  /** Lower case, such as "application/pdf". */
  type: string
  data: Uint8Array<ArrayBuffer>
  /** A picture the email's own layout shows, such as a logo. */
  inLayout: boolean
}

export interface Email {
  from: string
  subject: string
  /** When it was sent, as local yyyy-mm-dd. */
  date?: string
  /** The Date header as written. */
  sent: string
  html?: string
  text?: string
  attachments: EmailAttachment[]
}

/** An email file, by its type or its name. */
export function isEmailFile(file: File): boolean {
  return file.type === 'message/rfc822' || /\.eml$/i.test(file.name)
}

/** What older Outlook for Windows saves and drags out, in a format of its own. */
export function isOutlookFile(file: File): boolean {
  return file.type === 'application/vnd.ms-outlook' || /\.msg$/i.test(file.name)
}

/** The text of an email as a web page or as plain text: pasted, or saved that way. */
export function isTextFile(file: File): boolean {
  return /^text\/(?:html|plain)\b/.test(file.type) || /\.(?:html?|txt)$/i.test(file.name)
}

type Headers = Map<string, string>

// Parts inside parts. A real email has three or four levels.
const MOST_LEVELS = 12

/** One character for each byte, so that the file can be cut up as text. */
function asBytes(data: Uint8Array): string {
  let out = ''
  for (let i = 0; i < data.length; i += 0x8000) out += String.fromCharCode(...data.subarray(i, i + 0x8000))
  return out
}

function toBytes(s: string): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff
  return out
}

function decodeText(data: Uint8Array, charset: string | undefined): string {
  // An email that doesn't say is UTF-8 or plain ASCII nowadays; when it is
  // not, its bytes don't make sense as UTF-8.
  try {
    return new TextDecoder(charset || 'utf-8', { fatal: !charset }).decode(data)
  } catch {
    return new TextDecoder('windows-1252').decode(data)
  }
}

function fromBase64(s: string): Uint8Array<ArrayBuffer> {
  const clean = s.replace(/[^A-Za-z0-9+/]/g, '')
  // A file cut short leaves one character over, which stands for nothing.
  return toBytes(atob(clean.length % 4 === 1 ? clean.slice(0, -1) : clean))
}

const fromHex = (s: string) => s.replace(/=([0-9a-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))

/** "=?utf-8?Q?Caf=C3=A9?=" as "Café". */
function decodeWords(value: string): string {
  return (
    value
      // The space between two encoded words is only there to break the line.
      .replace(/(\?=)\s+(?==\?)/g, '$1')
      .replace(/=\?([^?\s]+)\?([bq])\?([^?]*)\?=/gi, (whole, charset: string, how: string, body: string) => {
        try {
          const data = how.toLowerCase() === 'b' ? fromBase64(body) : toBytes(fromHex(body.replace(/_/g, ' ')))
          return decodeText(data, charset.split('*')[0])
        } catch {
          return whole
        }
      })
  )
}

/** A header as it reads: sent as encoded words, or as plain UTF-8. */
const headerText = (headers: Headers, name: string) =>
  decodeWords(decodeText(toBytes(headers.get(name) ?? ''), undefined)).replace(/\s+/g, ' ').trim()

function splitHeaders(raw: string): { headers: Headers; body: string } {
  const gap = /\r?\n\r?\n/.exec(raw)
  const head = gap ? raw.slice(0, gap.index) : raw
  const headers: Headers = new Map()
  for (const line of head.replace(/\r?\n[ \t]+/g, ' ').split(/\r?\n/)) {
    const colon = line.indexOf(':')
    if (colon < 1) continue
    const name = line.slice(0, colon).trim().toLowerCase()
    if (!headers.has(name)) headers.set(name, line.slice(colon + 1).trim())
  }
  return { headers, body: gap ? raw.slice(gap.index + gap[0].length) : '' }
}

/** 'text/html; charset="utf-8"' as its value and its settings. */
function splitValue(value: string | undefined): { value: string; settings: Map<string, string> } {
  const settings = new Map<string, string>()
  const [first = ''] = (value ?? '').split(';')
  for (const m of (value ?? '').slice(first.length).matchAll(/;\s*([^\s=;]+)\s*=\s*(?:"((?:\\.|[^"\\])*)"|([^;]*))/g)) {
    settings.set(m[1].toLowerCase(), m[2] !== undefined ? m[2].replace(/\\(.)/g, '$1') : m[3].trim())
  }
  return { value: first.trim().toLowerCase(), settings }
}

/** The name of an attached file, which may be cut into parts and encoded (RFC 2231). */
function fileName(disposition: Map<string, string>, type: Map<string, string>): string {
  for (const [settings, key] of [
    [disposition, 'filename'],
    [type, 'name'],
  ] as const) {
    const plain = settings.get(key)
    if (plain) return decodeWords(decodeText(toBytes(plain), undefined))
    let whole = settings.get(`${key}*`) ?? ''
    for (let i = 0; !settings.has(`${key}*`); i++) {
      const part = settings.get(`${key}*${i}*`) ?? settings.get(`${key}*${i}`)
      if (part === undefined) break
      whole += part
    }
    if (!whole) continue
    const m = /^([^']*)'[^']*'(.*)$/.exec(whole)
    const bytes = toBytes((m ? m[2] : whole).replace(/%([0-9a-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16))))
    return decodeText(bytes, m?.[1])
  }
  return ''
}

function decodeBody(body: string, encoding: string): Uint8Array<ArrayBuffer> {
  if (encoding === 'base64') return fromBase64(body)
  if (encoding === 'quoted-printable') return toBytes(fromHex(body.replace(/[ \t]+(?=\r?\n|$)/g, '').replace(/=\r?\n/g, '')))
  return toBytes(body)
}

/** The parts between a multipart's boundary lines. */
function splitParts(body: string, boundary: string): string[] {
  const parts: string[] = []
  const mark = `--${boundary}`
  let start = -1
  for (let at = body.indexOf(mark); at >= 0; at = body.indexOf(mark, at + mark.length)) {
    if (at > 0 && body[at - 1] !== '\n') continue
    const after = body.slice(at + mark.length, at + mark.length + 2)
    // One boundary can begin with another's name.
    if (!/^(?:--|[ \t\r\n]|$)/.test(after)) continue
    if (start >= 0) parts.push(body.slice(start, at).replace(/\r?\n$/, ''))
    if (after === '--') return parts
    const end = body.indexOf('\n', at)
    if (end < 0) return parts
    start = end + 1
  }
  // No closing line: a file that was cut short.
  if (start >= 0) parts.push(body.slice(start))
  return parts
}

function localDate(sent: string): string | undefined {
  const d = new Date(sent.replace(/\s*\([^)]*\)\s*$/, ''))
  if (Number.isNaN(d.getTime())) return undefined
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n, i) => String(n).padStart(i ? 2 : 4, '0')).join('-')
}

const EXTENSION_TYPES: [RegExp, string][] = [
  [/\.pdf$/i, 'application/pdf'],
  [/\.jpe?g$/i, 'image/jpeg'],
  [/\.png$/i, 'image/png'],
  [/\.hei[cf]$/i, 'image/heic'],
  [/\.webp$/i, 'image/webp'],
  [/\.eml$/i, 'message/rfc822'],
]

/** Take a saved email apart. Throws for a file that is not one. */
export function parseEmail(data: Uint8Array): Email {
  const top = splitHeaders(asBytes(data).replace(/^(?:\u00ef\u00bb\u00bf)?\s*(?:From [^\n]*\n)?/, ''))
  if (!['from', 'subject', 'date', 'content-type', 'mime-version', 'received'].some((name) => top.headers.has(name))) {
    throw new Error('Not an email')
  }
  const sent = headerText(top.headers, 'date')
  const email: Email = {
    from: headerText(top.headers, 'from'),
    subject: headerText(top.headers, 'subject'),
    date: localDate(sent),
    sent,
    attachments: [],
  }
  const ids: (string | undefined)[] = []

  const walk = ({ headers, body }: { headers: Headers; body: string }, level: number) => {
    const type = splitValue(headers.get('content-type') ?? 'text/plain')
    const disposition = splitValue(headers.get('content-disposition'))
    const boundary = type.settings.get('boundary')
    if (type.value.startsWith('multipart/') && boundary) {
      if (level < MOST_LEVELS) for (const part of splitParts(body, boundary)) walk(splitHeaders(part), level + 1)
      return
    }
    const bytes = decodeBody(body, (headers.get('content-transfer-encoding') ?? '').trim().toLowerCase())
    const name = fileName(disposition.settings, type.settings)
    const isText = type.value === 'text/html' || type.value === 'text/plain'
    if (isText && disposition.value !== 'attachment' && !name) {
      const text = decodeText(bytes, type.settings.get('charset'))
      const key = type.value === 'text/html' ? 'html' : 'text'
      // A signature or a mailing list's footer can come as a second part.
      email[key] = email[key] === undefined ? text : `${email[key]}\n${text}`
      return
    }
    ids.push(headers.get('content-id')?.replace(/^\s*<|>\s*$/g, ''))
    email.attachments.push({
      name,
      // Some senders call every attachment a plain run of bytes.
      type: EXTENSION_TYPES.find(([ending]) => ending.test(name))?.[1] ?? type.value,
      data: bytes,
      inLayout: false,
    })
  }
  walk(top, 0)

  email.attachments.forEach((a, i) => {
    const id = ids[i]
    a.inLayout = !!id && !!email.html && (email.html.includes(`cid:${id}`) || email.html.includes(`cid:${encodeURIComponent(id)}`))
  })
  return email
}
