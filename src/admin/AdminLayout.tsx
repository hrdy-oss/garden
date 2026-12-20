import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ArrowLeftFromLine, ArrowRightFromLine, ChevronDown, ExternalLink, Flower2, Images, LayoutDashboard, Leaf, LogOut, Menu, Sprout, UserRound, X } from 'lucide-react'
import { useAdminAuth } from './auth'
import { cn } from '../lib/utils'

const items = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/plants', label: 'Plants', icon: Leaf },
  { to: '/admin/garden-condition', label: 'Garden condition', icon: Flower2 },
  { to: '/admin/gallery', label: 'Gallery', icon: Images },
]

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('greenspace-admin-sidebar') === 'collapsed')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const drawerCloseRef = useRef<HTMLButtonElement>(null)
  const { admin, signOut } = useAdminAuth()
  const navigate = useNavigate()

  const logout = async () => {
    await signOut()
    navigate('/admin/login', { replace: true })
  }

  useEffect(() => {
    if (!drawerOpen) return
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    drawerCloseRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [drawerOpen])

  const sidebar = (mobile = false) => (
    <aside className={cn('flex h-full flex-col bg-deep text-warm', mobile ? 'relative z-10 w-[17rem]' : collapsed ? 'w-[5.25rem]' : 'w-[17rem]')}>
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage text-deep"><Sprout size={20} /></span>
        {(!collapsed || mobile) && <div><p className="font-display text-lg leading-none">GreenSpace</p><p className="mt-1 text-[0.62rem] tracking-[0.18em] text-sage uppercase">Admin workspace</p></div>}
        {mobile && <button ref={drawerCloseRef} type="button" aria-label="Tutup menu" onClick={() => setDrawerOpen(false)} className="ml-auto rounded-full p-2 hover:bg-white/10"><X size={20} /></button>}
      </div>
      <p className={cn('px-5 pt-7 pb-3 text-[0.62rem] font-semibold tracking-[0.18em] text-sage/70 uppercase', collapsed && !mobile && 'sr-only')}>Management</p>
      <nav aria-label="Admin" className="grid gap-1 px-3">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} title={collapsed && !mobile ? label : undefined} onClick={() => setDrawerOpen(false)} className={({ isActive }) => cn('flex h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors', isActive ? 'bg-sage/15 text-white' : 'text-sage/80 hover:bg-white/8 hover:text-white', collapsed && !mobile && 'justify-center px-0')}>
            <Icon size={18} className="shrink-0" /><span className={cn(collapsed && !mobile && 'sr-only')}>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto grid gap-1 border-t border-white/10 p-3">
        <a href="/" className={cn('flex h-11 items-center gap-3 rounded-xl px-3 text-sm text-sage/80 hover:bg-white/8 hover:text-white', collapsed && !mobile && 'justify-center px-0')}><ExternalLink size={18} /><span className={cn(collapsed && !mobile && 'sr-only')}>View website</span></a>
        <button type="button" onClick={logout} className={cn('flex h-11 items-center gap-3 rounded-xl px-3 text-sm text-sage/80 hover:bg-white/8 hover:text-white', collapsed && !mobile && 'justify-center px-0')}><LogOut size={18} /><span className={cn(collapsed && !mobile && 'sr-only')}>Log out</span></button>
      </div>
    </aside>
  )

  return (
    <div className="admin-legacy min-h-screen bg-warm lg:flex">
      <div className={cn('hidden shrink-0 transition-[width] duration-200 lg:block', collapsed ? 'w-[5.25rem]' : 'w-[17rem]')}>{sidebar()}</div>
      {drawerOpen && <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation"><button type="button" aria-label="Close navigation" className="absolute inset-0 z-0 bg-deep/50" onClick={() => setDrawerOpen(false)} />{sidebar(true)}</div>}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-warm/95 px-4 backdrop-blur sm:px-7">
          <div className="flex items-center gap-3"><button type="button" aria-label="Open navigation" className="rounded-full p-2 text-deep hover:bg-soft lg:hidden" onClick={() => setDrawerOpen(true)}><Menu size={21} /></button><button type="button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="hidden rounded-full p-2 text-deep hover:bg-soft lg:grid" onClick={() => setCollapsed(value => { localStorage.setItem('greenspace-admin-sidebar', value ? 'expanded' : 'collapsed'); return !value })}>{collapsed ? <ArrowRightFromLine size={19} /> : <ArrowLeftFromLine size={19} />}</button><span className="text-xs text-muted sm:text-sm">GreenSpace <span className="mx-1 text-line">/</span> Administrator</span></div>
          <div className="relative">
            <button type="button" aria-expanded={profileOpen} aria-haspopup="menu" onClick={() => setProfileOpen(value => !value)} className="flex items-center gap-2 rounded-full p-1.5 pr-2 transition hover:bg-soft">
              <span className="grid size-9 place-items-center rounded-full bg-soft text-forest"><UserRound size={17} /></span><span className="hidden max-w-40 truncate text-sm text-charcoal sm:block">{admin?.email}</span><ChevronDown size={15} className="text-muted" />
            </button>
            {profileOpen && <div role="menu" className="absolute top-[calc(100%+0.5rem)] right-0 z-30 w-64 rounded-2xl border border-line bg-white p-2 shadow-soft"><p className="truncate px-3 py-2 text-xs text-muted">Signed in as<br /><span className="font-medium text-charcoal">{admin?.email}</span></p><button type="button" role="menuitem" onClick={logout} className="flex h-10 w-full items-center gap-2 rounded-xl px-3 text-sm text-charcoal hover:bg-soft"><LogOut size={16} />Log out</button></div>}
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] p-4 sm:p-7 lg:p-10"><Outlet /></main>
      </div>
    </div>
  )
}
