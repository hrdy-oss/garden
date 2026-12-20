import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import { Link } from 'react-router-dom'
import { COLLECTIONS } from '../../content/collections'
import { cn } from '../../lib/utils'
import { ArrowChip } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { PageContainer } from '../layout/Containers'

export default function CollectionsShowcase() {
  const trackRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  })

  const updateControls = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateControls()
    el.addEventListener('scroll', updateControls, { passive: true })
    const observer = new ResizeObserver(updateControls)
    observer.observe(el)
    window.addEventListener('resize', updateControls)
    return () => {
      el.removeEventListener('scroll', updateControls)
      observer.disconnect()
      window.removeEventListener('resize', updateControls)
    }
  }, [updateControls])

  const scrollByCards = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({
      left: direction * Math.max(290, el.clientWidth * 0.72),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const el = trackRef.current
    if (!el) return
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    }
    setDragging(true)
    el.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return
    const el = trackRef.current
    if (!el) return
    const distance = event.clientX - drag.current.startX
    if (Math.abs(distance) > 5) drag.current.moved = true
    el.scrollLeft = drag.current.startScroll - distance
  }

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return
    const el = trackRef.current
    if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId)
    drag.current.active = false
    setDragging(false)
    window.setTimeout(() => {
      drag.current.moved = false
    }, 0)
  }

  const suppressClickAfterDrag = (event: MouseEvent<HTMLDivElement>) => {
    if (!drag.current.moved) return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <section aria-labelledby="collections-heading" className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <PageContainer>
        <Reveal>
          <SectionHeading
            eyebrow="Living collections"
            title={
              <span id="collections-heading">
                Explore our <em className="font-medium not-italic">living</em> collections.
              </span>
            }
            description="Discover the plants and natural spaces that make our school environment unique."
            aside={
              <div className="flex items-center justify-between gap-3 lg:justify-end">
                <span className="text-[0.68rem] tracking-[0.14em] text-muted uppercase lg:mr-2">
                  Drag to explore
                </span>
                <button
                  type="button"
                  aria-label="Previous collections"
                  aria-controls="collections-track"
                  disabled={!canPrev}
                  onClick={() => scrollByCards(-1)}
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-deep transition-colors duration-300 hover:border-forest/30 hover:bg-soft disabled:pointer-events-none disabled:opacity-35"
                >
                  <ArrowLeft aria-hidden size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next collections"
                  aria-controls="collections-track"
                  disabled={!canNext}
                  onClick={() => scrollByCards(1)}
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-deep transition-colors duration-300 hover:border-forest/30 hover:bg-soft disabled:pointer-events-none disabled:opacity-35"
                >
                  <ArrowRight aria-hidden size={18} />
                </button>
              </div>
            }
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 md:mt-14">
          <div
            ref={trackRef}
            id="collections-track"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured living collections"
            tabIndex={0}
            onScroll={updateControls}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onClickCapture={suppressClickAfterDrag}
            onDragStart={(event) => event.preventDefault()}
            className={cn(
              'no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pt-1 pb-3 select-none sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:mx-0 lg:scroll-pl-0 lg:gap-5 lg:px-0',
              dragging ? 'cursor-grabbing' : 'cursor-grab',
            )}
          >
            {COLLECTIONS.map((collection, index) => (
              <Link
                key={collection.slug}
                to={`/plants?category=${collection.slug}`}
                draggable={false}
                className="group relative flex h-[28.5rem] w-[78vw] max-w-[21rem] shrink-0 snap-start snap-always flex-col justify-end overflow-hidden rounded-card bg-deep p-5 text-warm shadow-soft transition-shadow duration-500 hover:shadow-float sm:h-[31rem] sm:w-[20rem] sm:p-6 lg:w-[21.25rem]"
              >
                <ImageFrame
                  src={collection.image.src}
                  alt={collection.image.alt}
                  wrapperClassName="absolute inset-0"
                  imgClassName="transition-transform duration-[1500ms] ease-out group-hover:scale-[1.055]"
                  style={{ objectPosition: collection.image.focal ?? 'center' }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,22,0.52)_0%,rgba(7,31,22,0.08)_33%,rgba(7,31,22,0.38)_58%,rgba(7,31,22,0.95)_100%)]"
                />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-white/20 bg-deep/35 px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.18em] text-soft/90 uppercase backdrop-blur-sm">
                      0{index + 1} / Living collection
                    </span>
                    <ArrowChip />
                  </div>
                  <div>
                    <h3 className="font-display text-[2rem] leading-[1.02] font-medium tracking-[-0.035em] text-white sm:text-[2.15rem]">
                      {collection.name}
                    </h3>
                    <p className="mt-3 max-w-[17rem] text-[0.86rem] leading-6 text-soft/80">
                      {collection.description}
                    </p>
                    <span className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-warm px-4 text-xs font-semibold text-deep transition-colors duration-300 group-hover:bg-white">
                      View Collection
                      <ArrowUpRight aria-hidden size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-between text-[0.68rem] tracking-[0.12em] text-muted uppercase">
          <span>Six collections, one living campus</span>
          <span className="hidden sm:inline">Swipe, drag or use the arrows</span>
        </div>
      </PageContainer>
    </section>
  )
}
