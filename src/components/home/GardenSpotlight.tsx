import { ArrowUpRight, Sprout } from 'lucide-react'
import { GARDEN_SPOTLIGHT } from '../../content/site'
import type { GardenSpotlightData } from '../../types/content'
import { ButtonLink } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'
import Reveal from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionHeading'
import { PageContainer } from '../layout/Containers'

const futureDetails = [
  { number: '01', label: 'Plot profile', detail: 'Official name and plot code from school records' },
  { number: '02', label: 'Plant collection', detail: 'The species documented in that garden space' },
  { number: '03', label: 'Garden photographs', detail: 'Verified images of the real school plot' },
]

export default function GardenSpotlight({
  spotlight = GARDEN_SPOTLIGHT,
}: {
  spotlight?: GardenSpotlightData | null
}) {
  return (
    <section aria-labelledby="spotlight-heading" className="bg-white py-20 md:py-28 lg:py-32">
      <PageContainer>
        <Reveal>
          {spotlight ? (
            <div className="grid overflow-hidden rounded-panel bg-deep text-warm lg:grid-cols-2">
              <ImageFrame
                src={spotlight.image.src}
                alt={spotlight.image.alt}
                wrapperClassName="min-h-[22rem] lg:min-h-[34rem]"
                style={{ objectPosition: spotlight.image.focal ?? 'center' }}
              />
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <SectionLabel tone="light">Garden spotlight</SectionLabel>
                <span className="mt-5 w-fit rounded-full border border-white/15 px-3 py-1.5 text-[0.62rem] tracking-[0.18em] text-soft/80 uppercase">
                  {spotlight.plotCode}
                </span>
                <h2
                  id="spotlight-heading"
                  className="mt-4 font-display text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.04em] text-white"
                >
                  {spotlight.plotName}
                </h2>
                <p className="mt-5 max-w-lg text-[0.96rem] leading-7 text-soft/75">
                  {spotlight.description}
                </p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {spotlight.plants.map((plant) => (
                    <li
                      key={plant.scientificName}
                      className="rounded-full border border-white/15 px-3.5 py-2 text-xs text-soft/85"
                    >
                      {plant.name}{' '}
                      <span className="text-sage italic">· {plant.scientificName}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink to="/garden" variant="light">
                    Explore Garden
                    <ArrowUpRight aria-hidden size={17} />
                  </ButtonLink>
                </div>
              </div>
            </div>
          ) : (
            <div className="garden-plot-pattern relative overflow-hidden rounded-panel px-6 py-10 text-warm sm:px-10 sm:py-12 lg:px-14 lg:py-16">
              <svg
                aria-hidden
                viewBox="0 0 520 420"
                fill="none"
                className="pointer-events-none absolute -top-16 -right-24 hidden h-[32rem] w-[32rem] text-sage/15 lg:block"
              >
                <circle cx="260" cy="210" r="196" stroke="currentColor" strokeWidth="1" />
                <circle cx="260" cy="210" r="148" stroke="currentColor" strokeWidth="1" strokeDasharray="3 8" />
                <circle cx="260" cy="210" r="98" stroke="currentColor" strokeWidth="1" />
                <path
                  d="M60 292C150 214 206 300 300 224C354 180 408 186 468 124"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="5 8"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="292" r="5" fill="currentColor" />
                <circle cx="300" cy="224" r="4" fill="currentColor" />
                <circle cx="468" cy="124" r="5" fill="currentColor" />
              </svg>

              <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="lg:col-span-6">
                  <SectionLabel tone="light">Garden spotlight</SectionLabel>
                  <h2
                    id="spotlight-heading"
                    className="mt-5 max-w-xl font-display text-[clamp(2.15rem,4.4vw,3.95rem)] leading-[1.02] font-medium tracking-[-0.04em] text-white"
                  >
                    Explore the{' '}
                    <em className="font-medium text-sage italic">green corners</em> of our school.
                  </h2>
                  <p className="mt-5 max-w-lg text-[0.96rem] leading-7 text-soft/75">
                    Behind every garden bed is a story of careful planting, daily attention and
                    patient growth. The spotlight will introduce a real school plot, the plants it
                    holds and the people who tend it.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <ButtonLink to="/garden" variant="light">
                      Explore Garden
                      <ArrowUpRight aria-hidden size={17} />
                    </ButtonLink>
                    <span className="rounded-full border border-white/15 px-4 py-2.5 text-xs text-soft/70">
                      Official plot profiles coming soon
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:col-start-8">
                  <div className="rounded-card border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full bg-sage/15 px-3 py-1.5 text-[0.6rem] font-medium tracking-[0.18em] text-sage uppercase">
                        Held for verified data
                      </span>
                      <span className="grid size-10 place-items-center rounded-full border border-white/15 text-sage">
                        <Sprout aria-hidden size={18} />
                      </span>
                    </div>

                    <ul className="mt-6 divide-y divide-white/10">
                      {futureDetails.map((item) => (
                        <li key={item.number} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                          <span className="pt-0.5 font-display text-lg leading-none text-gold italic">
                            {item.number}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-warm">{item.label}</p>
                            <p className="mt-1 text-xs leading-5 text-soft/60">{item.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-t border-white/10 pt-4 text-[0.7rem] leading-5 text-soft/55">
                      This space stays intentionally unpopulated until the school provides verified
                      plot information and photography.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Reveal>
      </PageContainer>
    </section>
  )
}
