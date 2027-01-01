import { useId, type ReactNode } from 'react'
import Icon from './icons'

/** Rows of a menu under one heading. */
export function DrawerGroup({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  return (
    <section className="drawer-group" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      {children}
    </section>
  )
}

interface Props {
  title: string
  /** What the setting is now, so most of the time the row needn't be opened. */
  value?: string
  /** The value is something the report is missing. */
  due?: boolean
  /** Open from the start. After that the row opens and closes by itself. */
  open?: boolean
  children: ReactNode
}

/**
 * One setting of a menu: a row that opens onto its fields. They stay on the
 * page while it is closed, because closing the menu checks what was typed.
 */
export default function DrawerSection({ title, value, due, open, children }: Props) {
  return (
    <details className="drawer-row" open={open}>
      <summary
        onClick={(e) => {
          // Fields save when they lose the focus, and not every browser takes
          // it from one that is folded away.
          const active = document.activeElement
          const row = e.currentTarget.parentElement
          if (active instanceof HTMLElement && active !== e.currentTarget && row?.contains(active)) active.blur()
        }}
      >
        <span className="drawer-row-text">
          <span className="drawer-row-title">{title}</span>{' '}
          {value && (
            <span className={`drawer-row-value${due ? ' due' : ''}`}>
              <bdi>{value}</bdi>
            </span>
          )}
        </span>
        <Icon name="chevron-down" size={18} />
      </summary>
      <div className="drawer-row-body">{children}</div>
    </details>
  )
}

/** Opens whatever row a field is folded into, and goes to the field. */
export function revealField(field: HTMLElement | null | undefined) {
  for (let row = field?.closest('details'); row; row = row.parentElement?.closest('details')) row.open = true
  field?.focus()
}
