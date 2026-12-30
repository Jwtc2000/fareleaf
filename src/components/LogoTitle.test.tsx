// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { act } from 'react'
import { afterEach, expect, it } from 'vitest'
import { LANGUAGES, setLanguage, type Language } from '../i18n'
import { LogoTitle } from './LogoTitle'
import { LOGO_NAMES } from './logoNames'

afterEach(async () => {
  await act(() => setLanguage(null))
  localStorage.clear()
})

it('changes the name in the logo with the language, and back', async () => {
  const { container } = render(<LogoTitle />)
  const label = () => container.querySelector('svg')!.getAttribute('aria-label')
  const drawn = () => [...container.querySelectorAll('path')].map((p) => p.getAttribute('d'))
  const english = drawn()
  expect(label()).toBe('Fareleaf')

  for (const lang of (Object.keys(LANGUAGES) as Language[]).filter((l) => !['en', 'de', 'zh', 'zh-Hant'].includes(l))) {
    await act(() => setLanguage(lang))
    const { name, path } = LOGO_NAMES[lang === 'pt-PT' ? 'pt' : lang]!
    expect(label()).toBe(`Fareleaf, ${name}`)
    expect(drawn()).toContain(path)
    // The leaf is the same one in every language.
    expect(drawn().slice(0, 3)).toEqual(english.slice(0, 3))
  }

  // These keep the English name: their own is someone's mark, or too close to one.
  for (const lang of ['de', 'zh', 'zh-Hant'] as const) {
    await act(() => setLanguage(lang))
    expect(drawn()).toEqual(english)
  }

  await act(() => setLanguage('en'))
  expect(drawn()).toEqual(english)
})

it('puts the leaf on the right in Arabic only', async () => {
  const { container } = render(<LogoTitle />)
  const mirrored = () => container.querySelector('g g')!.getAttribute('transform')!.includes('scale(-0.1')
  expect(mirrored()).toBe(false)
  await act(() => setLanguage('ar'))
  expect(mirrored()).toBe(true)
})
