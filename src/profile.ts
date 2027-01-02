import { t } from './i18n'
import { isCurrencyCode } from './types'
import { cleanOwnLogo, type OwnLogo } from './ownLogo'
import { isPdfThemeId, type PdfThemeId } from './pdfThemes'

/**
 * Optional user attributes (not tied to any one report) that, when filled
 * in, are printed on the summary page of every PDF export. Stored in
 * localStorage since it's a handful of small strings, not report data.
 */
export interface Profile {
  name: string
  employeeId: string
  costCenter: string
  /** Default project number — used by reports that haven't picked their own. */
  projectNumber: string
  /**
   * Saved project numbers to pick from, so someone charging several
   * projects can bill each report to a different one. Always contains
   * `projectNumber` when that's set.
   */
  projects: string[]
  /**
   * The currency new reports give their totals in, as a three-letter code.
   * Unset is US dollars. Each report keeps its own. Added in 1.63.0.
   */
  homeCurrency?: string
  /** Never look exchange rates up. Set only when that was turned off. Added in 1.73.0. */
  typedRatesOnly?: true
  /**
   * Leave the app's name off exported PDFs. Set only when it was turned off.
   * Added in 1.61.0 as a switch. Since 1.67.0 it goes with the plain theme;
   * read it with pdfThemeOf() in pdfThemes.ts.
   */
  hidePreparedWith?: true
  /** The look of exported PDFs. Unset unless another than the first was picked. Added in 1.67.0. */
  pdfTheme?: PdfThemeId
  /** Printed on PDFs in place of Fareleaf's logo, in every theme. Added in 1.67.0. */
  logo?: OwnLogo
  /** How the expense system at work writes things, for copying expenses into it. Added in 1.58.0. */
  expenseSystem?: ExpenseSystem
}

/** Ways to write a date: 12/31/2026, 31/12/2026, 31.12.2026, 2026-12-31, 31-Dec-2026. */
export const DATE_STYLES = ['mdy', 'dmy', 'dots', 'ymd', 'month'] as const
export type DateStyle = (typeof DATE_STYLES)[number]

export interface ExpenseSystem {
  /** Its name for each of this app's categories: `{ Lodging: 'Hotel' }`. */
  types: Record<string, string>
  /** Unset, dates are written the way the device's region does. */
  dateStyle?: DateStyle
}

const PROFILE_KEY = 'br.profile'

/**
 * Plenty for one person's project list; keeps a corrupted file from
 * ballooning. The backup importer uses the same number, so a restored list
 * is never longer than one this app could have made.
 */
export const MAX_PROJECTS = 50

const emptyProfile: Profile = {
  name: '',
  employeeId: '',
  costCenter: '',
  projectNumber: '',
  projects: [],
}

function str(v: unknown): string {
  return typeof v === 'string' ? v : ''
}

/** The home currency a new report starts with: nothing for US dollars, as in every report before the choice. */
export function newReportHome(): { homeCurrency?: string } {
  const { homeCurrency } = getProfile()
  return homeCurrency && homeCurrency !== 'USD' ? { homeCurrency } : {}
}

/** Far longer than any name in a list of expense types. */
export const MAX_TYPE_NAME = 200
/** More categories than any report has; keeps a damaged file from ballooning. */
const MAX_TYPE_NAMES = 100

/** What can be used of a stored or restored `expenseSystem`; undefined when that is nothing. */
export function cleanExpenseSystem(v: unknown): ExpenseSystem | undefined {
  if (!v || typeof v !== 'object') return undefined
  const { types, dateStyle } = v as Record<string, unknown>
  const names = Object.entries(types && typeof types === 'object' ? types : {})
    .filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim() !== '')
    .slice(0, MAX_TYPE_NAMES)
    .map(([category, name]) => [category, name.slice(0, MAX_TYPE_NAME)])
  const style = DATE_STYLES.find((s) => s === dateStyle)
  if (names.length === 0 && !style) return undefined
  return { types: Object.fromEntries(names), ...(style ? { dateStyle: style } : {}) }
}

/** Trim, drop blanks, de-duplicate (case-insensitively) and cap the list. */
export function normalizeProjects(codes: string[]): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of codes) {
    const code = raw.trim()
    if (!code) continue
    const key = code.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(code)
    if (out.length === MAX_PROJECTS) break
  }
  return out
}

export function getProfile(): Profile {
  const raw = localStorage.getItem(PROFILE_KEY)
  if (!raw) return { ...emptyProfile, projects: [] }
  try {
    const parsed = JSON.parse(raw)
    const projectNumber = str(parsed.projectNumber)
    const stored = Array.isArray(parsed.projects) ? parsed.projects.map(str) : []
    const expenseSystem = cleanExpenseSystem(parsed.expenseSystem)
    const logo = cleanOwnLogo(parsed.logo)
    // Profiles saved before project lists existed only have the single
    // `projectNumber`; seed the list from it so it shows up as a choice.
    return {
      name: str(parsed.name),
      employeeId: str(parsed.employeeId),
      costCenter: str(parsed.costCenter),
      projectNumber: projectNumber.trim(),
      projects: normalizeProjects([projectNumber, ...stored]),
      ...(parsed.hidePreparedWith === true ? { hidePreparedWith: true } : {}),
      ...(isPdfThemeId(parsed.pdfTheme) ? { pdfTheme: parsed.pdfTheme } : {}),
      ...(logo ? { logo } : {}),
      ...(expenseSystem ? { expenseSystem } : {}),
      ...(isCurrencyCode(str(parsed.homeCurrency)) ? { homeCurrency: str(parsed.homeCurrency) } : {}),
      ...(parsed.typedRatesOnly === true ? { typedRatesOnly: true } : {}),
    }
  } catch {
    return { ...emptyProfile, projects: [] }
  }
}

export function saveProfile(profile: Profile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

/**
 * Add a project number to the saved list. The first one saved also becomes
 * the default, since a single-project user shouldn't have to pick one twice.
 */
export function addProject(profile: Profile, code: string): Profile {
  const projects = normalizeProjects([...profile.projects, code])
  return {
    ...profile,
    projects,
    projectNumber: profile.projectNumber || (projects.length === 1 ? projects[0] : ''),
  }
}

/**
 * Keep a number typed for one report among the saved ones. Unlike addProject it
 * never becomes the default: that would charge every other report without a
 * number of its own to this project. `code` is the number as it is saved, which
 * may differ from what was typed in its capitals.
 */
export function keepProject(profile: Profile, typed: string): { profile: Profile; code: string } {
  const projects = normalizeProjects([...profile.projects, typed])
  const key = typed.trim().toLowerCase()
  return {
    profile: { ...profile, projects },
    code: projects.find((p) => p.toLowerCase() === key) ?? typed.trim(),
  }
}

/** Remove a project number, clearing the default if that's what was removed. */
export function removeProject(profile: Profile, code: string): Profile {
  const projects = profile.projects.filter((p) => p !== code)
  return {
    ...profile,
    projects,
    projectNumber: profile.projectNumber === code ? '' : profile.projectNumber,
  }
}

/** The project a report is charged to: its own, or the profile's default. */
export function projectOf(profile: Profile, reportProjectNumber?: string): string {
  return (reportProjectNumber ?? '').trim() || profile.projectNumber.trim()
}

/**
 * The non-empty attributes, as "Label: value" pairs for the PDF, in a fixed display
 * order. `reportProjectNumber` — the project a single report is charged to
 * — takes precedence over the profile's default for that report's export.
 */
export function profileSummaryLines(profile: Profile, reportProjectNumber?: string): string[] {
  const projectNumber = projectOf(profile, reportProjectNumber)
  return [
    profile.name.trim() && `${t('Name', undefined, 'report')}: ${profile.name.trim()}`,
    profile.employeeId.trim() && `${t('Employee ID', undefined, 'report')}: ${profile.employeeId.trim()}`,
    profile.costCenter.trim() && `${t('Cost Center', undefined, 'report')}: ${profile.costCenter.trim()}`,
    projectNumber && `${t('Project Number', undefined, 'report')}: ${projectNumber}`,
  ].filter((line): line is string => Boolean(line))
}
