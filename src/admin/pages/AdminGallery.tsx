import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, ImagePlus, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { api } from '../../services/api'
import type { GalleryCategory } from '../../types/content'

type GalleryRecord = { id: number; title: string; caption: string; image_url: string; category: GalleryCategory; ratio: 'portrait' | 'landscape' | 'square'; illustrative: number | boolean }
const categories: Array<{ value: GalleryCategory; label: string }> = [
  { value: 'foliage', label: 'Daun' }, { value: 'flowers', label: 'Bunga' }, { value: 'trees', label: 'Pohon' }, { value: 'details', label: 'Detail taman' },
]
const ratios = [{ value: 'landscape', label: 'Landscape' }, { value: 'portrait', label: 'Portrait' }, { value: 'square', label: 'Kotak' }] as const
const emptyForm = { title: '', caption: '', image_url: '', category: 'details' as GalleryCategory, ratio: 'landscape' as GalleryRecord['ratio'], illustrative: false }

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryRecord[]>([])
  const [editing, setEditing] = useState<GalleryRecord | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try { const { data } = await api.get<{ data: GalleryRecord[] }>('/api/admin/gallery'); setItems(data.data); setError('') }
    catch (e) { setError((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Gagal memuat galeri.') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { void load() }, [load])

  const add = () => { setEditing(null); setForm(emptyForm); setFormOpen(true) }
  const edit = (item: GalleryRecord) => {
    setEditing(item)
    setForm({ title: item.title, caption: item.caption, image_url: item.image_url, category: item.category, ratio: item.ratio, illustrative: Boolean(item.illustrative) })
    setFormOpen(true)
  }
  const save = async (event: FormEvent) => {
    event.preventDefault(); setSaving(true); setError('')
    try {
      if (editing) await api.put(`/api/admin/gallery/${editing.id}`, form)
      else await api.post('/api/admin/gallery', form)
      setFormOpen(false); setEditing(null); await load()
    } catch (e) { setError((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Gagal menyimpan foto.') }
    finally { setSaving(false) }
  }
  const remove = async (item: GalleryRecord) => {
    if (!window.confirm(`Hapus foto "${item.title}" dari galeri?`)) return
    try { await api.delete(`/api/admin/gallery/${item.id}`); await load() }
    catch (e) { setError((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Gagal menghapus foto.') }
  }

  const inputClass = 'h-11 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none focus:border-forest'
  return <div className="grid gap-7">
    <header><Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-muted hover:text-forest"><ArrowLeft size={16} /> Dashboard</Link><div className="mt-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Management</p><h1 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-forest">Gallery</h1><p className="mt-2 text-sm leading-6 text-muted">Add, edit, and remove photos shown on the public gallery.</p></div><div className="flex gap-2"><button onClick={() => void load()} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm"><RefreshCw size={16} /> Refresh</button><button onClick={add} className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest px-4 text-sm text-white"><Plus size={16} /> Add photo</button></div></div></header>
    {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {formOpen && <form onSubmit={save} className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2">
      <label className="grid gap-1 text-sm">Title<input required maxLength={160} className={inputClass} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label>
      <label className="grid gap-1 text-sm">Image URL<input required type="url" className={inputClass} value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." /></label>
      <label className="grid gap-1 text-sm sm:col-span-2">Caption<textarea maxLength={1000} className="min-h-20 rounded-xl border border-line bg-white p-3 text-sm outline-none focus:border-forest" value={form.caption} onChange={e => setForm({ ...form, caption: e.target.value })} /></label>
      <label className="grid gap-1 text-sm">Category<select className={inputClass} value={form.category} onChange={e => setForm({ ...form, category: e.target.value as GalleryCategory })}>{categories.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
      <label className="grid gap-1 text-sm">Image ratio<select className={inputClass} value={form.ratio} onChange={e => setForm({ ...form, ratio: e.target.value as GalleryRecord['ratio'] })}>{ratios.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
      <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={form.illustrative} onChange={e => setForm({ ...form, illustrative: e.target.checked })} /> This is an illustrative photo</label>
      <div className="flex gap-2 sm:col-span-2"><button disabled={saving} className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest px-4 text-sm text-white disabled:opacity-50"><Save size={16} /> Save</button><button type="button" onClick={() => { setEditing(null); setFormOpen(false) }} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm"><X size={16} /> Cancel</button></div>
    </form>}
    <section className="overflow-hidden rounded-2xl border border-line bg-white"><div className="divide-y divide-line">{loading ? <p className="p-6 text-sm text-muted">Loading...</p> : items.length === 0 ? <div className="grid justify-items-center gap-2 p-8 text-center text-muted"><ImagePlus size={24} /><p>No gallery photos yet. Add a photo to publish it.</p></div> : items.map(item => <article key={item.id} className="flex flex-wrap items-center gap-4 p-4"><img src={item.image_url} alt="" className="size-20 rounded-xl object-cover" /><div className="min-w-0 flex-1"><h2 className="font-medium text-charcoal">{item.title}</h2><p className="mt-1 line-clamp-2 text-sm text-muted">{item.caption}</p><p className="mt-1 text-xs text-muted">{categories.find(category => category.value === item.category)?.label} · {item.ratio}</p></div><div className="flex gap-2"><button onClick={() => edit(item)} className="rounded-lg border border-line px-3 py-2 text-sm">Edit</button><button onClick={() => void remove(item)} aria-label={`Delete ${item.title}`} className="rounded-lg border border-line p-2 text-red-700"><Trash2 size={16} /></button></div></article>)}</div></section>
  </div>
}

