import type { CSSProperties } from 'react'
import { useWidth } from '../hooks/useWidth'

export interface BarRow {
  key: string
  name: string
  /** Over `name`, where the bars stand as columns. */
  weekday?: string
  /** What a screen reader says instead of `name`. */
  fullName?: string
  figure: string
  /** What a screen reader says instead of `figure`. */
  fullFigure?: string
  /** The length of the bar, from 0 to 1. */
  share: number
  color?: string
  /** Past the allowance. */
  over?: boolean
}

/** Whether these fit side by side: a week at most, with short figures, and not in large text. */
export function useColumns(rows: BarRow[]): boolean {
  const width = useWidth()
  const em = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  return rows.length > 1 && rows.length <= 7 && rows.every((r) => r.figure.length <= 8) && width / em > 19
}

/** A list of figures, each with a bar. `of` draws the bar as a share of something rather than against the others. */
export default function Bars({ rows, columns = false, of = false }: { rows: BarRow[]; columns?: boolean; of?: boolean }) {
  return (
    <ul
      className={`bars${columns ? ' columns' : ''}${rows.some((r) => r.color) ? '' : ' plain'}`}
      style={{ '--count': rows.length } as CSSProperties}
    >
      {rows.map((row) => (
        <li key={row.key}>
          <span className="bar-name" aria-hidden={row.fullName ? true : undefined}>
            {columns && row.weekday && <span className="bar-weekday">{row.weekday}</span>}
            <bdi>{row.name}</bdi>
          </span>
          {row.fullName && <span className="sr-only">{row.fullName}</span>}
          <span className={`bar${of ? ' of' : ''}${row.over ? ' over' : ''}`} aria-hidden="true" style={{ '--share': row.share, ...(row.color ? { '--day': row.color } : {}) } as CSSProperties}>
            <span />
          </span>
          <span className={`bar-figure${row.over ? ' over' : ''}`} aria-hidden={row.fullFigure ? true : undefined}>
            {row.figure}
          </span>
          {row.fullFigure && <span className="sr-only">{row.fullFigure}</span>}
        </li>
      ))}
    </ul>
  )
}
