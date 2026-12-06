import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BalanceRow, Button, ConfirmDialog, EmptyState, ExpenseRow, Tabs, Toast, Avatar } from '../components/UI.jsx'
import { formatRupiah } from '../lib/money.js'
import { computeBalances, simplifyDebts } from '../lib/settle.js'

export default function EventDetail({ events, persist, toast }) {
  const { id } = useParams(); const navigate = useNavigate(); const event = events.find(item => item.id === id)
  const [tab, setTab] = useState('expenses'); const [confirm, setConfirm] = useState(null); const [error, setError] = useState('')
  if (!event) return <NotFound />
  const total = event.expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const removeExpense = expense => setConfirm({ title:'Hapus pengeluaran?', description:`Pengeluaran “${expense.title}” akan dihapus.`, action:() => { persist(events.map(e => e.id === id ? {...e, expenses:e.expenses.filter(x => x.id !== expense.id)} : e)); setConfirm(null) } })
  const removeEvent = () => setConfirm({ title:'Hapus event?', description:`Event “${event.name}” dan semua datanya akan dihapus.`, action:() => { if (persist(events.filter(e => e.id !== id))) navigate('/'); setConfirm(null) } })
  const removeMember = member => {
    if (event.expenses.some(expense => expense.paidBy === member.id || expense.splitAmong.includes(member.id))) return setError(`${member.name} tidak dapat dihapus karena sudah terkait dengan pengeluaran.`)
    setConfirm({ title:'Hapus anggota?', description:`Hapus ${member.name} dari event?`, action:() => { persist(events.map(e => e.id === id ? {...e, members:e.members.filter(m => m.id !== member.id)} : e)); setConfirm(null) } })
  }
  const transfers = simplifyDebts(computeBalances(event))
  return <main className="content wide"><div className="row-between"><div><h1>{event.name}</h1><p className="subtitle">Total pengeluaran</p></div><Button type="button" tone="secondary" onClick={removeEvent}>Hapus event</Button></div><section className="card yellow"><div className="hint">Total</div><strong style={{font:'700 30px var(--font-display)'}}>{formatRupiah(total)}</strong></section><Tabs value={tab} onChange={setTab} />{tab === 'expenses' ? <div className="stack">{event.expenses.length ? event.expenses.map(expense => <ExpenseRow key={expense.id} expense={expense} payerName={event.members.find(m => m.id === expense.paidBy)?.name || 'Anggota'} onDelete={() => removeExpense(expense)} />) : <EmptyState title="Belum ada pengeluaran" copy="Tambahkan yang pertama agar saldo bisa dihitung." />}<div className="button-row"><Link className="button" to={`/event/${id}/tambah`}>＋ Tambah pengeluaran</Link><Link className="button yellow" to={`/event/${id}/hasil`}>Lihat hasil →</Link></div></div> : <div className="stack"><section className="card stack"><h2>Anggota ({event.members.length})</h2>{event.members.map(member => <div className="row-between" key={member.id}><span className="row-between"><Avatar name={member.name} />{member.name}</span><Button type="button" tone="secondary" onClick={() => removeMember(member)}>Hapus</Button></div>)}</section>{error && <p className="error" role="alert">{error}</p>}<p className="hint">Anggota yang sudah digunakan dalam pengeluaran tidak dapat dihapus.</p></div>}{confirm && <ConfirmDialog title={confirm.title} onCancel={() => setConfirm(null)} onConfirm={confirm.action}>{confirm.description}</ConfirmDialog>}{toast && <div className="error" role="alert">{toast}</div>}{event.expenses.length > 0 && transfers.length === 0 && <Toast>Semua sudah lunas</Toast>}</main>
}

function NotFound() { return <main className="content"><h1>Event tidak ditemukan</h1><section className="card yellow"><h2>Halaman ini belum ada</h2><p>Periksa tautan atau kembali ke beranda.</p><Link className="button" to="/">Kembali ke beranda</Link></section></main> }
