import { useState } from 'react'

export function Button({ children, tone = '', className = '', ...props }) {
  return <button className={`button ${tone} ${className}`} {...props}>{children}</button>
}

export function Input({ label, error, ...props }) {
  const id = props.id || props.name
  return <div className="field"><label htmlFor={id}>{label}</label><input className="input" id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />{error && <span className="error" id={`${id}-error`}>{error}</span>}</div>
}

export function MemberChip({ name, onRemove }) {
  return <span className="chip"><Avatar name={name} />{name}{onRemove && <button type="button" aria-label={`Hapus ${name}`} onClick={onRemove}>×</button>}</span>
}

export function Avatar({ name }) { return <span className="avatar" aria-hidden="true">{name?.trim()?.[0]?.toUpperCase() || '?'}</span> }

export function ExpenseRow({ expense, payerName, onDelete }) {
  return <article className="expense-row row-between"><div><div className="expense-title">{expense.title}</div><div className="muted">Dibayar {payerName} · Rp {expense.amount.toLocaleString('id-ID')}</div></div><Button type="button" tone="secondary" aria-label={`Hapus ${expense.title}`} onClick={onDelete}>Hapus</Button></article>
}

export function BalanceRow({ name, amount }) {
  const positive = amount > 0
  return <div className={`balance-row ${positive ? 'positive' : amount < 0 ? 'negative' : ''}`}><span>{name}</span><span>{positive ? '+' : amount < 0 ? '−' : ''} Rp {Math.abs(amount).toLocaleString('id-ID')}</span></div>
}

export function TransferRow({ from, to, amount }) { return <div className="transfer-row">🙂 {from}　➜　Rp {amount.toLocaleString('id-ID')}　➜　{to}</div> }

export function Toast({ children, kind = 'success' }) { return <div className={`toast ${kind}`} role="status" aria-live="polite">{children}</div> }

export function EmptyState({ title, copy, children }) { return <section className="card yellow empty"><div className="mascot" aria-hidden="true">◉‿◉</div><h2>{title}</h2>{copy && <p>{copy}</p>}{children}</section> }

export function Tabs({ value, onChange }) { return <div className="tabs" role="tablist" aria-label="Bagian event">{[['expenses', 'Pengeluaran'], ['members', 'Anggota']].map(([key, label]) => <button key={key} type="button" role="tab" aria-selected={value === key} className="tab" onClick={() => onChange(key)}>{label}</button>)}</div> }

export function ConfirmDialog({ title, children, onConfirm, onCancel }) {
  const [busy, setBusy] = useState(false)
  return <div className="dialog" role="alertdialog" aria-modal="true" aria-label={title}><h2>{title}</h2><p>{children}</p><div className="button-row"><Button type="button" tone="secondary" onClick={onCancel}>Batal</Button><Button type="button" onClick={async () => { setBusy(true); await onConfirm(); setBusy(false) }} disabled={busy}>Ya, hapus</Button></div></div>
}
