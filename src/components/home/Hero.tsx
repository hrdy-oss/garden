import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, type Variants } from 'motion/react'
import { IMG } from '../../content/media'
import { HOME_STATS } from '../../content/site'
import { cn, formatNumber } from '../../lib/utils'
import type { HomeStats } from '../../types/content'
import { ButtonLink } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'

const ease = [0.22, 1, 0.36, 1] as const

const parent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
}

const child: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
}

const heroThumbnails = [
  { src: IMG.calathea, alt: '' },
  { src: IMG.hibiscusPink, alt: '' },
  { src: IMG.monsteraInterior, alt: '' },
]

function HeroStatsCard({ stats, className = '' }: { stats: HomeStats | null; className?: string }) {
  return (
    <motion.aside
      variants={child}
      aria-label="GreenSpace at a glance"
      className={cn(
        'w-full max-w-sm rounded-[1.65rem] border border-white/15 bg-deep/80 p-4 text-warm shadow-float backdrop-blur-md sm:p-5 xl:max-w-[20rem]',
        className,
      )}
    >
      {stats ? (
        <>
          <p className="text-[0.62rem] font-medium tracking-[0.2em] text-sage uppercase">
            From the archive
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-[0.68rem] text-soft/65">Registered plants</dt>
              <dd className="mt-1 font-display text-4xl leading-none font-medium">
                {formatNumber(stats.totalPlants)}
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] text-soft/65">Garden plots</dt>
              <dd className="mt-1 font-display text-4xl leading-none font-medium">
                {formatNumber(stats.totalPlots)}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-5 text-soft/80">
            Featured collection · <span className="text-warm">{stats.featuredCollection}</span>
          </p>
        </>
      ) : (
        <>
          <div className="flex items-center gap-3.5">
            <div className="flex shrink-0 -space-x-3">
              {heroThumbnails.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading="eager"
                  draggable={false}
                  className={cn(
                    'size-11 rounded-full border-2 border-deep object-cover sm:size-12',
                    index === 1 && 'object-[center_35%]',
                  )}
                />
              ))}
            </div>
            <div>
              <p className="text-[0.62rem] font-medium tracking-[0.2em] text-sage uppercase">
                Growing archive
              </p>
              <p className="mt-1 font-display text-[1.3rem] leading-[1.1] font-medium">
                A living classroom.
              </p>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/10 pt-4 text-[0.72rem] text-soft/80">
            {['Plant directory', 'Garden explorer', 'Care library'].map((label) => (
              <li key={label} className="flex items-center gap-2">
                <span aria-hidden className="size-1 rounded-full bg-sage" />
                {label}
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-4 text-[0.6rem] leading-4 tracking-[0.04em] text-soft/45">
        Illustrative botanical imagery · official school photography pending
      </p>
    </motion.aside>
  )
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-3 pt-20 sm:px-5 sm:pt-24">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="hero-frame relative isolate flex overflow-hidden rounded-[1.9rem] bg-deep sm:rounded-[2.4rem]">
          <ImageFrame
            src={IMG.gardenPath}
            alt="Illustrative botanical garden with a curved path framed by flowering plants and greenery"
            priority
            wrapperClassName="absolute inset-0 -z-20 rounded-none"
            imgClassName="scale-[1.01] object-cover transition-transform duration-[2200ms] ease-out"
            style={{ objectPosition: 'center 55%' }}
          />
          <div aria-hidden className="hero-shade absolute inset-0 -z-10" />

          <div className="relative z-10 flex w-full flex-col justify-end px-5 pt-28 pb-5 sm:px-10 sm:pt-32 sm:pb-9 lg:px-14 lg:pb-11 xl:px-16">
            <div className="grid items-end gap-7 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-10">
              <motion.div
                variants={parent}
                initial="hidden"
                animate="visible"
                className="max-w-3xl"
              >
                <motion.div variants={child}>
                  <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[0.63rem] font-medium tracking-[0.18em] text-soft uppercase backdrop-blur-sm sm:text-[0.68rem]">
                    <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                    SMK Negeri 1 Adiwerna · Botanical Encyclopedia
                  </p>
                </motion.div>

                <motion.h1
                  id="hero-heading"
                  variants={child}
                  className="mt-5 font-display text-[clamp(2.65rem,7.2vw,5.95rem)] leading-[0.95] font-medium tracking-[-0.045em] text-white"
                >
                  Discover the{' '}
                  <span className="block">
                    beauty of{' '}
                    <em className="font-medium text-sage italic">nature.</em>
                  </span>
                </motion.h1>

                <motion.p
                  variants={child}
                  className="mt-5 max-w-xl text-[0.96rem] leading-7 text-soft/85 sm:text-[1.05rem] sm:leading-8"
                >
                  Explore the botanical diversity of SMK Negeri 1 Adiwerna. Discover our plant
                  collections, explore garden spaces, and learn how nature grows within our school.
                </motion.p>

                <motion.div variants={child} className="mt-7 flex flex-wrap items-center gap-3">
                  <ButtonLink to="/plants" variant="light" className="group">
                    Explore Plants
                    <ArrowUpRight
                      aria-hidden
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </ButtonLink>
                  <ButtonLink to="/garden" variant="ghost">
                    Discover Our Garden
                    <ArrowRight aria-hidden size={16} />
                  </ButtonLink>
                </motion.div>
              </motion.div>

              <HeroStatsCard stats={HOME_STATS} className="xl:justify-self-end" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

