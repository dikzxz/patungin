import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { BalanceRow, Button, EmptyState, Toast, TransferRow } from '../components/UI.jsx'
import { formatRupiah } from '../lib/money.js'
import { buildSummaryText, computeBalances, simplifyDebts } from '../lib/settle.js'

export default function Results({ events }) {
  const { id } = useParams(); const event = events.find(item => item.id === id); const [toast,setToast] = useState('')
  if (!event) return <NotFound />
  const balances=computeBalances(event); const transfers=simplifyDebts(balances); const names=Object.fromEntries(event.members.map(m=>[m.id,m.name])); const total=event.expenses.reduce((sum,e)=>sum+e.amount,0)
  const copy=async()=>{const text=buildSummaryText(event,transfers);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(text);else throw new Error();setToast('✓ Ringkasan tersalin')}catch{try{const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();const success=document.execCommand('copy');area.remove();if(!success)throw new Error();setToast('✓ Ringkasan tersalin')}catch{setToast('Ringkasan gagal disalin. Periksa izin clipboard browser.')}}}
  return <main className="content"><h1>Hasil patungan</h1><p className="subtitle">{event.name} · {formatRupiah(total)}</p>{!event.expenses.length?<EmptyState title="Belum ada pengeluaran" copy="Tambahkan pengeluaran untuk melihat saldo."/>:<><section className="card stack"><strong>Saldo tiap orang</strong>{event.members.map(m=><BalanceRow key={m.id} name={m.name} amount={balances[m.id]||0}/>)}</section>{transfers.length?<section className="card yellow stack"><h2>Cara transfer paling singkat</h2>{transfers.map((t,i)=><TransferRow key={i} from={names[t.from]} to={names[t.to]} amount={t.amount}/>)}</section>:<EmptyState title="Semua sudah lunas!" copy="Tidak ada transfer yang perlu dilakukan."/>}</>}<Button type="button" onClick={copy}>Salin ringkasan</Button>{toast&&<Toast kind={toast.startsWith('✓')?'success':'error'}>{toast}</Toast>}<Link to={`/event/${id}`} className="button yellow">Kembali ke event</Link></main>
}

function NotFound() { return <main className="content"><h1>Event tidak ditemukan</h1><p>Periksa tautan atau kembali ke beranda.</p><Link className="button" to="/">Kembali ke beranda</Link></main> }
