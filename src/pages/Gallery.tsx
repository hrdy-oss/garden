import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Lightbox from '../components/gallery/Lightbox'
import { PageContainer } from '../components/layout/Containers'
import PageHeader from '../components/layout/PageHeader'
import PageTransition from '../components/layout/PageTransition'
import Badge from '../components/ui/Badge'
import { ArrowChip } from '../components/ui/Button'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import { GALLERY_FILTERS } from '../content/gallery'
import { cn } from '../lib/utils'
import type { GalleryCategory, GalleryImage } from '../types/content'
import { getPublicGallery } from '../services/gallery'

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
  const [gallery, setGallery] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    let active = true
    getPublicGallery()
      .then((items) => { if (active) setGallery(items) })
      .catch(() => { if (active) setLoadError('Galeri belum dapat dimuat.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const photoId = searchParams.get('photo')
  const activeIndex = photoId ? gallery.findIndex((image) => image.id === photoId) : -1
  const activeImage = activeIndex >= 0 ? gallery[activeIndex] : null

  const filtered = useMemo(
    () => (filter === 'all' ? gallery : gallery.filter((image) => image.category === filter)),
    [filter, gallery],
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
      if (!gallery.length) return
      const image = gallery[(nextIndex + gallery.length) % gallery.length]
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          next.set('photo', image.id)
          return next
        },
        { replace: true },
      )
    },
    [gallery, setSearchParams],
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
        eyebrow="Galeri"
        title={
          <>
            Taman dalam <em className="font-medium not-italic">foto.</em>
          </>
        }
        description="Kumpulan foto daun, bunga, pohon, dan detail taman. Klik foto untuk melihat lebih besar."
        aside={
          <div className="rounded-2xl border border-line bg-white px-4 py-3 text-xs leading-5 text-muted">
            <span className="font-semibold text-forest">Galeri admin.</span> Foto dan keterangannya
            dikelola melalui halaman admin.
          </div>
        }
      />

      <section aria-label="Foto galeri" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <div className="flex flex-col gap-4 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="group"
                aria-label="Saring foto"
                className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 lg:pb-0"
              >
                {GALLERY_FILTERS.map((item) => {
                  const active = filter === item.slug
                  const count =
                    item.slug === 'all'
                      ? gallery.length
                      : gallery.filter((image) => image.category === item.slug).length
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
                Menampilkan <span className="font-semibold text-forest">{filtered.length}</span> dari{' '}
                <span className="font-semibold text-forest">{gallery.length}</span> foto
              </p>
            </div>
          </Reveal>

          {loading && <p className="mt-6 text-sm text-muted" role="status">Memuat galeri...</p>}
          {loadError && <p className="mt-6 text-sm text-red-800" role="alert">{loadError}</p>}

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

          {!loading && !loadError && gallery.length === 0 && <p className="mt-5 rounded-2xl border border-line bg-white p-5 text-sm text-muted">Belum ada foto galeri. Admin dapat menambahkan foto melalui halaman admin.</p>}
        </PageContainer>
      </section>

      <Lightbox
        image={activeImage}
        index={activeIndex}
        total={gallery.length}
        onClose={closePhoto}
        onPrev={showPrevious}
        onNext={showNext}
        returnFocusRef={triggerRef}
      />
    </PageTransition>
  )
}
