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
import { cn } from '../lib/utils'
import { getPublicPlants } from '../services/plants'
import type { Plant } from '../types/content'

const INITIAL_VISIBLE = 6
const LOAD_STEP = 6

export default function Plants() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') ?? ''
  const categoryParam = searchParams.get('category')
  const activeCategory = COLLECTIONS.find((item) => item.slug === categoryParam)?.slug ?? 'all'

  const [query, setQuery] = useState(urlQuery)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)
  const [plants, setPlants] = useState<Plant[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true
    getPublicPlants()
      .then((items) => { if (active) setPlants(items) })
      .catch(() => { if (active) setLoadError('Daftar tanaman belum dapat dimuat.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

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
    return plants.filter((plant) => {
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
  }, [plants, query, activeCategory])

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
        eyebrow="Daftar tanaman"
        title={
          <>
            Cari tanaman <em className="font-medium not-italic">favoritmu.</em>
          </>
        }
        description="Pilih koleksi atau cari tanaman berdasarkan nama, famili, atau manfaatnya. Setiap profil berisi info singkat, manfaat, dan cara merawat."
      
      />

      <section aria-label="Pencarian dan daftar tanaman" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <div className="rounded-panel border border-line bg-white p-3 shadow-soft sm:p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="lg:w-[22rem] lg:shrink-0">
                  <label htmlFor="plant-search" className="sr-only">
                    Cari tanaman
                  </label>
                  <SearchInput
                    id="plant-search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Cari nama, famili, atau manfaat…"
                    autoComplete="off"
                  />
                </div>
                <div
                  className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 lg:flex-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
                  role="group"
                  aria-label="Saring berdasarkan koleksi"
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
                    Semua
                  </button>
                  {COLLECTIONS.map((collection) => (
                    <button
                      key={collection.slug}
                      type="button"
                      aria-pressed={activeCategory === collection.slug}
                      aria-label={`Saring: ${collection.name}`}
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
              Menampilkan <span className="font-semibold text-forest">{visible.length}</span> dari{' '}
              <span className="font-semibold text-forest">{filtered.length}</span> tanaman
              {activeCategory !== 'all' && (
                <>
                  {' '}
                  di{' '}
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
                Hapus pencarian
              </button>
            )}
          </div>

          {loading ? (
            <p className="mt-8 rounded-2xl border border-line bg-white p-6 text-sm text-muted" role="status">Memuat daftar tanaman...</p>
          ) : loadError ? (
            <p className="mt-8 rounded-2xl border border-red-200 bg-white p-6 text-sm text-red-800" role="alert">{loadError}</p>
          ) : visible.length > 0 ? (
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
                    Tampilkan lagi
                    <ChevronDown aria-hidden size={16} />
                  </Button>
                ) : (
                  <p className="text-xs tracking-[0.04em] text-muted">
                    Semua {filtered.length} tanaman sudah ditampilkan.
                  </p>
                )}
                {filtered.length > 0 && (
                  <p className="max-w-lg text-center text-[0.7rem] leading-5 text-muted/80">Informasi tanaman dikelola admin.</p>
                )}
              </div>
            </>
          ) : (
            <EmptyState
              className="mt-6"
              title={plants.length ? 'Tanaman tidak ditemukan.' : 'Belum ada tanaman.'}
              description={plants.length ? 'Coba nama lain atau nama ilmiahnya, atau hapus pencarian untuk melihat semua tanaman.' : 'Tanaman akan muncul setelah ditambahkan melalui halaman admin.'}
              action={
                <Button variant="primary" size="sm" onClick={clearFilters}>
                  Hapus pencarian
                </Button>
              }
            />
          )}
        </PageContainer>
      </section>
    </PageTransition>
  )
}
