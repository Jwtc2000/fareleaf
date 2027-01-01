// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'

const { exportBackup } = vi.hoisted(() => ({ exportBackup: vi.fn() }))
vi.mock('../backup', async (importOriginal) => ({ ...(await importOriginal<typeof import('../backup')>()), exportBackup }))

afterEach(() => cleanup())

describe('Everything is included', () => {
  it('names itself in the title, and goes back', async () => {
    const { default: IncludedScreen } = await import('./IncludedScreen')
    const onBack = vi.fn()
    render(<IncludedScreen onBack={onBack} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Everything is included' })).toBeInTheDocument()
    expect(document.title).toBe('Everything is included · Fareleaf')
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(onBack).toHaveBeenCalled()
  })

  it('says so when a backup fails, and allows another try', async () => {
    const { default: IncludedScreen } = await import('./IncludedScreen')
    exportBackup.mockRejectedValue(new Error('no room'))
    render(<IncludedScreen onBack={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Back up now' }))
    expect(await screen.findByText('Backup failed — try again')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back up now' })).toBeEnabled()
  })
})
