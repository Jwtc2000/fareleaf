// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import UndoToast, { TOAST_MS, UNDO_MS } from './UndoToast'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))

it('stays longer with an Undo, and waits while the focus is on it', () => {
  const onClose = vi.fn()
  const undo = { id: 1, message: 'Deleted', ms: UNDO_MS, action: { label: 'Undo', run: () => {} } }
  render(<UndoToast toast={undo} onClose={onClose} />)
  wait(TOAST_MS)
  expect(onClose).not.toHaveBeenCalled()

  const button = screen.getByRole('button', { name: 'Undo' })
  act(() => button.focus())
  wait(UNDO_MS * 2)
  expect(onClose).not.toHaveBeenCalled()

  act(() => button.blur())
  wait(UNDO_MS)
  expect(onClose).toHaveBeenCalledTimes(1)
})

it('hands the focus to the heading of the screen when it is dismissed', () => {
  render(
    <>
      <h1 tabIndex={-1}>Reports</h1>
      <UndoToast toast={{ id: 1, message: 'Saved' }} onClose={() => {}} />
    </>,
  )
  const dismiss = screen.getByRole('button', { name: 'Dismiss' })
  act(() => dismiss.focus())
  fireEvent.click(dismiss)
  expect(screen.getByRole('heading')).toHaveFocus()
})
