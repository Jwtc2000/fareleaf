import { useId } from 'react'
import type { BackupPlan } from '../backup'
import { useModal } from '../hooks/useModal'
import Icon from './icons'
import { localeOf, t, tn } from '../i18n'

export interface RestoreLine {
  text: string
  /** 'warn' for something that will be lost or replaced, 'info' for the rest. */
  tone: 'warn' | 'info'
}

/**
 * What a restore of this file would do, in the words the restore prompt shows.
 * Every repair the restore makes to an old value (BackupPlan.counts) gets a
 * line here, so nothing is changed without the person being told first.
 */
export function restoreSummary(plan: BackupPlan): { taken: string; holds: string; lines: RestoreLine[] } {
  const { reports, expenses, overwrites, missingImages, skippedExpenses, unreadableAmounts, clearedAllowances } =
    plan.counts
  const exported = plan.exportedAt ? new Date(plan.exportedAt) : null
  const taken =
    exported && !Number.isNaN(exported.getTime())
      ? t('Taken {when}', { when: exported.toLocaleString(localeOf(), { dateStyle: 'medium', timeStyle: 'short' }) })
      : t('No export date recorded')
  const inFile = t('{a} and {b}', {
    a: tn(reports, '{n} report', '{n} reports'),
    b: tn(expenses, '{n} expense', '{n} expenses'),
  })
  const holds = plan.damage
    ? t('This file is damaged. {records} can be brought back from it.', { records: inFile })
    : t('It holds {records}.', { records: inFile })
  const lines: RestoreLine[] = damageLines(plan)
  lines.push(
    overwrites > 0
      ? {
          text: tn(
            overwrites,
            "{n} record already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.",
            "{n} records already on this device will be replaced by the copy in the backup, even where this device's copy is newer. That can't be undone.",
          ),
          tone: 'warn',
        }
      : { text: t('No report or expense already on this device will be replaced.'), tone: 'info' },
  )
  if (missingImages > 0) {
    lines.push({
      text: plan.damage
        ? tn(
            missingImages,
            "{n} receipt page the expenses refer to is not in this file, or can't be read, so it will be missing after the restore.",
            "{n} receipt pages the expenses refer to are not in this file, or can't be read, so they will be missing after the restore.",
          )
        : tn(
            missingImages,
            '{n} receipt page the expenses refer to is not in this file, so it will be missing after the restore.',
            '{n} receipt pages the expenses refer to are not in this file, so they will be missing after the restore.',
          ),
      tone: 'warn',
    })
  }
  // Both come only from files written by older versions; see backup.ts.
  if (skippedExpenses > 0) {
    lines.push({
      text: tn(
        skippedExpenses,
        "{n} expense in this file belongs to a report the file doesn't have, so it will be left out. The app had no way to show it.",
        "{n} expenses in this file belong to a report the file doesn't have, so they will be left out. The app had no way to show them.",
      ),
      tone: 'warn',
    })
  }
  if (unreadableAmounts > 0) {
    lines.push({
      text: tn(
        unreadableAmounts,
        "{n} expense has an amount this file couldn't hold, so it will be restored as 0. Check it after the restore.",
        "{n} expenses have amounts this file couldn't hold, so they will be restored as 0. Check them after the restore.",
      ),
      tone: 'warn',
    })
  }
  if (clearedAllowances > 0) {
    lines.push({
      text: tn(
        clearedAllowances,
        "{n} report has a daily meal allowance this file couldn't hold, so it will be restored with none. Set it again in the report menu.",
        "{n} reports have daily meal allowances this file couldn't hold, so they will be restored with none. Set them again in the report menu.",
      ),
      tone: 'warn',
    })
  }
  // The profile is not one of those records: it has no id to match on, and
  // the backup's copy simply takes the place of this device's.
  if (plan.profile) {
    lines.push({
      text: t('The name, employee ID, cost center and project numbers saved on this device will be replaced by the ones in the backup.'),
      tone: 'info',
    })
  }
  // With this much to say, what is lost goes above the rest.
  if (plan.damage) lines.sort((a, b) => Number(b.tone === 'warn') - Number(a.tone === 'warn'))
  return { taken, holds, lines }
}

/** "a", "a and b", "a, b and c". */
const inWords = (parts: string[]) =>
  parts.length < 2 ? parts.join('') : t('{a} and {b}', { a: parts.slice(0, -1).join(', '), b: parts[parts.length - 1] })

const CUT_OFF = {
  reports: 'The file stops partway through its reports, so any other reports, and expenses and photos, are lost.',
  expenses:
    'The file stops partway through its expenses. Any after that point are lost, and there is no way to tell how many. So are the photos, which come after them.',
  images: 'The file stops partway through its photos. The reports and expenses come before the photos, so the cut lost none of those.',
} as const

/** Lines for a damaged file: what is lost, and what happens to the rest. */
function damageLines(plan: BackupPlan): RestoreLine[] {
  const d = plan.damage
  if (!d) return []
  const lines: RestoreLine[] = []
  const warn = (text: string) => lines.push({ text, tone: 'warn' })
  if (d.cutOffIn) warn(t(CUT_OFF[d.cutOffIn]))
  const records = unreadableRecords(plan)
  if (records) warn(t("At least {records} in the file can't be read and will be left out.", { records }))
  if (d.duplicates > 0) {
    warn(
      tn(
        d.duplicates,
        '{n} record has the same id as an earlier one in the file. Only the first of each is used.',
        '{n} records have the same id as an earlier one in the file. Only the first of each is used.',
      ),
    )
  }
  if (d.unownedImages > 0) {
    warn(
      tn(
        d.unownedImages,
        '{n} photo in the file belongs to no expense that can be read, so it will be left out.',
        '{n} photos in the file belong to no expense that can be read, so they will be left out.',
      ),
    )
  }
  if (d.profileLost) {
    warn(t("If the file held your name, employee ID, cost center and project numbers, they can't be read. The ones on this device stay as they are."))
  }
  if (d.regrouped > 0) {
    lines.push({
      text: tn(
        d.regrouped,
        '{n} expense whose report can\'t be read will go into a new report called "Recovered expenses".',
        '{n} expenses whose report can\'t be read will go into a new report called "Recovered expenses".',
      ),
      tone: 'info',
    })
  }
  if (d.keptHere > 0) {
    lines.push({
      text: tn(
        d.keptHere,
        '{n} expense already on this device will stay as it is, because the file has lost its photo.',
        '{n} expenses already on this device will stay as they are, because the file has lost their photos.',
      ),
      tone: 'info',
    })
  }
  return lines
}

function unreadableRecords(plan: BackupPlan): string {
  const { unreadableReports: r, unreadableExpenses: e } = plan.damage!
  return inWords([
    ...(r > 0 ? [tn(r, '{n} report', '{n} reports')] : []),
    ...(e > 0 ? [tn(e, '{n} expense', '{n} expenses')] : []),
  ])
}

/** What a restore from a damaged file did not bring back, for the note left afterwards. */
export function notRecovered(plan: BackupPlan): string {
  const d = plan.damage!
  const { missingImages } = plan.counts
  const records = unreadableRecords(plan)
  const parts = [
    ...(d.cutOffIn === 'reports' || d.cutOffIn === 'expenses' ? [t('anything after the point where the file stops')] : []),
    ...(records ? [t('at least {records}', { records })] : []),
    ...(missingImages > 0 ? [tn(missingImages, '{n} receipt photo', '{n} receipt photos')] : []),
    ...(d.unownedImages > 0
      ? [tn(d.unownedImages, '{n} photo with no readable expense', '{n} photos with no readable expense')]
      : []),
    ...(d.profileLost ? [t('any profile it held')] : []),
  ]
  const lost = parts.length > 0 ? `${t('Not recovered: {list}.', { list: inWords(parts) })} ` : ''
  return `${lost}${t('Check the amounts against your receipts, and keep the file.')}`
}

interface Props {
  plan: BackupPlan
  onRestore: () => void
  onCancel: () => void
}

/**
 * The restore prompt. It used to be the browser's confirm box: a wall of plain
 * text with OK and Cancel, where the one line that mattered (records on this
 * device will be replaced) looked like the rest. Cancel comes first, so it is
 * where focus lands and what Enter does, as a restore can't be undone.
 */
export default function RestoreSheet({ plan, onRestore, onCancel }: Props) {
  const ref = useModal<HTMLDivElement>(true, onCancel)
  const titleId = useId()
  const { taken, holds, lines } = restoreSummary(plan)
  const replaces = plan.counts.overwrites > 0
  return (
    <div className="restore-backdrop" onClick={onCancel}>
      <div
        ref={ref}
        className="restore-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId}>{plan.damage ? t('Restore what can be read?') : t('Restore this backup?')}</h2>
        <p className="muted">{taken}</p>
        <p className="restore-holds">{holds}</p>
        <ul className="restore-lines">
          {lines.map((line) => (
            <li key={line.text} className={line.tone}>
              {line.tone === 'warn' && <Icon name="warning" size={16} />}
              <span>{line.text}</span>
            </li>
          ))}
        </ul>
        <div className="restore-actions">
          <button type="button" className="btn ghost" onClick={onCancel}>
            {t('Cancel')}
          </button>
          <button type="button" className={`btn primary${replaces ? ' danger-fill' : ''}`} onClick={onRestore}>
            {replaces ? t('Replace and restore') : t('Restore')}
          </button>
        </div>
      </div>
    </div>
  )
}
