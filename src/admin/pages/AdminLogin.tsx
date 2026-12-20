import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, Leaf, LoaderCircle, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../auth'

export default function AdminLogin() {
  const { configured, loading, admin, signIn } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const location = useLocation()
  const destination = (location.state as { from?: string } | null)?.from ?? '/admin/dashboard'

  if (loading) return <div className="admin-legacy grid min-h-screen place-items-center bg-warm"><LoaderCircle className="animate-spin text-forest" /></div>
  if (admin) return <Navigate to={destination} replace />

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    const message = await signIn(email.trim(), password)
    if (message) setError(message)
    setSubmitting(false)
  }

  return (
    <main className="admin-legacy grid min-h-screen bg-warm lg:grid-cols-[1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-deep p-12 text-warm lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 -bottom-36 size-[30rem] rounded-full border border-sage/15" /><div className="absolute -right-16 -bottom-20 size-[20rem] rounded-full border border-sage/15" />
        <Link to="/" className="relative inline-flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-sage text-deep"><Leaf size={21} /></span><span className="font-display text-2xl">GreenSpace</span></Link>
        <div className="relative max-w-xl"><p className="text-xs font-semibold tracking-[0.2em] text-sage uppercase">Administrator access</p><h1 className="mt-5 font-display text-6xl leading-[1.02] tracking-[-0.04em]">Welcome<br />Back.</h1><p className="mt-6 max-w-md text-base leading-7 text-sage">Sign in to manage your GreenSpace botanical platform.</p></div>
        <p className="relative text-xs text-sage/70">SMK Negeri 1 Adiwerna · Botanical Encyclopedia</p>
      </section>
      <section className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-12 inline-flex items-center gap-2 text-sm text-muted hover:text-forest lg:hidden"><Leaf size={17} /> GreenSpace</Link>
          <div className="mb-8"><span className="grid size-12 place-items-center rounded-2xl bg-soft text-forest"><ShieldCheck size={23} /></span><h2 className="mt-6 font-display text-4xl font-medium tracking-[-0.03em] text-forest">Welcome Back.</h2><p className="mt-2 text-sm leading-6 text-muted">Sign in to manage your GreenSpace botanical platform.</p></div>
          {!configured && <div role="status" className="mb-5 rounded-2xl border border-gold/50 bg-white p-4 text-sm leading-6 text-charcoal"><strong className="block text-forest">Cloudflare API URL is needed</strong>Set <code>VITE_API_BASE_URL</code> to your Cloudflare Worker URL in Vercel, then redeploy.</div>}
          <form onSubmit={submit} className="grid gap-5">
            <label className="grid gap-2 text-sm font-medium text-charcoal">Email address<input required type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} placeholder="admin@example.com" className="h-12 rounded-xl border border-line bg-white px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10" /></label>
            <label className="grid gap-2 text-sm font-medium text-charcoal">Password<span className="relative"><input required type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} className="h-12 w-full rounded-xl border border-line bg-white px-4 pr-12 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10" /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(value => !value)} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-2 text-muted hover:bg-soft"><>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</></button></span></label>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm leading-5 text-red-800">{error}</p>}
            <button type="submit" disabled={!configured || submitting} className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-medium text-white transition hover:bg-deep disabled:cursor-not-allowed disabled:opacity-50">{submitting && <LoaderCircle size={17} className="animate-spin" />}Sign in</button>
          </form>
          <p className="mt-7 text-center text-xs leading-5 text-muted">Administrator access only. Visitor accounts cannot enter the dashboard.</p>
        </div>
      </section>
    </main>
  )
}

