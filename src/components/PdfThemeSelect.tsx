import { rgbToCss } from '../colors'
import { t } from '../i18n'
import { PDF_THEME_IDS, PDF_THEMES, themeDayColor, type PdfThemeId } from '../pdfThemes'
import { LEAF_PATH, STEM_PATH, VEINS_PATH } from '../pdfLogo'

export function pdfThemeName(id: PdfThemeId): string {
  switch (id) {
    case 'fareleaf':
      return 'Fareleaf'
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

/** The first page of a PDF in a theme, very small. Paper is white in dark mode too. */
function PagePreview({ id }: { id: PdfThemeId }) {
  const theme = PDF_THEMES[id]
  const main = rgbToCss(theme.main)
  const line = rgbToCss(theme.border)
  return (
    <svg viewBox="0 0 80 96" aria-hidden="true" focusable="false">
      <rect width="80" height="96" fill="#fff" />
      <rect width="80" height="3" fill={main} />
      <rect x="8" y="10" width="30" height="4" rx="1" fill={rgbToCss(theme.text)} />
      {theme.logo && (
        <g transform="translate(58 5) scale(0.032)" fill="none" strokeLinecap="round">
          <path d={LEAF_PATH} fill={main} />
          <path d={VEINS_PATH} stroke="#fff" strokeWidth="26" />
          <path d={STEM_PATH} stroke={rgbToCss(theme.accent)} strokeWidth="30" />
        </g>
      )}
      <rect x="8" y="22" width="64" height="13" rx="2" fill={rgbToCss(theme.panel)} />
      <rect x="48" y="26" width="20" height="5" rx="1" fill={main} />
      {[1, 2, 3].map((day) => {
        const y = 24 + day * 16
        return (
          <g key={day}>
            <rect x="8" y={y} width="64" height="6" fill={rgbToCss(themeDayColor(theme, day))} />
            <rect x="8" y={y + 9} width="38" height="2" fill={line} />
            <rect x="58" y={y + 9} width="14" height="2" fill={line} />
          </g>
        )
      })}
    </svg>
  )
}

/** The look of exported PDFs, each shown as a small page. */
export default function PdfThemeSelect({ value, onChange }: { value: PdfThemeId; onChange: (theme: PdfThemeId) => void }) {
  return (
    <fieldset className="pdf-themes">
      <legend className="sr-only">{t('PDF theme')}</legend>
      {PDF_THEME_IDS.map((id) => (
        <label key={id} className={id === value ? 'checked' : undefined}>
          <input type="radio" name="pdf-theme" checked={id === value} onChange={() => onChange(id)} />
          <PagePreview id={id} />
          <span>{pdfThemeName(id)}</span>
        </label>
      ))}
    </fieldset>
  )
}
