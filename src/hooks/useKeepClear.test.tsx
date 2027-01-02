// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { useKeepClear } from './useKeepClear'

function Foot() {
  return <div ref={useKeepClear()}>Export as PDF</div>
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const kept = () => document.documentElement.style.getPropertyValue('--kept-clear')

it('says how much of the window the buttons take, for as long as they are there', () => {
  const top = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
  top.mockReturnValue({ top: window.innerHeight - 170 } as DOMRect)
  const { unmount } = render(<Foot />)
  expect(kept()).toBe('170px')
  unmount()
  expect(kept()).toBe('')
})

it('counts buttons further down the page as taking none of it', () => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top: window.innerHeight + 400 } as DOMRect)
  render(<Foot />)
  expect(kept()).toBe('0px')
})
