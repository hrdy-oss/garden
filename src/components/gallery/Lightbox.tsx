import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import type { GalleryImage } from '../../types/content'
import { GALLERY_FILTERS } from '../../content/gallery'

type LightboxProps = {
  image: GalleryImage | null
  index: number
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  returnFocusRef?: RefObject<HTMLElement | null>
}

const controlClass =
  'grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-warm transition-colors duration-200 hover:bg-warm hover:text-deep'

export default function Lightbox({
  image,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  returnFocusRef,
}: LightboxProps) {
  const open = Boolean(image)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const actions = useRef({ onClose, onPrev, onNext })
  actions.current = { onClose, onPrev, onNext }

  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    previousFocus.current =
      returnFocusRef?.current ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80)
    return () => {
      window.clearTimeout(timer)
      previousFocus.current?.focus?.()
    }
  }, [open, returnFocusRef])

  useEffect(() => {
    if (!open) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        actions.current.onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        actions.current.onPrev()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        actions.current.onNext()
        return
      }
      if (event.key !== 'Tab') return

      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]',
      )
      if (!nodes || nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || !panelRef.current?.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (typeof document === 'undefined') return null

  const categoryLabel = image
    ? (GALLERY_FILTERS.find((filter) => filter.slug === image.category)?.label ?? image.category)
    : ''
  const counter = String(Math.max(index + 1, 1)).padStart(2, '0')
  const totalLabel = String(total).padStart(2, '0')

  return createPortal(
    <AnimatePresence>
      {open && image && (
        <motion.div
          key="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${image.title} — penampil foto`}
          className="fixed inset-0 z-[100] bg-deep/97 text-warm backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <div ref={panelRef} className="flex h-full w-full flex-col">
            <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden
                  className="size-1.5 shrink-0 rounded-full bg-sage"
                />
                <p className="truncate text-[0.64rem] font-medium tracking-[0.2em] text-sage uppercase">
                  Galeri
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  aria-live="polite"
                  className="mr-1 hidden font-display text-sm text-soft/70 tabular-nums sm:inline"
                >
                  {counter} / {totalLabel}
                </span>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Foto sebelumnya"
                  className={controlClass}
                >
                  <ChevronLeft aria-hidden size={19} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Foto berikutnya"
                  className={controlClass}
                >
                  <ChevronRight aria-hidden size={19} />
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup penampil foto"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-warm text-deep transition-colors duration-200 hover:bg-white"
                >
                  <X aria-hidden size={19} />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col px-4 pb-5 sm:px-6 sm:pb-7 lg:px-10">
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-card bg-black/25">
                <motion.img
                  key={image.id}
                  src={image.image.src}
                  alt={image.image.alt}
                  draggable={false}
                  className="absolute inset-0 size-full object-contain p-1 sm:p-2"
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <figure className="mx-auto mt-4 flex w-full max-w-5xl flex-col gap-3 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                <figcaption aria-live="polite" className="min-w-0">
                  <p className="text-[0.6rem] font-medium tracking-[0.18em] text-sage/80 uppercase">
                    {categoryLabel} · {counter} / {totalLabel}
                  </p>
                  <h2 className="mt-1.5 font-display text-[1.55rem] leading-tight font-medium tracking-[-0.025em] text-white sm:text-[1.9rem]">
                    {image.title}
                  </h2>
                  <p className="mt-1.5 max-w-xl text-sm leading-6 text-soft/75">
                    {image.caption}
                  </p>
                </figcaption>

                <p className="shrink-0 text-[0.65rem] leading-5 tracking-[0.04em] text-sage/65 sm:max-w-[14rem] sm:text-right">
                  {image.image.illustrative ? 'Foto ilustrasi, bukan foto asli taman kelas.' : 'Foto galeri taman kelas.'}
                  <span className="mt-1 hidden text-sage/45 sm:block">
                    Tekan ← → untuk geser · Esc untuk tutup
                  </span>
                </p>
              </figure>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
