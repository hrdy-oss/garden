import { ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IMG } from '../../content/media'
import { ArrowChip } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { PageContainer } from '../layout/Containers'

const stepLabel =
  'inline-flex items-center rounded-full px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.18em] uppercase'

const ctaLight =
  'relative z-10 mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-forest after:absolute after:inset-0 after:z-20'

export default function ExploreSteps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="explore-steps-heading"
      className="bg-soft/70 py-20 md:py-28 lg:py-32"
    >
      <PageContainer>
        <Reveal>
          <SectionHeading
            eyebrow="How to explore GreenSpace"
            title={
              <span id="explore-steps-heading">
                Discover. Explore. <em className="font-medium italic">Learn.</em>
              </span>
            }
            description="An interactive journey through the botanical life of our school."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[20rem_21rem] lg:gap-5">
          {/* Step 01 — tall light editorial card */}
          <Reveal className="md:row-span-2 lg:col-span-4 lg:row-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-warm p-5 shadow-soft transition-shadow duration-500 hover:shadow-float sm:p-6 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className={`${stepLabel} bg-soft text-forest`}>Step 01</span>
                <ArrowChip tone="light" className="group-hover:bg-forest group-hover:text-warm" />
              </div>
              <h3 className="mt-5 font-display text-[2.1rem] leading-[1.02] font-medium tracking-[-0.035em] text-forest md:text-[2.4rem]">
                Discover plants.
              </h3>
              <p className="mt-3 max-w-sm text-[0.9rem] leading-6 text-muted">
                Explore our botanical directory and discover plant characteristics, scientific
                names, and their benefits.
              </p>
              <Link to="/plants" className={ctaLight}>
                Explore Plants
                <ArrowUpRight aria-hidden size={16} />
              </Link>
              <div className="relative mt-6 min-h-[11rem] flex-1 overflow-hidden rounded-[1.35rem] bg-soft">
                <ImageFrame
                  src={IMG.smallPlant}
                  alt="Illustrative photo of a small potted plant with exposed roots"
                  wrapperClassName="absolute inset-0 rounded-[1.35rem]"
                  imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  style={{ objectPosition: 'center 48%' }}
                />
              </div>
            </article>
          </Reveal>

          {/* Step 02 — green garden explorer card */}
          <Reveal delay={0.06} className="lg:col-span-4">
            <article className="group relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-card bg-forest p-5 text-warm shadow-soft transition-shadow duration-500 hover:shadow-float sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className={`${stepLabel} bg-white/10 text-soft ring-1 ring-white/15`}>
                  Step 02
                </span>
                <ArrowChip />
              </div>
              <h3 className="mt-5 font-display text-[2rem] leading-[1.02] font-medium tracking-[-0.035em] text-white sm:text-[2.15rem]">
                Explore garden spaces.
              </h3>
              <p className="mt-2.5 max-w-sm text-[0.86rem] leading-6 text-soft/75">
                Navigate the school&apos;s garden map and discover the different planting areas.
              </p>
              <Link
                to="/garden"
                className="relative z-10 mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-soft after:absolute after:inset-0 after:z-20 hover:text-white"
              >
                Explore Garden
                <ArrowUpRight aria-hidden size={16} />
              </Link>

              {/* Abstract route motif, not a representation of the school layout. */}
              <div
                aria-hidden
                className="pointer-events-none absolute right-5 bottom-5 left-[46%] hidden h-20 rounded-2xl border border-white/10 bg-white/[0.04] sm:block lg:left-[48%]"
              >
                <svg
                  viewBox="0 0 280 80"
                  preserveAspectRatio="none"
                  className="size-full text-sage/55"
                  fill="none"
                >
                  <path
                    d="M18 58 C64 12 110 72 158 36 S238 10 270 42"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                  />
                  <circle cx="18" cy="58" r="4" fill="currentColor" />
                  <circle cx="158" cy="36" r="3.5" fill="currentColor" />
                  <circle cx="270" cy="42" r="4" fill="currentColor" />
                </svg>
              </div>
            </article>
          </Reveal>

          {/* Step 03 — compact white care card */}
          <Reveal delay={0.12} className="lg:col-span-4">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-warm p-5 shadow-soft transition-shadow duration-500 hover:shadow-float">
              <div className="flex items-start justify-between gap-4">
                <span className={`${stepLabel} bg-soft text-forest`}>Step 03</span>
                <ArrowChip tone="light" className="group-hover:bg-forest group-hover:text-warm" />
              </div>
              <div className="relative mt-3.5 h-20 shrink-0 overflow-hidden rounded-[1.1rem] bg-soft sm:h-24">
                <ImageFrame
                  src={IMG.seedlings}
                  alt="Illustrative photo of young green seedlings in a propagation tray"
                  wrapperClassName="absolute inset-0 rounded-[1.1rem]"
                  imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  style={{ objectPosition: 'center 50%' }}
                />
              </div>
              <h3 className="mt-3 font-display text-[1.7rem] leading-[1.03] font-medium tracking-[-0.03em] text-forest">
                Learn plant care.
              </h3>
              <p className="mt-1.5 text-[0.8rem] leading-[1.4rem] text-muted">
                Understand the sunlight, watering, soil, and maintenance requirements of different
                plants.
              </p>
              <Link to="/plant-care" className={ctaLight}>
                Learn More
                <ArrowUpRight aria-hidden size={15} />
              </Link>
            </article>
          </Reveal>

          {/* Step 04 — wide deep-green community card */}
          <Reveal delay={0.18} className="md:col-span-2 lg:col-span-8">
            <article className="group relative grid h-full min-h-[20rem] overflow-hidden rounded-card bg-deep text-warm shadow-soft transition-shadow duration-500 hover:shadow-float md:grid-cols-[1.08fr_0.92fr]">
              <div className="relative z-10 flex flex-col p-5 sm:p-7 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className={`${stepLabel} bg-white/10 text-soft ring-1 ring-white/15`}>
                    Step 04
                  </span>
                  <ArrowChip />
                </div>
                <h3 className="mt-5 font-display text-[2.1rem] leading-[1.02] font-medium tracking-[-0.035em] text-white sm:text-[2.4rem]">
                  Share your <em className="font-medium text-sage italic">experience.</em>
                </h3>
                <p className="mt-3 max-w-md text-[0.88rem] leading-6 text-soft/75">
                  Rate plants and share your experience to help build a collaborative botanical
                  community.
                </p>
                <Link
                  to="/plants"
                  className="relative z-10 mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-warm after:absolute after:inset-0 after:z-20 hover:text-white"
                >
                  Share Experience
                  <ArrowUpRight aria-hidden size={16} />
                </Link>
              </div>

              <div className="relative min-h-[13rem] overflow-hidden md:min-h-0">
                <ImageFrame
                  src={IMG.soilScoop}
                  alt="Illustrative photo of a trowel in dark soil during planting"
                  wrapperClassName="absolute inset-0"
                  imgClassName="transition-transform duration-[1500ms] ease-out group-hover:scale-[1.05]"
                  style={{ objectPosition: 'center 55%' }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(16,59,44,0.96)_0%,rgba(16,59,44,0.22)_38%,rgba(16,59,44,0.04)_100%)] md:block"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[1.1rem] border border-white/15 bg-deep/85 px-4 py-3 backdrop-blur-md md:left-auto md:right-4">
                  <div>
                    <p className="text-[0.58rem] font-medium tracking-[0.18em] text-sage uppercase">
                      Community notes
                    </p>
                    <p className="mt-0.5 text-[0.72rem] leading-4 text-soft/80">
                      Ratings open with student accounts
                    </p>
                  </div>
                  <span aria-hidden className="flex shrink-0 gap-0.5 text-gold">
                    {[0, 1, 2].map((star) => (
                      <Star key={star} size={13} strokeWidth={1.5} />
                    ))}
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </PageContainer>
    </section>
  )
}
