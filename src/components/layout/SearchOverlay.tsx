import { ArrowRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { COLLECTIONS } from '../../content/collections'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import { SearchInput } from '../ui'

type SearchOverlayProps = {
  open: boolean
  onClose: () => void
  returnFocusRef?: RefObject<HTMLElement | null>
}

export default function SearchOverlay({
  open,
  onClose,
  returnFocusRef,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    previousFocus.current =
      returnFocusRef?.current ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setQuery('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 70)
    return () => {
      window.clearTimeout(timer)
      previousFocus.current?.focus?.()
    }
  }, [open, returnFocusRef])

  useEffect(() => {
    if (!open) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      )
      if (!nodes || nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/plants?q=${encodeURIComponent(trimmed)}` : '/plants')
    onClose()
  }

  const stopTab = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search GreenSpace"
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-24 sm:px-6 sm:pt-32"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close search"
            className="absolute inset-0 cursor-default bg-deep/75 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            onKeyDown={stopTab}
            className="relative z-10 w-full max-w-2xl rounded-panel border border-white/10 bg-warm p-5 shadow-float sm:p-8"
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.66rem] font-medium tracking-[0.2em] text-forest/75 uppercase">
                  Search GreenSpace
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.025em] text-forest sm:text-3xl">
                  What would you like to <em className="font-medium not-italic">find?</em>
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close search"
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-deep transition-colors hover:bg-soft"
              >
                <X aria-hidden size={18} />
              </button>
            </div>

            <form onSubmit={submit} className="mt-6 flex flex-col gap-2.5 sm:flex-row" role="search">
              <label htmlFor="site-search" className="sr-only">
                Search plants, collections or care topics
              </label>
              <div className="flex-1">
                <SearchInput
                  id="site-search"
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try “hibiscus”, “shade trees” or “watering”"
                  autoComplete="off"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-medium text-warm transition-colors hover:bg-deep"
              >
                Search
                <ArrowRight aria-hidden size={16} />
              </button>
            </form>

            <div className="mt-7 border-t border-line pt-5">
              <p className="text-[0.66rem] font-medium tracking-[0.18em] text-muted uppercase">
                Browse a collection
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {COLLECTIONS.map((collection) => (
                  <button
                    key={collection.slug}
                    type="button"
                    onClick={() => {
                      navigate(`/plants?category=${collection.slug}`)
                      onClose()
                    }}
                    className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-medium text-charcoal transition-colors hover:border-forest/30 hover:bg-soft hover:text-forest"
                  >
                    {collection.shortName}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
