import { memo, type ReactNode } from 'react'
import { DRAWN_H, coverArt, SCENES, type SceneId } from '../pdfArt'
import { rgbToCss } from '../colors'
import { PDF_THEMES, type PdfThemeId } from '../pdfThemes'
import { useWidth } from '../hooks/useWidth'
import { Scene } from './PdfThemeSelect'

/**
 * The scene that goes with a PDF theme on screen. The first theme has none in
 * the PDF, and takes the forest, whose greens are the app's. Plain stays plain.
 */
export function sceneFor(theme: PdfThemeId): SceneId | undefined {
  return theme === 'fareleaf' ? 'forest' : PDF_THEMES[theme].scene
}

/** What is behind white text in a theme, from the top down. */
export function coverColor(theme: PdfThemeId): string {
  const scene = sceneFor(theme)
  if (!scene) return rgbToCss(PDF_THEMES[theme].main)
  return rgbToCss(SCENES[scene].sky[0])
}

const Art = memo(function Art({ scene, width }: { scene: SceneId; width: number }) {
  const edge = DRAWN_H - 7
  return (
    <svg
      className="cover-art"
      viewBox={`0 0 ${width} ${DRAWN_H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <Scene shapes={coverArt(scene, width)} />
      <path
        className="cover-edge"
        d={`M0 ${DRAWN_H + 2}V${edge}C${width * 0.25} ${edge - 14} ${width * 0.45} ${edge + 8} ${width * 0.68} ${edge - 5}S${width * 0.9} ${edge - 9} ${width} ${edge - 3}V${DRAWN_H + 2}Z`}
      />
    </svg>
  )
})

/** The top of a screen: words in white over the scene of a PDF theme. */
export default function Cover({
  theme,
  back,
  tall = false,
  children,
}: {
  theme: PdfThemeId
  back: ReactNode
  /** Room between the words and the scene, for words that reach across. */
  tall?: boolean
  children: ReactNode
}) {
  const width = useWidth()
  const scene = sceneFor(theme)
  return (
    <header className={`cover${!scene ? ' bare' : tall ? ' tall' : ''}`} style={{ background: coverColor(theme) }}>
      {scene && <Art scene={scene} width={Math.max(390, width)} />}
      {back}
      <div className="cover-words">{children}</div>
    </header>
  )
}
