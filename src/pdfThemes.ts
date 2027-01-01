import { DAY_COLORS, dayColor, type Rgb } from './colors'
import type { SceneId } from './pdfArt'
import type { Profile } from './profile'

/**
 * The looks an exported PDF can have, picked in the menu. Only colours, the logo
 * and the scenes of pdfArt.ts differ: the words and figures are the same in all
 * of them.
 */
export const PDF_THEME_IDS = ['fareleaf', 'forest', 'ocean', 'autumn', 'blossom', 'lavender', 'plain'] as const
export type PdfThemeId = (typeof PDF_THEME_IDS)[number]

export interface PdfTheme {
  /** The Fareleaf logo on the first page. Nothing else in a PDF names the app. */
  logo: boolean
  /** Drawn on the pages, by pdfArt.ts. */
  scene?: SceneId
  /** Headings, totals, lines and the logo's leaf. */
  main: Rgb
  /** Behind the table's headings. */
  pale: Rgb
  /** Behind the facts and the totals. */
  panel: Rgb
  /** What needs a look, such as a missing receipt, and the leaf's stem. */
  accent: Rgb
  text: Rgb
  muted: Rgb
  border: Rgb
  /** One for each day of a trip, as in DAY_COLORS: dark enough for white text, and none of them red. */
  days: readonly Rgb[]
}

export const PDF_THEMES: Record<PdfThemeId, PdfTheme> = {
  // The app's own palette, and its day colours.
  fareleaf: {
    logo: true,
    main: [20, 83, 45], // #14532d
    pale: [230, 240, 232], // #e6f0e8
    panel: [250, 246, 238], // #faf6ee
    accent: [180, 83, 9], // #b45309
    text: [28, 38, 32], // #1c2620
    muted: [92, 102, 95], // #5c665f
    border: [230, 223, 209], // #e6dfd1
    days: DAY_COLORS,
  },
  // Pine, moss, lake, bark, fern and dusk.
  forest: {
    logo: true,
    scene: 'forest',
    main: [18, 78, 56], // #124e38
    pale: [224, 240, 228], // #e0f0e4
    panel: [244, 249, 243], // #f4f9f3
    accent: [160, 82, 10], // #a0520a
    text: [24, 38, 32], // #182620
    muted: [84, 100, 90], // #54645a
    border: [212, 226, 214], // #d4e2d6
    days: [
      [18, 78, 56], // #124e38
      [88, 92, 24], // #585c18
      [34, 84, 104], // #225468
      [104, 74, 44], // #684a2c
      [44, 98, 50], // #2c6232
      [76, 70, 112], // #4c4670
    ],
  },
  // Deep water, lagoon, dusk, kelp, storm and driftwood.
  ocean: {
    logo: true,
    scene: 'ocean',
    main: [15, 61, 94], // #0f3d5e
    pale: [225, 236, 244], // #e1ecf4
    panel: [243, 247, 250], // #f3f7fa
    accent: [176, 80, 16], // #b05010
    text: [26, 36, 46], // #1a242e
    muted: [86, 98, 110], // #56626e
    border: [211, 221, 229], // #d3dde5
    days: [
      [15, 61, 94], // #0f3d5e
      [23, 96, 104], // #176068
      [62, 72, 130], // #3e4882
      [44, 92, 70], // #2c5c46
      [74, 86, 98], // #4a5662
      [108, 78, 50], // #6c4e32
    ],
  },
  // Rust, moss, ochre, cranberry, bark and the last green.
  autumn: {
    logo: true,
    scene: 'autumn',
    main: [124, 52, 16], // #7c3410
    pale: [247, 231, 216], // #f7e7d8
    panel: [252, 246, 237], // #fcf6ed
    accent: [150, 84, 0], // #965400
    text: [44, 32, 24], // #2c2018
    muted: [108, 94, 82], // #6c5e52
    border: [233, 219, 201], // #e9dbc9
    days: [
      [124, 52, 16], // #7c3410
      [84, 88, 28], // #54581c
      [120, 78, 10], // #784e0a
      [106, 46, 66], // #6a2e42
      [84, 66, 52], // #544234
      [48, 88, 66], // #305842
    ],
  },
  // Cherry blossom, leaf, branch, wisteria, pond and honey.
  blossom: {
    logo: true,
    scene: 'blossom',
    main: [134, 44, 86], // #862c56
    pale: [250, 230, 239], // #fae6ef
    panel: [253, 246, 249], // #fdf6f9
    accent: [160, 78, 16], // #a04e10
    text: [42, 30, 37], // #2a1e25
    muted: [108, 92, 101], // #6c5c65
    border: [238, 217, 227], // #eed9e3
    days: [
      [134, 44, 86], // #862c56
      [70, 94, 48], // #465e30
      [104, 74, 60], // #684a3c
      [92, 68, 126], // #5c447e
      [40, 96, 96], // #286060
      [122, 78, 20], // #7a4e14
    ],
  },
  // Lavender, sage, evening sky, heather, stone and pine.
  lavender: {
    logo: true,
    scene: 'lavender',
    main: [74, 56, 124], // #4a387c
    pale: [235, 230, 246], // #ebe6f6
    panel: [248, 246, 252], // #f8f6fc
    accent: [168, 80, 16], // #a85010
    text: [34, 30, 46], // #221e2e
    muted: [98, 92, 112], // #625c70
    border: [224, 218, 236], // #e0daec
    days: [
      [74, 56, 124], // #4a387c
      [78, 92, 56], // #4e5c38
      [44, 84, 116], // #2c5474
      [116, 58, 104], // #743a68
      [92, 82, 74], // #5c524a
      [34, 94, 86], // #225e56
    ],
  },
  // No logo and no colour but the accent, for an office that wants a neutral
  // report, or a printer without colour.
  plain: {
    logo: false,
    main: [38, 42, 46], // #262a2e
    pale: [234, 235, 236], // #eaebec
    panel: [246, 246, 247], // #f6f6f7
    accent: [150, 74, 8], // #964a08
    text: [28, 30, 32], // #1c1e20
    muted: [92, 96, 100], // #5c6064
    border: [220, 222, 224], // #dcdee0
    days: [
      [38, 42, 46], // #262a2e
      [92, 97, 102], // #5c6166
      [62, 67, 72], // #3e4348
    ],
  },
}

export function isPdfThemeId(v: unknown): v is PdfThemeId {
  return PDF_THEME_IDS.includes(v as PdfThemeId)
}

/**
 * The theme picked on this device. `hidePreparedWith` is from before there were
 * themes: whoever turned the app's name off then gets the theme without it.
 */
export function pdfThemeOf(profile: Profile): PdfThemeId {
  return profile.pdfTheme ?? (profile.hidePreparedWith ? 'plain' : 'fareleaf')
}

/**
 * The profile with a theme picked. The plain one also sets `hidePreparedWith`,
 * so that the name stays off in a version from before the themes.
 */
export function withPdfTheme(profile: Profile, theme: PdfThemeId): Profile {
  const { pdfTheme: _theme, hidePreparedWith: _hide, ...rest } = profile
  if (theme === 'fareleaf') return rest
  return { ...rest, pdfTheme: theme, ...(theme === 'plain' ? { hidePreparedWith: true as const } : {}) }
}

/** The colour of a day of a trip in a theme. Longer trips go round again. */
export function themeDayColor(theme: PdfTheme, dayNumber: number): Rgb {
  return dayColor(dayNumber, theme.days)
}
