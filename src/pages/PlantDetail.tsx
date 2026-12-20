import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Droplets,
  Scissors,
  Sprout,
  Sun,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageContainer } from '../components/layout/Containers'
import PageTransition from '../components/layout/PageTransition'
import Badge from '../components/ui/Badge'
import { ArrowChip, ButtonLink } from '../components/ui/Button'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import SectionHeading, { SectionLabel } from '../components/ui/SectionHeading'
import { RatingStars } from '../components/botanical'
import { getCollection } from '../content/collections'
import { getPlant, getRelatedPlants } from '../content/plants'
import NotFound from './NotFound'

export default function PlantDetail() {
  const { slug } = useParams()
  const plant = slug ? getPlant(slug) : undefined

  if (!plant) return <NotFound />

  const collection = getCollection(plant.category)
  const related = getRelatedPlants(plant, 3)

  const careRows = [
    { label: 'Light', text: plant.care.light, icon: Sun },
    { label: 'Water', text: plant.care.water, icon: Droplets },
    { label: 'Soil', text: plant.care.soil, icon: Sprout },
    { label: 'Maintenance', text: plant.care.maintenance, icon: Scissors },
  ]

  return (
    <PageTransition>
      <section className="pb-12 pt-28 md:pb-16 md:pt-36">
        <PageContainer>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link
              to="/plants"
              className="inline-flex items-center gap-1.5 font-medium text-forest transition-colors hover:text-deep"
            >
              <ArrowLeft aria-hidden size={14} />
              Plant directory
            </Link>
            <span aria-hidden>/</span>
            <Link
              to={`/plants?category=${plant.category}`}
              className="transition-colors hover:text-forest"
            >
              {collection?.name ?? plant.category}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-charcoal/70">{plant.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="soft">{collection?.name ?? plant.category}</Badge>
                <Badge tone="outline">Illustrative preview</Badge>
              </div>
              <h1 className="mt-5 font-display text-[clamp(2.8rem,5.6vw,5.2rem)] leading-[0.96] font-medium tracking-[-0.045em] text-forest">
                {plant.name}
              </h1>
              <p className="mt-3 font-display text-[1.3rem] leading-snug text-forest/65 italic sm:text-[1.5rem]">
                {plant.scientificName}
              </p>
              <p className="mt-5 max-w-lg text-[1rem] leading-8 text-muted">
                {plant.shortDescription}
              </p>

              <dl className="mt-7 grid max-w-md grid-cols-2 gap-5 border-t border-line pt-6">
                <div>
                  <dt className="text-[0.62rem] font-medium tracking-[0.18em] text-muted uppercase">
                    Family
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-forest">{plant.family}</dd>
                </div>
                <div>
                  <dt className="text-[0.62rem] font-medium tracking-[0.18em] text-muted uppercase">
                    Origin
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-forest">{plant.origin}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="relative">
                <ImageFrame
                  src={plant.image.src}
                  alt={plant.image.alt}
                  ratio="5 / 4"
                  priority
                  wrapperClassName="rounded-panel shadow-soft"
                  style={{ objectPosition: plant.image.focal ?? 'center' }}
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full border border-white/15 bg-deep/80 px-4 py-2 text-[0.62rem] tracking-[0.14em] text-soft/85 uppercase backdrop-blur-md sm:bottom-5 sm:left-5">
                  <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                  Botanical reference · illustrative image
                </div>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="plant-overview-heading" className="border-y border-line/70 bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <SectionLabel className="mb-5">About this plant</SectionLabel>
              <h2
                id="plant-overview-heading"
                className="font-display text-[clamp(2rem,3.7vw,3.3rem)] leading-[1.04] font-medium tracking-[-0.035em] text-forest"
              >
                A closer look at <em className="font-medium not-italic">{plant.name}.</em>
              </h2>
              <p className="mt-5 max-w-2xl text-[1rem] leading-8 text-muted">{plant.description}</p>

              <h3 className="mt-9 text-[0.66rem] font-semibold tracking-[0.2em] text-forest uppercase">
                Why it earns a place
              </h3>
              <ul className="mt-4 grid gap-3">
                {plant.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-[0.94rem] leading-6 text-charcoal/85">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-soft text-forest">
                      <Check aria-hidden size={13} strokeWidth={2.2} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <aside className="rounded-panel bg-soft p-6 sm:p-8">
                <SectionLabel className="mb-4">Care at a glance</SectionLabel>
                <h3 className="font-display text-[1.9rem] leading-[1.05] font-medium tracking-[-0.03em] text-forest">
                  What it needs to <em className="font-medium not-italic">thrive.</em>
                </h3>
                <dl className="mt-5 divide-y divide-forest/10">
                  {careRows.map((row) => {
                    const Icon = row.icon
                    return (
                      <div key={row.label} className="flex gap-4 py-4 first:pt-1 last:pb-1">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-forest">
                          <Icon aria-hidden size={17} strokeWidth={1.8} />
                        </span>
                        <div>
                          <dt className="text-[0.62rem] font-semibold tracking-[0.18em] text-forest uppercase">
                            {row.label}
                          </dt>
                          <dd className="mt-1.5 text-[0.86rem] leading-6 text-charcoal/75">
                            {row.text}
                          </dd>
                        </div>
                      </div>
                    )
                  })}
                </dl>
              </aside>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="plant-community-heading" className="py-16 md:py-20">
        <PageContainer>
          <Reveal>
            <div className="grid items-center gap-8 rounded-panel border border-line bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
              <div className="lg:col-span-7">
                <SectionLabel className="mb-5">Community notes</SectionLabel>
                <h2
                  id="plant-community-heading"
                  className="font-display text-[clamp(1.9rem,3.5vw,3rem)] leading-[1.05] font-medium tracking-[-0.035em] text-forest"
                >
                  Ratings are <em className="font-medium not-italic">taking root.</em>
                </h2>
                <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-muted">
                  This preview profile has not been rated yet. Once student accounts and reviews
                  are connected, this is where the GreenSpace community can share observations and
                  care experiences.
                </p>
                <div className="mt-6">
                  <ButtonLink to="/plants" variant="outline" size="sm">
                    Explore more plants
                    <ArrowUpRight aria-hidden size={15} />
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-card bg-soft p-5 sm:p-6">
                  <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-forest uppercase">
                    Community rating
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <RatingStars value={0} size={21} />
                    <span className="text-xs text-muted">Not yet rated</span>
                  </div>
                  <dl className="mt-5 divide-y divide-forest/10 border-t border-forest/10 text-xs">
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-muted">Written reviews</dt>
                      <dd className="font-medium text-forest">None yet</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-muted">Student accounts</dt>
                      <dd className="font-medium text-forest">Opening soon</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-muted">School record</dt>
                      <dd className="font-medium text-forest">Pending verification</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      <section aria-labelledby="related-plants-heading" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Keep exploring"
              title={
                <span id="related-plants-heading">
                  More from the <em className="font-medium not-italic">garden.</em>
                </span>
              }
              description="Continue through the preview collection with these nearby botanical profiles."
              aside={
                <div className="lg:flex lg:justify-end">
                  <Link
                    to="/plants"
                    className="inline-flex items-center gap-2 text-sm font-medium text-forest underline decoration-forest/25 underline-offset-4 transition-colors hover:decoration-forest"
                  >
                    View all plants
                    <ArrowUpRight aria-hidden size={15} />
                  </Link>
                </div>
              }
            />
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <Link
                  to={`/plants/${item.slug}`}
                  className="group block h-full rounded-card bg-white p-3 shadow-soft transition-shadow duration-500 hover:shadow-float"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-soft">
                    <ImageFrame
                      src={item.image.src}
                      alt={item.image.alt}
                      wrapperClassName="absolute inset-0 rounded-xl"
                      imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                      style={{ objectPosition: item.image.focal ?? 'center' }}
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 px-2 pt-4 pb-2">
                    <div className="min-w-0">
                      <p className="text-[0.58rem] font-medium tracking-[0.17em] text-muted uppercase">
                        {getCollection(item.category)?.shortName ?? item.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-[1.45rem] leading-tight font-medium tracking-[-0.025em] text-forest">
                        {item.name}
                      </h3>
                      <p className="mt-1 truncate font-display text-sm text-muted italic">
                        {item.scientificName}
                      </p>
                    </div>
                    <ArrowChip tone="light" className="mt-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </section>
    </PageTransition>
  )
}
