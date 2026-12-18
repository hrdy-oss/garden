import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Compass,
  Map,
  MapPin,
  Sprout,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageContainer } from '../components/layout/Containers'
import PageHeader from '../components/layout/PageHeader'
import PageTransition from '../components/layout/PageTransition'
import { ButtonLink } from '../components/ui/Button'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import SectionHeading, { SectionLabel } from '../components/ui/SectionHeading'
import { IMG } from '../content/media'

const plannedFeatures = [
  {
    icon: MapPin,
    title: 'Plot locations',
    text: 'Real positions and boundaries, taken from the verified school layout.',
  },
  {
    icon: Sprout,
    title: 'What grows where',
    text: 'The plants and garden beds connected to each plot record.',
  },
  {
    icon: Clock,
    title: 'Seasonal notes',
    text: 'Care tasks and observations gathered across the school year.',
  },
]

const explorePaths = [
  {
    to: '/plants',
    eyebrow: 'Plant directory',
    title: 'Learn the names.',
    text: 'Browse preview profiles that connect common names, scientific names and families with practical care notes.',
    image: IMG.monsteraWhite,
    focal: 'center 45%',
    alt: 'Illustrative photo of a monstera plant with broad green leaves',
  },
  {
    to: '/plant-care',
    eyebrow: 'Plant care',
    title: 'Understand the needs.',
    text: 'Four field guides cover the essentials: reading light, watering with attention, starting with soil and tending with care.',
    image: IMG.seedlings,
    focal: 'center 50%',
    alt: 'Illustrative photo of young seedlings growing in a nursery tray',
  },
  {
    to: '/gallery',
    eyebrow: 'Botanical gallery',
    title: 'Look a little closer.',
    text: 'A visual field notebook of foliage, flowers, trees and quiet details from the botanical world.',
    image: IMG.yellowFlowers,
    focal: 'center 45%',
    alt: 'Illustrative photo of golden-orange flowers against a blue sky',
  },
]

export default function Garden() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Garden explorer"
        title={
          <>
            Walk the garden, <em className="font-medium italic">plot by plot.</em>
          </>
        }
        description="The GreenSpace garden explorer will become a living plan of the SMK Negeri 1 Adiwerna school garden — a way to see where plants grow, how beds are arranged and what each corner needs."
        aside={
          <p className="inline-flex items-start gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 text-xs leading-5 text-muted">
            <Clock aria-hidden size={15} className="mt-0.5 shrink-0 text-forest" />
            <span>
              <span className="font-semibold text-forest">Preview stage.</span> Verified plot
              records and an official garden layout are not connected yet.
            </span>
          </p>
        }
      />

      <section aria-labelledby="garden-map-heading" className="pb-16 md:pb-20 lg:pb-24">
        <PageContainer>
          <Reveal>
            <div className="garden-plot-pattern relative overflow-hidden rounded-panel px-5 py-10 text-warm shadow-float sm:px-10 sm:py-12 md:px-14 md:py-16">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-28 -right-24 size-80 rounded-full bg-sage/10 blur-3xl"
              />
              <svg
                aria-hidden
                viewBox="0 0 600 600"
                fill="none"
                className="pointer-events-none absolute -right-24 -bottom-32 hidden size-[32rem] text-sage/15 lg:block"
              >
                <circle cx="300" cy="300" r="270" stroke="currentColor" strokeWidth="1" />
                <circle
                  cx="300"
                  cy="300"
                  r="180"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
                <circle cx="300" cy="300" r="86" stroke="currentColor" strokeWidth="1" />
              </svg>

              <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <Reveal>
                    <SectionLabel tone="light">The real garden, mapped honestly</SectionLabel>
                    <h2
                      id="garden-map-heading"
                      className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.85rem)] leading-[1.02] font-medium tracking-[-0.04em] text-white"
                    >
                      A living map, <em className="font-medium italic text-sage">coming into focus.</em>
                    </h2>
                    <p className="mt-5 max-w-xl text-[0.97rem] leading-7 text-soft/75">
                      The garden explorer is being prepared to show real school plots — their
                      locations, plantings and seasonal notes. Until verified records are
                      available, this space stays deliberately open rather than guessing what the
                      garden looks like.
                    </p>
                  </Reveal>

                  <Reveal delay={0.06}>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                      {plannedFeatures.map((feature) => {
                        const Icon = feature.icon
                        return (
                          <li
                            key={feature.title}
                            className="rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                          >
                            <span className="grid size-9 place-items-center rounded-full bg-white/10 text-sage">
                              <Icon aria-hidden size={17} strokeWidth={1.8} />
                            </span>
                            <h3 className="mt-3 text-sm font-medium text-warm">{feature.title}</h3>
                            <p className="mt-1.5 text-xs leading-5 text-soft/65">{feature.text}</p>
                          </li>
                        )
                      })}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.12}>
                    <div className="mt-9 flex flex-wrap gap-3">
                      <ButtonLink to="/plants" variant="light">
                        Explore the plant directory
                        <ArrowUpRight aria-hidden size={16} />
                      </ButtonLink>
                      <ButtonLink to="/plant-care" variant="ghost">
                        Read care notes
                      </ButtonLink>
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={0.1} className="lg:col-span-5">
                  <div className="rounded-card border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[0.6rem] font-medium tracking-[0.18em] text-sage uppercase">
                        <Compass aria-hidden size={13} />
                        Garden explorer
                      </span>
                      <span className="text-[0.6rem] font-medium tracking-[0.18em] text-sage/60 uppercase">
                        Preview
                      </span>
                    </div>

                    <div className="mt-5 rounded-[1.4rem] border border-dashed border-sage/30 bg-deep/25 px-5 py-8 text-center sm:px-7 sm:py-10">
                      <span className="mx-auto grid size-14 place-items-center rounded-full bg-white/10 text-sage">
                        <Map aria-hidden size={25} strokeWidth={1.6} />
                      </span>
                      <p className="mt-5 font-display text-[1.75rem] leading-[1.08] font-medium tracking-[-0.03em] text-white">
                        Map awaiting verified layout
                      </p>
                      <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-soft/65">
                        No plot positions, boundaries or garden photos are shown here yet. The
                        interactive explorer will open only when real school records are
                        available.
                      </p>
                    </div>

                    <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                      <div>
                        <dt className="text-[0.6rem] font-medium tracking-[0.16em] text-sage/60 uppercase">
                          Data source
                        </dt>
                        <dd className="mt-1 font-medium text-soft/90">School plot records</dd>
                      </div>
                      <div>
                        <dt className="text-[0.6rem] font-medium tracking-[0.16em] text-sage/60 uppercase">
                          Status
                        </dt>
                        <dd className="mt-1 font-medium text-soft/90">Pending verification</dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      <section aria-label="Explore other sections" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="While the map takes shape"
              title={
                <>
                  There is still plenty to <em className="font-medium italic">discover.</em>
                </>
              }
              description="The garden explorer is one part of GreenSpace. Explore the plant directory, care guides and botanical gallery in the meantime."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {explorePaths.map((path, index) => (
              <Reveal key={path.to} delay={index * 0.06}>
                <Link
                  to={path.to}
                  className="group flex h-full flex-col rounded-card bg-white p-3 shadow-soft transition-shadow duration-500 hover:shadow-float"
                >
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[1.3rem] bg-soft">
                    <ImageFrame
                      src={path.image}
                      alt={path.alt}
                      wrapperClassName="absolute inset-0 rounded-[1.3rem]"
                      imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                      style={{ objectPosition: path.focal }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-2 pt-5 pb-3 sm:px-3">
                    <p className="text-[0.6rem] font-medium tracking-[0.18em] text-muted uppercase">
                      {path.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-[1.7rem] leading-[1.08] font-medium tracking-[-0.03em] text-forest">
                      {path.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-muted">{path.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.16em] text-forest uppercase">
                      <BookOpen aria-hidden size={14} />
                      Start exploring
                      <ArrowUpRight
                        aria-hidden
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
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
