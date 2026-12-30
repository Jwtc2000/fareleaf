import { describe, expect, it } from 'vitest'
import { brandIn } from './merchantBrands'

describe('brandIn', () => {
  it('reads a chain through a split word, a wrong letter or a swapped digit', () => {
    expect(brandIn('MAVER IK', true)).toBe('Maverik')
    expect(brandIn('Wa1mart Supercenter', false)).toBe('Walmart')
    expect(brandIn('IN-N-0UT SPRINGFIELD', true)).toBe('In-N-Out')
    expect(brandIn('whataburger.com', false)).toBe('Whataburger')
  })

  it('takes the longest name', () => {
    expect(brandIn('Hilton Garden Inn Springfield', true)).toBe('Hilton Garden Inn')
  })

  it('counts an everyday word only as a short line in the header', () => {
    expect(brandIn('SHELL', true)).toBe('Shell')
    expect(brandIn('Taco shell 2.00', false)).toBeUndefined()
    expect(brandIn('LAKESIDE ENTERPRISE', true)).toBeUndefined()
    expect(brandIn('Next to the Subway entrance on Elm', true)).toBeUndefined()
  })

  it('does not take a points balance for the shop', () => {
    expect(brandIn('90 Hilton Honors Points', true)).toBeUndefined()
  })

  it('does not stretch a short name to a word like it', () => {
    expect(brandIn('Shelf', true)).toBeUndefined()
    expect(brandIn('Lakeside Circle Fresh Mart', true)).toBeUndefined()
    expect(brandIn('Lakeside Tacos', true)).toBeUndefined()
    expect(brandIn('1234-567 Sao Domingos', true)).toBeUndefined()
    expect(brandIn('Domlnos', true)).toBe("Domino's")
  })
})
