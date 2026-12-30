// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import LanguageSelect from './LanguageSelect'
import { setLanguage } from '../i18n'

const failFrench = vi.hoisted(() => ({ now: () => {} }))
vi.mock('../i18n', async (original) => {
  const real = await original<typeof import('../i18n')>()
  return {
    ...real,
    setLanguage: (lang: Parameters<typeof real.setLanguage>[0]) =>
      lang === 'fr'
        ? new Promise<void>((_, reject) => (failFrench.now = () => reject(new Error('offline'))))
        : real.setLanguage(lang),
  }
})

afterEach(async () => {
  cleanup()
  await act(() => setLanguage(null))
})

const select = () => screen.getByRole<HTMLSelectElement>('combobox')

it('goes back to the language in use when one cannot be loaded, and says so', async () => {
  render(<LanguageSelect />)
  fireEvent.change(select(), { target: { value: 'fr' } })
  await act(async () => failFrench.now())
  expect(select().value).toBe('')
  expect(screen.getByRole('alert')).toBeTruthy()
})

it('keeps the language picked after one that fails to load', async () => {
  render(<LanguageSelect />)
  fireEvent.change(select(), { target: { value: 'fr' } })
  fireEvent.change(select(), { target: { value: 'de' } })
  await vi.waitFor(() => expect(document.documentElement.lang).toBe('de'))
  await act(async () => failFrench.now())
  expect(select().value).toBe('de')
  expect(screen.queryByRole('alert')).toBeNull()
})
