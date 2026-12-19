import { ArrowUpRight, Flower2, Leaf, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAdminAuth } from '../auth'

export default function AdminDashboard() {
  const { admin } = useAdminAuth()
  return (
    <div className="grid gap-8">
      <header><p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Overview</p><h1 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-forest">Good to see you.</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Signed in as {admin?.email}. Manage the plants and garden condition records connected to your school website.</p></header>
      <section aria-label="Management areas" className="grid gap-4 md:grid-cols-2">
        <Link to="/admin/plants" className="group rounded-2xl border border-line bg-white p-6 transition hover:border-sage hover:shadow-soft"><span className="grid size-11 place-items-center rounded-xl bg-soft text-forest"><Leaf size={21} /></span><h2 className="mt-5 font-display text-2xl font-medium text-forest">Plant records</h2><p className="mt-2 text-sm leading-6 text-muted">Create, update, and maintain botanical information.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">Open plant management <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span></Link>
        <Link to="/admin/garden-condition" className="group rounded-2xl border border-line bg-white p-6 transition hover:border-sage hover:shadow-soft"><span className="grid size-11 place-items-center rounded-xl bg-soft text-forest"><Flower2 size={21} /></span><h2 className="mt-5 font-display text-2xl font-medium text-forest">Garden condition</h2><p className="mt-2 text-sm leading-6 text-muted">Maintain current condition updates for the school garden.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">Open garden management <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span></Link>
      </section>
      <section className="rounded-2xl border border-line bg-white p-6 sm:p-7"><div className="flex items-start gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-forest"><ShieldCheck size={19} /></span><div><h2 className="font-medium text-charcoal">Protected admin access</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-muted">Admin requests are checked by the Cloudflare Worker. Only the two accounts configured in the Worker secret can sign in.</p></div></div></section>
    </div>
  )
}
