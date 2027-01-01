import { describe, expect, it } from 'vitest'
import { parseEmail } from './email'

const bytes = (s: string) => new TextEncoder().encode(s)
const read = (lines: string[]) => parseEmail(bytes(lines.join('\r\n')))

describe('parseEmail', () => {
  it('reads encoded headers, a folded one among them', () => {
    const email = read([
      'From: =?utf-8?Q?Caf=C3=A9_Soleil?= <hello@example.com>',
      'Subject: =?UTF-8?B?VmllbGVuIA==?=',
      ' =?UTF-8?B?RGFuaw==?=',
      'Date: Thu, 03 Dec 2026 12:00:00 +0000 (UTC)',
      '',
      'Total 4.00',
    ])
    expect(email.from).toBe('Café Soleil <hello@example.com>')
    expect(email.subject).toBe('Vielen Dank')
    expect(email.date).toBe('2026-12-03')
    expect(email.text).toBe('Total 4.00')
  })

  it('decodes quoted-printable in the character set the part names', () => {
    const email = read([
      'From: a@example.com',
      'Content-Type: text/html; charset="iso-8859-1"',
      'Content-Transfer-Encoding: quoted-printable',
      '',
      '<p>Caf=E9 <b>12,50=',
      '</b></p>',
    ])
    expect(email.html).toBe('<p>Café <b>12,50</b></p>')
  })

  it('takes nested parts apart, and tells a logo from an attachment', () => {
    const email = read([
      'From: a@example.com',
      'Content-Type: multipart/mixed; boundary="out"',
      '',
      'Preamble nobody sees',
      '--out',
      'Content-Type: multipart/related; boundary=out-in',
      '',
      '--out-in',
      'Content-Type: text/html; charset=utf-8',
      '',
      '<img src="cid:logo@x">Hello',
      '--out-in',
      'Content-Type: image/png; name=logo.png',
      'Content-ID: <logo@x>',
      'Content-Transfer-Encoding: base64',
      '',
      'AAEC',
      '--out-in--',
      '--out',
      'Content-Type: application/octet-stream',
      "Content-Disposition: attachment; filename*0*=utf-8''Re%C3%A7u; filename*1=.pdf",
      'Content-Transfer-Encoding: base64',
      '',
      'JVBE',
      'Rg==',
      '--out--',
      'after',
    ])
    expect(email.html).toBe('<img src="cid:logo@x">Hello')
    expect(email.attachments.map(({ name, type, inLayout }) => ({ name, type, inLayout }))).toEqual([
      { name: 'logo.png', type: 'image/png', inLayout: true },
      { name: 'Reçu.pdf', type: 'application/pdf', inLayout: false },
    ])
    expect(new TextDecoder().decode(email.attachments[1].data)).toBe('%PDF')
  })

  it('reads what there is of a file cut short', () => {
    const email = read(['From: a@example.com', 'Content-Type: multipart/mixed; boundary=b', '', '--b', 'Content-Type: text/plain', '', 'Total 9.00'])
    expect(email.text).toBe('Total 9.00')
  })

  it('refuses a file that is not an email', () => {
    expect(() => parseEmail(bytes('%PDF-1.7 not an email'))).toThrow()
  })
})
