import { Leaf, Menu, Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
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
  useBodyScrollLock(open)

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
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color] duration-300',
          scrolled || open || searchOpen ? 'border-line bg-warm/95' : 'border-transparent bg-warm/80',
        )}
      >
        <div ref={headerRef} className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-6">
            <BrandLogo />

            <nav aria-label="Main" className="hidden h-full items-center gap-7 lg:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative flex h-full items-center text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-forest after:transition-transform after:duration-200',
                      isActive
                        ? 'text-forest after:scale-x-100'
                        : 'text-charcoal/70 after:scale-x-0 hover:text-forest',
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
                className="grid size-10 place-items-center rounded-lg text-deep transition-colors duration-200 hover:bg-soft"
              >
                <Search aria-hidden size={18} strokeWidth={2} />
              </button>
              <button
                ref={menuButtonRef}
                type="button"
                className="grid size-10 place-items-center rounded-lg text-deep transition-colors duration-200 hover:bg-soft lg:hidden"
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
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-warm px-4 pt-2 pb-4 shadow-float sm:px-6 lg:hidden"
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
                          'flex items-center justify-between border-b border-line py-4 text-base font-medium transition-colors',
                          isActive ? 'text-forest' : 'text-charcoal hover:text-forest',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && <span aria-hidden className="size-1.5 rounded-full bg-forest" />}
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 text-[0.68rem] tracking-[0.14em] text-muted uppercase">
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

