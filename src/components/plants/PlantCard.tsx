import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCollection } from '../../content/collections'
import { cn } from '../../lib/utils'
import type { Plant } from '../../types/content'
import { ArrowChip } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'

export type PlantCardVariant = 'wide' | 'tall' | 'half' | 'single'

export const plantCardLayout: Record<PlantCardVariant, string> = {
  wide: 'min-w-0 md:col-span-2 lg:col-span-6 aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-auto lg:h-full',
  tall: 'min-w-0 aspect-[4/5] lg:aspect-auto lg:h-full lg:col-span-3',
  half: 'min-w-0 aspect-[4/3] md:col-span-1 md:aspect-[4/3] lg:aspect-auto lg:h-full lg:col-span-6',
  single: 'min-w-0 md:col-span-2 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:col-span-12',
}

export function getPlantCardVariant(index: number, total: number): PlantCardVariant {
  const position = index % 3
  const remaining = total - index
  if (total === 1) return 'single'
  if (position === 0) return remaining === 1 ? 'single' : 'wide'
  if (position === 1) return remaining === 1 ? 'half' : 'tall'
  return 'tall'
}

export default function PlantCard({
  plant,
  variant = 'tall',
}: {
  plant: Plant
  variant?: PlantCardVariant
}) {
  const collection = getCollection(plant.category)
  const isWide = variant === 'wide' || variant === 'single'
  const isHalf = variant === 'half'

  return (
    <Link
      to={`/plants/${plant.slug}`}
      draggable={false}
      className="group relative block h-full w-full overflow-hidden rounded-card bg-deep text-warm shadow-soft transition-shadow duration-500 hover:shadow-float"
    >
      <ImageFrame
        src={plant.image.src}
        alt={plant.image.alt}
        wrapperClassName="absolute inset-0"
        imgClassName="transition-transform duration-[1500ms] ease-out group-hover:scale-[1.055]"
        style={{ objectPosition: plant.image.focal ?? 'center' }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,22,0.5)_0%,rgba(7,31,22,0.06)_36%,rgba(7,31,22,0.42)_62%,rgba(7,31,22,0.95)_100%)]"
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6 p-5 sm:p-6 lg:p-7">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-warm/95 px-3 py-1.5 text-[0.6rem] font-medium tracking-[0.16em] text-forest uppercase shadow-soft">
            {collection?.shortName ?? plant.category}
          </span>
          <ArrowChip />
        </div>

        <div className={cn(isWide || isHalf ? 'max-w-lg' : 'max-w-sm')}>
          <h3
            className={cn(
              'font-display leading-[1.01] font-medium tracking-[-0.035em] text-white',
              isWide ? 'text-[2.15rem] sm:text-[2.7rem]' : 'text-[1.95rem] sm:text-[2.15rem]',
            )}
          >
            {plant.name}
          </h3>
          <p className="mt-1.5 font-display text-[0.98rem] leading-snug text-soft/75 italic sm:text-[1.05rem]">
            {plant.scientificName}
          </p>
          <p
            className={cn(
              'mt-3 text-[0.84rem] leading-6 text-soft/80',
              variant === 'tall' && 'hidden sm:block',
            )}
          >
            {plant.shortDescription}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-[0.66rem] font-semibold tracking-[0.17em] text-warm uppercase">
            Lihat profil tanaman
            <ArrowUpRight
              aria-hidden
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  )
}
