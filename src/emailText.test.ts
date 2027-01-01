// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { linesOfHtml, linesOfText, textOfLines } from './emailText'

const text = (html: string) => textOfLines(linesOfHtml(html)).split('\n')

describe('linesOfHtml', () => {
  it('keeps a label and its amount on one line, through tables inside tables', () => {
    expect(
      linesOfHtml(
        '<table><tr><td><table><tr><td><p>Total</p></td></tr></table></td><td align="right"><table><tr><td><b>$23.45</b></td></tr></table></td></tr></table>',
      ),
    ).toEqual([{ cells: ['Total', '$23.45'] }])
  })

  it('pairs up a column of labels with a column of amounts', () => {
    expect(text('<table><tr><td>Fare<br>Tip<br>Total</td><td>$10.00<br>$2.00<br>$12.00</td></tr></table>')).toEqual([
      'Fare $10.00',
      'Tip $2.00',
      'Total $12.00',
    ])
  })

  it('puts columns of different lengths one after another', () => {
    expect(text('<table><tr><td><p>One</p><p>Two</p></td><td>Side</td></tr></table>')).toEqual(['One', 'Two', 'Side'])
  })

  it('sets one amount beside the first of the lines about it', () => {
    expect(text('<table><tr><td>Pro plan<br>Qty 1</td><td>$20.00</td></tr></table>')).toEqual(['Pro plan $20.00', 'Qty 1'])
  })

  it('leaves out what the sender hides, scripts and styles', () => {
    expect(
      text(
        '<style>p{color:red}</style><div style="display: none; max-height:0">Preview</div><div style="font-size:0px">x</div><p style="font-size:0.9em">Shown\u200b</p><script>alert(1)</script>',
      ),
    ).toEqual(['Shown'])
  })

  it("has a logo's name, and never makes an element of the page", () => {
    expect(text('<img alt="Coastal Air" src="https://example.com/open.gif"><p>Hi</p>')).toEqual(['Coastal Air', 'Hi'])
    expect(text('<img alt="Coastal Air logo"><img alt="Logo">')).toEqual(['Coastal Air'])
    expect(document.querySelector('img')).toBeNull()
  })
})

describe('textOfLines', () => {
  it('puts an amount on the line of the label above it', () => {
    expect(textOfLines(linesOfText('Total\n$23.45\n\nDec 20, 2026\n$5.00'))).toBe('Total $23.45\nDec 20, 2026\n$5.00')
  })

  it('takes wide gaps as columns and drops rules', () => {
    expect(linesOfText('-----\nRoom      120.00\n=====')).toEqual([{ cells: ['Room', '120.00'] }])
  })
})
