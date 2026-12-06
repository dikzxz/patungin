import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Toast } from './components/UI.jsx'
import { readEvents, writeEvents } from './lib/storage.js'
import Home from './pages/Home.jsx'
import CreateEvent from './pages/CreateEvent.jsx'
import EventDetail from './pages/EventDetail.jsx'
import AddExpense from './pages/AddExpense.jsx'
import Results from './pages/Results.jsx'
import './styles/global.css'

function Frame({ children }) {
  return <div className="app-shell"><header className="topbar"><Link className="brand" to="/">patungin</Link><span className="tagline mobile-context">Biar adil, patungan!</span><span className="tagline desktop-context">RUANG PATUNGAN KELAS</span></header>{children}</div>
}

function NotFound() { return <main className="content"><h1>Halaman tidak ditemukan</h1><section className="card yellow"><p>Periksa tautan atau kembali ke beranda.</p><Link className="button" to="/">Kembali ke beranda</Link></section></main> }

export default function App() {
  const [state,setState] = useState(()=>readEvents()); const [toast,setToast] = useState('')
  const persist = next => { if(!state.ok)return false; const result=writeEvents(next); if(!result.ok){setToast(result.error);return false} setState({ok:true,events:next});setToast('');return true }
  return <BrowserRouter><Frame>{!state.ok?<main className="content"><h1>Data belum bisa digunakan</h1><div role="alert" aria-live="assertive" className="card"><h2>Data gagal dimuat</h2><p>{state.error}</p></div></main>:<Routes><Route path="/" element={<Home events={state.events}/>}/><Route path="/buat" element={<CreateEvent persist={persist} events={state.events}/>}/><Route path="/event/:id" element={<EventDetail events={state.events} persist={persist} toast={toast}/>}/><Route path="/event/:id/tambah" element={<AddExpense events={state.events} persist={persist} toast={toast}/>}/><Route path="/event/:id/hasil" element={<Results events={state.events}/>}/><Route path="*" element={<NotFound/>}/></Routes>}{toast&&<div className="content" style={{position:'fixed',bottom:20,left:0,right:0,zIndex:2}}><Toast kind="error">{toast}</Toast></div>}</Frame></BrowserRouter>
}
