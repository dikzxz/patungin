import { Link } from 'react-router-dom'
import { EmptyState } from '../components/UI.jsx'

export default function Home({ events }) {
  return <main className="content wide"><h1>Patungan tanpa ribet.</h1><p className="subtitle">Trip, makan, acara—catat bareng, hitung otomatis.</p>{events.length ? <div className="stack">{events.map(event => <Link className="card yellow row-between" key={event.id} to={`/event/${event.id}`}><strong>{event.name}</strong><span>{event.members.length} anggota · {event.expenses.length} pengeluaran →</span></Link>)}</div> : <EmptyState title="Belum ada event nih!" copy="Bikin event pertama, lalu ajak teman patungan."><div className="button-row" style={{justifyContent:'center'}}><Link className="button" to="/buat">Buat event pertama</Link></div></EmptyState>}<Link className="button" to="/buat">＋ Buat event</Link></main>
}
