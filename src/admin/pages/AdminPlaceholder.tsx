import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { api } from '../../services/api'

type RecordItem = { id: number; name?: string; scientific_name?: string | null; image_url?: string | null; status?: string; description: string; recorded_at?: string; created_at: string }

export default function AdminPlaceholder({ title, description }: { title: string; description: string }) {
  const plants = title.toLowerCase().includes('plant')
  const endpoint = plants ? '/api/admin/plants' : '/api/admin/garden-conditions'
  const [records, setRecords] = useState<RecordItem[]>([])
  const [editing, setEditing] = useState<RecordItem | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState({ name: '', scientific_name: '', status: '', description: '', image_url: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try { const { data } = await api.get<{ data: RecordItem[] }>(endpoint); setRecords(data.data); setError('') }
    catch (e) { setError((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Gagal memuat data.') }
    finally { setLoading(false) }
  }, [endpoint])

  useEffect(() => { void load() }, [load])
  const beginCreate = () => { setEditing(null); setFormOpen(true); setForm({ name: '', scientific_name: '', status: '', description: '', image_url: '' }) }
  const beginEdit = (record: RecordItem) => {
    setEditing(record)
    setFormOpen(true)
    setForm({ name: record.name ?? '', scientific_name: record.scientific_name ?? '', status: record.status ?? '', description: record.description ?? '', image_url: record.image_url ?? '' })
  }
  const save = async (event: FormEvent) => {
    event.preventDefault(); setSaving(true); setError('')
    try {
      const body = plants
        ? { name: form.name, scientific_name: form.scientific_name, description: form.description, image_url: form.image_url }
        : { status: form.status, description: form.description }
      if (editing) await api.put(`${endpoint}/${editing.id}`, body)
      else await api.post(endpoint, body)
      setEditing(null); setFormOpen(false); await load()
    } catch (e) { setError((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Gagal menyimpan data.') }
    finally { setSaving(false) }
  }
  const remove = async (record: RecordItem) => {
    if (!window.confirm(`Hapus "${plants ? record.name : record.status}"?`)) return
    try { await api.delete(`${endpoint}/${record.id}`); await load() }
    catch (e) { setError((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Gagal menghapus data.') }
  }

  const inputClass = 'h-11 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none focus:border-forest'
  return <div className="grid gap-7">
    <header><Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-muted hover:text-forest"><ArrowLeft size={16} /> Dashboard</Link><div className="mt-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Management</p><h1 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-forest">{title}</h1><p className="mt-2 text-sm leading-6 text-muted">{description}</p></div><div className="flex gap-2"><button onClick={() => void load()} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm"><RefreshCw size={16} /> Refresh</button><button onClick={beginCreate} className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest px-4 text-sm text-white"><Plus size={16} /> Add record</button></div></div></header>
    {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {formOpen && <form onSubmit={save} className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2">
      {plants ? <><label className="grid gap-1 text-sm">Name<input required className={inputClass} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label><label className="grid gap-1 text-sm">Scientific name<input className={inputClass} value={form.scientific_name} onChange={e => setForm({ ...form, scientific_name: e.target.value })} /></label><label className="grid gap-1 text-sm sm:col-span-2">Image URL<input type="url" className={inputClass} value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} /></label></> : <label className="grid gap-1 text-sm">Status<input required className={inputClass} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} /></label>}
      <label className="grid gap-1 text-sm sm:col-span-2">Description<textarea className="min-h-24 rounded-xl border border-line bg-white p-3 text-sm outline-none focus:border-forest" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label><div className="flex gap-2 sm:col-span-2"><button disabled={saving} className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest px-4 text-sm text-white disabled:opacity-50"><Save size={16} /> Save</button><button type="button" onClick={() => { setEditing(null); setFormOpen(false) }} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm"><X size={16} /> Cancel</button></div>
    </form>}
    <section className="overflow-hidden rounded-2xl border border-line bg-white"><div className="divide-y divide-line">{loading ? <p className="p-6 text-sm text-muted">Loading...</p> : records.length === 0 ? <p className="p-6 text-sm text-muted">No records yet.</p> : records.map(record => <article key={record.id} className="flex flex-wrap items-center justify-between gap-3 p-5"><div><h2 className="font-medium text-charcoal">{plants ? record.name : record.status}</h2>{plants && record.scientific_name && <p className="text-sm italic text-muted">{record.scientific_name}</p>}<p className="mt-1 max-w-2xl text-sm text-muted">{record.description}</p></div><div className="flex gap-2"><button onClick={() => beginEdit(record)} className="rounded-lg border border-line px-3 py-2 text-sm">Edit</button><button onClick={() => void remove(record)} aria-label="Delete record" className="rounded-lg border border-line p-2 text-red-700"><Trash2 size={16} /></button></div></article>)}</div></section>
  </div>
}
