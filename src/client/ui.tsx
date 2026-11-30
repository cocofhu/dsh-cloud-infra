/** The plugin's own UI primitives; styled by `ci-` classes in styles.ts. */
import * as React from 'react'
import type { Tone } from '../view/spec.js'
import { useT } from './i18n.js'

const { useId, useState } = React

const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ')

export function Card({ title, subtitle, className, children }: { title?: React.ReactNode; subtitle?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={cx('ci-card', className)}>
      {title ? (
        <div className="ci-card-head">
          <div className="ci-card-title">{title}</div>
          {subtitle ? <div className="ci-card-sub">{subtitle}</div> : null}
        </div>
      ) : null}
      {children}
    </div>
  )
}

export type TextTheme = 'strong' | 'label' | 'weak' | 'primary' | 'success' | 'warning' | 'danger'

export function Text({ theme, children }: { theme?: TextTheme; children: React.ReactNode }) {
  return <span className={theme ? `ci-t-${theme}` : undefined}>{children}</span>
}

export function Tag({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`ci-tag ci-tag-${tone}`}>{children}</span>
}

export function Dot({ tone }: { tone: Tone }) {
  return <span className={`ci-dot ci-dot-${tone}`} />
}

export function Spinner() {
  return <span className="ci-spin" aria-hidden="true" />
}

export function Button({ kind = 'weak', loading, disabled, className, onClick, children }: {
  kind?: 'primary' | 'weak' | 'link' | 'danger'; loading?: boolean; disabled?: boolean; className?: string; onClick?: () => void; children: React.ReactNode
}) {
  return (
    <button type="button" className={cx('ci-btn', `ci-btn-${kind}`, className)} disabled={disabled || loading} onClick={onClick}>
      {loading ? <Spinner /> : null}
      {children}
    </button>
  )
}

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> & { value?: string; onChange?: (value: string) => void }

export function Input({ value, onChange, className, ...rest }: InputProps) {
  return <input {...rest} className={cx('ci-input', className)} value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
}

export function SearchBox({ value, placeholder, label, onChange }: { value: string; placeholder?: string; label?: string; onChange: (value: string) => void }) {
  const t = useT()
  return (
    <span className="ci-search">
      <Input value={value} placeholder={placeholder} aria-label={label} onChange={onChange} />
      {value ? <button type="button" className="ci-search-clear" aria-label={t('table.clear')} onClick={() => onChange('')}>×</button> : null}
    </span>
  )
}

export function RadioGroup<T extends string>({ value, options, onChange }: { value: T; options: { value: T; label: React.ReactNode }[]; onChange: (value: T) => void }) {
  const name = useId()
  return (
    <div className="ci-radios" role="radiogroup">
      {options.map((o) => (
        <label key={o.value} className="ci-check">
          <input type="radio" name={name} checked={value === o.value} onChange={() => onChange(o.value)} />
          {o.label}
        </label>
      ))}
    </div>
  )
}

export function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (checked: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="ci-check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  )
}

export function Field({ label, required, children }: { label: React.ReactNode; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="ci-field">
      <div className="ci-field-label">{label}{required ? <span className="ci-req">*</span> : null}</div>
      <div className="ci-field-ctl">{children}</div>
    </div>
  )
}

export interface Column<T> {
  key: string
  header: React.ReactNode
  width?: number
  render: (record: T) => React.ReactNode
}

export type Sort = { key: string; order: 'asc' | 'desc' } | null

/** Clicking a header cycles ascending, descending, unsorted. With a width on every column the layout is fixed and cells ellipsize. */
export function Table<T>({ columns, records, recordKey, empty, sort, onSort }: {
  columns: Column<T>[]; records: T[]; recordKey: (record: T, index: number) => string; empty?: React.ReactNode; sort?: Sort; onSort?: (sort: Sort) => void
}) {
  const fixed = columns.every((c) => c.width)
  const next = (key: string): Sort => (sort?.key !== key ? { key, order: 'asc' } : sort.order === 'asc' ? { key, order: 'desc' } : null)
  return (
    <>
      <table className={cx('ci-table', fixed && 'ci-table-fixed')} style={fixed ? { minWidth: columns.reduce((a, c) => a + c.width!, 0) } : undefined}>
        {fixed ? <colgroup>{columns.map((c) => <col key={c.key} style={{ width: c.width }} />)}</colgroup> : null}
        <thead>
          <tr>
            {columns.map((c) => {
              const order = sort?.key === c.key ? sort.order : undefined
              return (
                <th key={c.key} style={!fixed && c.width ? { width: c.width } : undefined} aria-sort={order === 'asc' ? 'ascending' : order === 'desc' ? 'descending' : undefined}>
                  {onSort ? (
                    <button type="button" className={cx('ci-sort', order && `is-${order}`)} onClick={() => onSort(next(c.key))}>
                      {c.header}<span className="ci-sort-icon" aria-hidden="true" />
                    </button>
                  ) : c.header}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => <tr key={recordKey(r, i)}>{columns.map((c) => <td key={c.key}>{c.render(r)}</td>)}</tr>)}
        </tbody>
      </table>
      {!records.length && empty ? <div className="ci-empty">{empty}</div> : null}
    </>
  )
}

export function Pagination({ total, page, pageSize, onChange }: { total: number; page: number; pageSize: number; onChange: (page: number) => void }) {
  const t = useT()
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const go = (label: string, text: string, target: number) => (
    <button type="button" className="ci-pager-btn" aria-label={label} disabled={target < 1 || target > pages || target === page} onClick={() => onChange(target)}>{text}</button>
  )
  return (
    <div className="ci-pager">
      <span>{t('page.total', { total })}</span>
      <span className="ci-grow" />
      {go(t('page.first'), '«', 1)}
      {go(t('page.prev'), '‹', page - 1)}
      <span className="ci-pager-num">{`${page} / ${pages}`}</span>
      {go(t('page.next'), '›', page + 1)}
      {go(t('page.last'), '»', pages)}
    </div>
  )
}

/** Only the active panel is mounted, so a hidden chart never measures a zero size. */
export function Tabs({ tabs }: { tabs: { label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0)
  const current = Math.min(active, tabs.length - 1)
  return (
    <div className="ci-tabs">
      <div className="ci-tabs-bar" role="tablist">
        {tabs.map((tab, i) => (
          <button key={i} type="button" role="tab" aria-selected={i === current} className={cx('ci-tab', i === current && 'is-active')} onClick={() => setActive(i)}>{tab.label}</button>
        ))}
      </div>
      <div key={current} role="tabpanel">{tabs[current]?.content}</div>
    </div>
  )
}

export function Metric({ label, value, unit }: { label: React.ReactNode; value: React.ReactNode; unit?: string }) {
  return (
    <div className="ci-metric">
      <div className="ci-metric-label">{label}</div>
      <div className="ci-metric-value">{value}{unit ? <span className="ci-metric-unit">{unit}</span> : null}</div>
    </div>
  )
}

export function KvList({ items }: { items: { label: React.ReactNode; value: React.ReactNode }[] }) {
  return (
    <dl className="ci-kv">
      {items.map((it, i) => (
        <div key={i} className="ci-kv-item">
          <dt>{it.label}</dt>
          <dd>{it.value}</dd>
        </div>
      ))}
    </dl>
  )
}
