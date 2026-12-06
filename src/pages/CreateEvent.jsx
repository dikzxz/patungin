import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input, MemberChip } from '../components/UI.jsx'

export default function CreateEvent({ persist, events }) {
  const [name, setName] = useState(''); const [draft, setDraft] = useState(''); const [members, setMembers] = useState([]); const [error, setError] = useState(''); const navigate = useNavigate()
  const addMember = () => {
    const clean = draft.trim()
    if (!clean) return setError('Nama anggota wajib diisi.')
    if (members.length >= 20) return setError('Maksimal 20 anggota.')
    if (members.some(m => m.name.toLocaleLowerCase('id') === clean.toLocaleLowerCase('id'))) return setError('Nama anggota tidak boleh duplikat.')
    setMembers([...members, { id: crypto.randomUUID(), name: clean }]); setDraft(''); setError('')
  }
  const save = (event) => {
    event.preventDefault()
    if (!name.trim()) return setError('Nama event wajib diisi.')
    if (name.trim().length > 40) return setError('Nama event maksimal 40 karakter.')
    if (members.length < 2) return setError('Minimal 2 anggota.')
    const record = { id: crypto.randomUUID(), name: name.trim(), createdAt: new Date().toISOString(), members, expenses: [] }
    if (persist([...events, record])) navigate(`/event/${record.id}`)
  }
  return <main className="content"><h1>Buat event</h1><p className="subtitle">Mulai patungan bareng teman.</p><form className="stack" onSubmit={save}><section className="card stack"><Input id="event-name" label="Nama event" placeholder="Contoh: Trip ke Bandung" value={name} maxLength={40} onChange={e => setName(e.target.value)} error={error.includes('event') ? error : ''} /><span className="hint">Maksimal 40 karakter</span></section><section className="card stack"><label htmlFor="member-name"><strong>Nama anggota</strong></label><div className="row-between"><input className="input" id="member-name" placeholder="Nama teman" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addMember())} /><Button type="button" onClick={addMember}>＋ Tambah</Button></div><div className="member-chips">{members.map(member => <MemberChip key={member.id} name={member.name} onRemove={() => setMembers(members.filter(m => m.id !== member.id))} />)}</div><span className="hint">Minimal 2 anggota · Maksimal 20</span></section>{error && <div className="error" role="alert" aria-live="assertive">{error}</div>}<Button type="submit">Simpan event</Button></form></main>
}
