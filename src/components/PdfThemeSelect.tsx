import { memo } from 'react'
import { rgbToCss } from '../colors'
import { t } from '../i18n'
import { PDF_THEME_IDS, PDF_THEMES, themeDayColor, type PdfThemeId } from '../pdfThemes'
import { bannerArt, ON_SCENE, pageArt, type Shape } from '../pdfArt'
import { placeOwnLogo, type OwnLogo } from '../ownLogo'
import { LEAF_PATH, STEM_PATH, VEINS_PATH } from '../pdfLogo'

export function pdfThemeName(id: PdfThemeId): string {
  switch (id) {
    case 'fareleaf':
      return 'Fareleaf'
    case 'forest':
      return t('Forest')
    case 'ocean':
      return t('Ocean')
    case 'autumn':
      return t('Autumn')
    case 'blossom':
      return t('Blossom')
    case 'lavender':
      return t('Lavender')
    case 'plain':
      return t('Plain')
  }
}

const W = 612
const H = 740

/** The same drawing as in the PDF. */
export function Scene({ shapes }: { shapes: Shape[] }) {
  return shapes.map(({ path, fill, stroke, width }, i) => (
    <path key={i} d={path} fill={fill ? rgbToCss(fill) : 'none'} stroke={stroke && rgbToCss(stroke)} strokeWidth={width} strokeLinecap="round" />
  ))
}

/** The first page of a PDF in a theme, very small. Paper is white in dark mode too. */
export const PagePreview = memo(function PagePreview({ id, logo }: { id: PdfThemeId; logo?: OwnLogo }) {
  const theme = PDF_THEMES[id]
  const { scene } = theme
  const main = rgbToCss(theme.main)
  const line = rgbToCss(theme.border)
  const top = 130
  const own = logo && placeOwnLogo(logo, 564, scene !== undefined, 1.6)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      <rect width={W} height={H} fill="#fff" />
      {scene ? (
        <>
          <Scene shapes={pageArt(scene, 1, W, H)} />
          <Scene shapes={bannerArt(scene, W)} />
        </>
      ) : (
        <rect width={W} height="24" fill={main} />
      )}
      <rect x="48" y={scene ? 34 : 62} width="220" height="28" rx="6" fill={rgbToCss(scene ? ON_SCENE : theme.text)} />
      {own && (
        // Without a scene, below the bar, which is thicker here than in the PDF.
        <g transform={`translate(0 ${scene ? 0 : 24})`}>
          {own.panel && (
            <rect x={own.panel.x} y={own.panel.y} width={own.panel.w} height={own.panel.h} rx="8" fill={own.panel.white ? '#fff' : main} />
          )}
          <image href={logo.image} x={own.x} y={own.y} width={own.w} height={own.h} />
        </g>
      )}
      {!own && theme.logo && (
        <g transform={`translate(${scene ? 496 : 470} ${scene ? 0 : 38}) scale(${scene ? 0.16 : 0.22})`} fill="none" strokeLinecap="round">
          <path d={LEAF_PATH} fill={rgbToCss(scene ? ON_SCENE : theme.main)} />
          <path d={VEINS_PATH} stroke={scene ? main : '#fff'} strokeWidth="26" />
          <path d={STEM_PATH} stroke={rgbToCss(scene ? ON_SCENE : theme.accent)} strokeWidth="30" />
        </g>
      )}
      <rect x="48" y={top} width="516" height="84" rx="12" fill={rgbToCss(theme.panel)} />
      <rect x="392" y={top + 26} width="146" height="32" rx="6" fill={main} />
      {[1, 2, 3].map((day) => {
        const y = top + 110 + (day - 1) * 124
        return (
          <g key={day}>
            <rect x="48" y={y} width="516" height="44" fill={rgbToCss(themeDayColor(theme, day))} />
            <rect x="48" y={y + 68} width="300" height="16" fill={line} />
            <rect x="454" y={y + 68} width="110" height="16" fill={line} />
          </g>
        )
      })}
    </svg>
  )
})

/** The look of exported PDFs, each shown as a small page. */
export default function PdfThemeSelect({ value, logo, onChange }: { value: PdfThemeId; logo?: OwnLogo; onChange: (theme: PdfThemeId) => void }) {
  return (
    <fieldset className="pdf-themes">
      <legend className="sr-only">{t('PDF theme')}</legend>
      {PDF_THEME_IDS.map((id) => (
        <label key={id} className={id === value ? 'checked' : undefined}>
          <input type="radio" name="pdf-theme" checked={id === value} onChange={() => onChange(id)} />
          <PagePreview id={id} logo={logo} />
          <span>{pdfThemeName(id)}</span>
        </label>
      ))}
    </fieldset>
  )
}
