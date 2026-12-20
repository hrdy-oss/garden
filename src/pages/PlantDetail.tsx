import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { PageContainer } from '../components/layout/Containers'
import PageTransition from '../components/layout/PageTransition'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import { getPublicPlants } from '../services/plants'
import type { Plant } from '../types/content'
import NotFound from './NotFound'

export default function PlantDetail() {
  const { slug } = useParams()
  const [plants, setPlants] = useState<Plant[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    getPublicPlants()
      .then((items) => { if (active) setPlants(items) })
      .catch(() => { if (active) setFailed(true) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const plant = plants.find((item) => item.slug === slug)
  if (loading) return <PageTransition><PageContainer><p className="py-32 text-sm text-muted" role="status">Memuat informasi tanaman...</p></PageContainer></PageTransition>
  if (failed) return <PageTransition><PageContainer><p className="py-32 text-sm text-red-800" role="alert">Informasi tanaman belum dapat dimuat.</p></PageContainer></PageTransition>
  if (!plant) return <NotFound />

  const related = plants.filter((item) => item.slug !== plant.slug).slice(0, 3)
  return (
    <PageTransition>
      <section className="pb-20 pt-28 md:pt-36">
        <PageContainer>
          <Link to="/plants" className="inline-flex items-center gap-2 text-sm font-medium text-forest"><ArrowLeft size={16} /> Kembali ke daftar tanaman</Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal><div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-soft"><ImageFrame src={plant.image.src} alt={plant.image.alt} wrapperClassName="absolute inset-0" /></div></Reveal>
            <Reveal delay={0.06}>
              <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Data tanaman dari admin</p>
              <h1 className="mt-3 font-display text-5xl font-medium tracking-[-0.04em] text-forest">{plant.name}</h1>
              {plant.scientificName && <p className="mt-2 font-display text-xl italic text-muted">{plant.scientificName}</p>}
              <p className="mt-5 text-base leading-7 text-charcoal/80">{plant.description}</p>
            </Reveal>
          </div>
          {related.length > 0 && <section className="mt-16 border-t border-line pt-8"><h2 className="font-display text-3xl font-medium text-forest">Tanaman lainnya</h2><div className="mt-5 grid gap-3 sm:grid-cols-3">{related.map((item) => <Link key={item.slug} to={`/plants/${item.slug}`} className="flex items-center justify-between rounded-2xl border border-line bg-white p-4 text-sm font-medium text-forest hover:border-sage"><span>{item.name}</span><ArrowUpRight size={16} /></Link>)}</div></section>}
        </PageContainer>
      </section>
    </PageTransition>
  )
}
