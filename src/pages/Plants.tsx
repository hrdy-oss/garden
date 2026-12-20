import { ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageContainer } from '../components/layout/Containers'
import PageHeader from '../components/layout/PageHeader'
import PageTransition from '../components/layout/PageTransition'
import PlantCard, {
  getPlantCardVariant,
  plantCardLayout,
} from '../components/plants/PlantCard'
import Button from '../components/ui/Button'
import { EmptyState, SearchInput } from '../components/ui'
import Reveal from '../components/ui/Reveal'
import { COLLECTIONS } from '../content/collections'
import { PLANTS } from '../content/plants'
import { cn } from '../lib/utils'

const INITIAL_VISIBLE = 6
const LOAD_STEP = 6

export default function Plants() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') ?? ''
  const categoryParam = searchParams.get('category')
  const activeCategory = COLLECTIONS.find((item) => item.slug === categoryParam)?.slug ?? 'all'

  const [query, setQuery] = useState(urlQuery)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  useEffect(() => {
    setQuery(urlQuery)
  }, [urlQuery])

  useEffect(() => {
    const trimmed = query.trim()
    const current = searchParams.get('q') ?? ''
    if (trimmed === current) return
    const timer = window.setTimeout(() => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          if (trimmed) next.set('q', trimmed)
          else next.delete('q')
          return next
        },
        { replace: true },
      )
    }, 220)
    return () => window.clearTimeout(timer)
  }, [query, searchParams, setSearchParams])

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE)
  }, [query, activeCategory])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return PLANTS.filter((plant) => {
      const matchesCategory = activeCategory === 'all' || plant.category === activeCategory
      if (!matchesCategory) return false
      if (!needle) return true
      const haystack = [
        plant.name,
        plant.scientificName,
        plant.family,
        plant.shortDescription,
        plant.description,
        plant.benefits.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
  }, [query, activeCategory])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length
  const hasFilters = Boolean(query.trim()) || activeCategory !== 'all'

  const chooseCategory = (slug: string) => {
    const next = new URLSearchParams(searchParams)
    if (slug === 'all') next.delete('category')
    else next.set('category', slug)
    setSearchParams(next, { replace: true })
    setVisibleCount(INITIAL_VISIBLE)
  }

  const clearFilters = () => {
    setQuery('')
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    next.delete('category')
    setSearchParams(next, { replace: true })
    setVisibleCount(INITIAL_VISIBLE)
  }

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Plant directory"
        title={
          <>
            Find your next <em className="font-medium not-italic">botanical curiosity.</em>
          </>
        }
        description="Browse the GreenSpace plant directory by collection, or search for a species by name, family or characteristic. Each profile brings together identity, benefits and care notes."
        aside={
          <p className="rounded-2xl border border-line bg-white px-4 py-3 text-xs leading-5 text-muted">
            <span className="font-semibold text-forest">Preview catalogue.</span> Official school
            plant records are not connected yet, so the profiles below are illustrative
            horticultural references.
          </p>
        }
      />

      <section aria-label="Plant directory controls and results" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <div className="rounded-panel border border-line bg-white p-3 shadow-soft sm:p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="lg:w-[22rem] lg:shrink-0">
                  <label htmlFor="plant-search" className="sr-only">
                    Search plants
                  </label>
                  <SearchInput
                    id="plant-search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search plants, family or benefits…"
                    autoComplete="off"
                  />
                </div>
                <div
                  className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 lg:flex-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
                  role="group"
                  aria-label="Filter by collection"
                >
                  <button
                    type="button"
                    aria-pressed={activeCategory === 'all'}
                    onClick={() => chooseCategory('all')}
                    className={cn(
                      'min-h-10 shrink-0 rounded-full px-4 text-xs font-medium whitespace-nowrap transition-colors duration-200',
                      activeCategory === 'all'
                        ? 'bg-forest text-warm'
                        : 'border border-line bg-white text-charcoal/75 hover:border-forest/25 hover:bg-soft/60 hover:text-forest',
                    )}
                  >
                    All plants
                  </button>
                  {COLLECTIONS.map((collection) => (
                    <button
                      key={collection.slug}
                      type="button"
                      aria-pressed={activeCategory === collection.slug}
                      aria-label={`Filter by ${collection.name}`}
                      onClick={() => chooseCategory(collection.slug)}
                      className={cn(
                        'min-h-10 shrink-0 rounded-full px-4 text-xs font-medium whitespace-nowrap transition-colors duration-200',
                        activeCategory === collection.slug
                          ? 'bg-forest text-warm'
                          : 'border border-line bg-white text-charcoal/75 hover:border-forest/25 hover:bg-soft/60 hover:text-forest',
                      )}
                    >
                      {collection.shortName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-xs tracking-[0.04em] text-muted">
              Showing <span className="font-semibold text-forest">{visible.length}</span> of{' '}
              <span className="font-semibold text-forest">{filtered.length}</span> preview{' '}
              {filtered.length === 1 ? 'profile' : 'profiles'}
              {activeCategory !== 'all' && (
                <>
                  {' '}
                  in{' '}
                  <span className="text-charcoal">
                    {COLLECTIONS.find((item) => item.slug === activeCategory)?.name}
                  </span>
                </>
              )}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest"
              >
                Clear search & filters
              </button>
            )}
          </div>

          {visible.length > 0 ? (
            <>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12 lg:auto-rows-[29rem] xl:auto-rows-[30rem]">
                {visible.map((plant, index) => {
                  const variant = getPlantCardVariant(index, filtered.length)
                  return (
                    <Reveal
                      key={plant.slug}
                      delay={(index % 3) * 0.06}
                      className={plantCardLayout[variant]}
                    >
                      <PlantCard plant={plant} variant={variant} />
                    </Reveal>
                  )
                })}
              </div>

              <div className="mt-10 flex flex-col items-center gap-3">
                {hasMore ? (
                  <Button
                    variant="outline"
                    onClick={() => setVisibleCount((count) => count + LOAD_STEP)}
                  >
                    Show more plants
                    <ChevronDown aria-hidden size={16} />
                  </Button>
                ) : (
                  <p className="text-xs tracking-[0.04em] text-muted">
                    All {filtered.length} preview {filtered.length === 1 ? 'profile' : 'profiles'}{' '}
                    shown.
                  </p>
                )}
                {filtered.length > 0 && (
                  <p className="max-w-lg text-center text-[0.7rem] leading-5 text-muted/80">
                    Preview profiles use general horticultural information and illustrative
                    photography. Official school records and images will replace them when
                    connected.
                  </p>
                )}
              </div>
            </>
          ) : (
            <EmptyState
              className="mt-6"
              title="No plants match that search."
              description="Try a common name, a scientific name, or clear the filters to see the full preview collection."
              action={
                <Button variant="primary" size="sm" onClick={clearFilters}>
                  Clear search & filters
                </Button>
              }
            />
          )}
        </PageContainer>
      </section>
    </PageTransition>
  )
}
