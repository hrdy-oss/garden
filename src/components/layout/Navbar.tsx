import { Leaf, Menu, Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../lib/nav'
import { cn } from '../../lib/utils'
import SearchOverlay from './SearchOverlay'

export function BrandLogo({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <Link
      to="/"
      aria-label="GreenSpace home"
      className={cn('group inline-flex shrink-0 items-center gap-2.5', className)}
    >
      <span
        className={cn(
          'grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:-rotate-6',
          tone === 'light' ? 'bg-sage text-deep' : 'bg-forest text-warm',
        )}
      >
        <Leaf aria-hidden size={16} strokeWidth={2.2} />
      </span>
      <span
        className={cn(
          'font-display text-[1.38rem] leading-none font-semibold tracking-[-0.035em]',
          tone === 'light' ? 'text-warm' : 'text-forest',
        )}
      >
        GreenSpace
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const searchButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div ref={headerRef} className="pointer-events-auto relative mx-auto max-w-[1240px]">
          <div
            className={cn(
              'flex h-14 items-center justify-between rounded-full border border-white/70 pr-1.5 pl-4 backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 sm:h-16 sm:pl-6 sm:pr-2',
              scrolled || open || searchOpen
                ? 'bg-white/95 shadow-[0_16px_42px_-20px_rgba(16,59,44,0.45)]'
                : 'bg-white/90 shadow-[0_12px_34px_-22px_rgba(16,59,44,0.38)]',
            )}
          >
            <BrandLogo />

            <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-3.5 py-2 text-[0.82rem] font-medium transition-colors duration-200 xl:px-4 xl:text-[0.85rem]',
                      isActive
                        ? 'bg-soft text-forest'
                        : 'text-charcoal/70 hover:bg-soft/70 hover:text-forest',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-0.5 sm:gap-1">
              <button
                type="button"
                ref={searchButtonRef}
                aria-label="Search GreenSpace"
                onClick={() => {
                  setOpen(false)
                  setSearchOpen(true)
                }}
                className="grid size-10 place-items-center rounded-full text-deep transition-colors duration-200 hover:bg-soft"
              >
                <Search aria-hidden size={18} strokeWidth={2} />
              </button>
              <button
                ref={menuButtonRef}
                type="button"
                className="grid size-10 place-items-center rounded-full text-deep transition-colors duration-200 hover:bg-soft lg:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.nav
                id="mobile-menu"
                aria-label="Mobile"
                initial={{ opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-[calc(100%+0.5rem)] origin-top overflow-hidden rounded-panel border border-line bg-warm p-3 shadow-float lg:hidden"
              >
                <div className="flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[1.35rem] leading-none font-medium tracking-[-0.02em] transition-colors',
                          isActive
                            ? 'bg-soft text-forest'
                            : 'text-charcoal hover:bg-soft/60 hover:text-forest',
                        )
                      }
                    >
                      {item.label}
                      <span aria-hidden className="text-xs text-muted">
                        ↗
                      </span>
                    </NavLink>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-line px-4 pt-3 pb-1 text-[0.68rem] tracking-[0.14em] text-muted uppercase">
                  <span>SMK Negeri 1 Adiwerna</span>
                  <span>Botanical encyclopedia</span>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} returnFocusRef={searchButtonRef} />
    </>
  )
}

