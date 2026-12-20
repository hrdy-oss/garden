import { ArrowUpRight } from 'lucide-react'
import { useCallback, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Lightbox from '../components/gallery/Lightbox'
import { PageContainer } from '../components/layout/Containers'
import PageHeader from '../components/layout/PageHeader'
import PageTransition from '../components/layout/PageTransition'
import Badge from '../components/ui/Badge'
import { ArrowChip } from '../components/ui/Button'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import { GALLERY, GALLERY_FILTERS } from '../content/gallery'
import { cn } from '../lib/utils'
import type { GalleryCategory } from '../types/content'

const ratioClass: Record<'portrait' | 'landscape' | 'square', string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
}

const categoryLabel = (category: GalleryCategory) =>
  GALLERY_FILTERS.find((item) => item.slug === category)?.label ?? category

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filter, setFilter] = useState<GalleryCategory | 'all'>('all')
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const photoId = searchParams.get('photo')
  const activeIndex = photoId ? GALLERY.findIndex((image) => image.id === photoId) : -1
  const activeImage = activeIndex >= 0 ? GALLERY[activeIndex] : null

  const filtered = useMemo(
    () => (filter === 'all' ? GALLERY : GALLERY.filter((image) => image.category === filter)),
    [filter],
  )

  const openPhoto = (id: string, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    const next = new URLSearchParams(searchParams)
    next.set('photo', id)
    setSearchParams(next)
  }

  const closePhoto = useCallback(() => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        next.delete('photo')
        return next
      },
      { replace: true },
    )
  }, [setSearchParams])

  const showIndex = useCallback(
    (nextIndex: number) => {
      const image = GALLERY[(nextIndex + GALLERY.length) % GALLERY.length]
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          next.set('photo', image.id)
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const showPrevious = useCallback(() => {
    if (activeIndex < 0) return
    showIndex(activeIndex - 1)
  }, [activeIndex, showIndex])

  const showNext = useCallback(() => {
    if (activeIndex < 0) return
    showIndex(activeIndex + 1)
  }, [activeIndex, showIndex])

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Botanical gallery"
        title={
          <>
            A garden, <em className="font-medium not-italic">in frames.</em>
          </>
        }
        description="A visual field notebook of foliage, flowers, trees and quiet garden details. Pause on a frame that catches your eye, then step through the collection at your own pace."
        aside={
          <div className="rounded-2xl border border-line bg-white px-4 py-3 text-xs leading-5 text-muted">
            <span className="font-semibold text-forest">Preview collection.</span> All photographs
            are illustrative botanical stock, not official school documentation.
          </div>
        }
      />

      <section aria-label="Gallery images" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <div className="flex flex-col gap-4 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="group"
                aria-label="Filter gallery by subject"
                className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 lg:pb-0"
              >
                {GALLERY_FILTERS.map((item) => {
                  const active = filter === item.slug
                  const count =
                    item.slug === 'all'
                      ? GALLERY.length
                      : GALLERY.filter((image) => image.category === item.slug).length
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        triggerRef.current = null
                        setFilter(item.slug)
                      }}
                      className={cn(
                        'inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-medium whitespace-nowrap transition-colors duration-200',
                        active
                          ? 'bg-forest text-warm'
                          : 'border border-line bg-white text-charcoal/75 hover:border-forest/25 hover:bg-soft/60 hover:text-forest',
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={cn(
                          'text-[0.62rem] tabular-nums',
                          active ? 'text-warm/65' : 'text-muted/75',
                        )}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                    </button>
                  )
                })}
              </div>

              <p aria-live="polite" className="shrink-0 text-xs tracking-[0.04em] text-muted">
                Showing <span className="font-semibold text-forest">{filtered.length}</span> of{' '}
                <span className="font-semibold text-forest">{GALLERY.length}</span> illustrative
                frames
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:gap-5">
              {filtered.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={(event) => openPhoto(image.id, event.currentTarget)}
                  aria-haspopup="dialog"
                  className={cn(
                    'group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-card bg-deep text-left shadow-soft transition-shadow duration-500 hover:shadow-float xl:mb-5',
                    ratioClass[image.ratio],
                  )}
                >
                  <div className="absolute inset-0">
                    <ImageFrame
                      src={image.image.src}
                      alt={image.image.alt}
                      priority={index < 2}
                      wrapperClassName="absolute inset-0"
                      imgClassName="transition-transform duration-[1500ms] ease-out group-hover:scale-[1.055]"
                      style={{ objectPosition: image.image.focal ?? 'center' }}
                    />
                  </div>
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,22,0.04)_38%,rgba(7,31,22,0.84)_100%)]"
                  />

                  <Badge tone="dark" className="absolute top-4 left-4 z-10">
                    {categoryLabel(image.category)}
                  </Badge>

                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div className="min-w-0">
                      <h2 className="font-display text-[1.55rem] leading-[1.08] font-medium tracking-[-0.025em] text-white sm:text-[1.8rem]">
                        {image.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-5 text-soft/75">
                        {image.caption}
                      </p>
                    </div>
                    <ArrowChip className="mb-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-6 flex flex-col gap-2 text-[0.7rem] leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>Botanical reference photography · illustrative use only</p>
            <p className="inline-flex items-center gap-1.5">
              Official school garden photography coming soon
              <ArrowUpRight aria-hidden size={13} />
            </p>
          </div>
        </PageContainer>
      </section>

      <Lightbox
        image={activeImage}
        index={activeIndex}
        total={GALLERY.length}
        onClose={closePhoto}
        onPrev={showPrevious}
        onNext={showNext}
        returnFocusRef={triggerRef}
      />
    </PageTransition>
  )
}
