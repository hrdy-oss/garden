import { ArrowUpRight, BookOpen, Compass, Map } from 'lucide-react'
import { PageContainer } from '../components/layout/Containers'
import PageHeader from '../components/layout/PageHeader'
import PageTransition from '../components/layout/PageTransition'
import { ButtonLink } from '../components/ui/Button'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import SectionHeading, { SectionLabel } from '../components/ui/SectionHeading'
import { IMG } from '../content/media'

const pillars = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Make botany approachable',
    text: 'Clear plant profiles connect common names, scientific names, families and practical care notes in one calm, readable place.',
  },
  {
    number: '02',
    icon: Map,
    title: 'Map the garden honestly',
    text: 'The garden explorer will show real plots and plantings only when verified school records and an official layout are available.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Share what the school grows',
    text: 'GreenSpace is building a living record of the school garden and the curiosity it inspires — with official images and records added as they are verified.',
  },
]

const statusNotes = [
  { label: 'Project stage', value: 'Phase 1 · Public preview' },
  { label: 'Frontend experience', value: 'In development' },
  { label: 'Official records & imagery', value: 'Pending verification' },
]

const schoolDetails = [
  { label: 'School', value: 'SMK Negeri 1 Adiwerna' },
  { label: 'Location', value: 'Adiwerna, Central Java, Indonesia' },
  { label: 'Project', value: 'GreenSpace — botanical encyclopedia & garden explorer' },
  { label: 'Current stage', value: 'Phase 1 public preview' },
]

export default function About() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="About GreenSpace"
        title={
          <>
            A closer look at the{' '}
            <em className="font-medium not-italic">living world around us.</em>
          </>
        }
        description="GreenSpace is a digital botanical encyclopedia and garden explorer for SMK Negeri 1 Adiwerna — a place to learn the names, needs and stories of the plants that share our school grounds."
        aside={
          <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2 font-semibold text-forest">
              <span aria-hidden className="size-1.5 rounded-full bg-gold" />
              Public preview
            </span>
            <span className="text-muted/70">·</span>
            <span>Phase 1 interface</span>
          </div>
        }
      />

      <section aria-labelledby="about-purpose-heading" className="pb-16 md:pb-24">
        <PageContainer>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <ImageFrame
                  src={IMG.gardenPath}
                  alt="Illustrative photo of a garden path bordered by green plants"
                  ratio="4 / 5"
                  priority
                  wrapperClassName="rounded-panel shadow-soft"
                  style={{ objectPosition: 'center 50%' }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-panel bg-[linear-gradient(180deg,transparent_62%,rgba(7,31,22,0.52)_100%)]"
                />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-deep/70 px-4 py-2 text-[0.62rem] font-medium tracking-[0.16em] text-soft/85 uppercase backdrop-blur-md">
                  <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                  Illustrative botanical image
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <SectionLabel className="mb-5">Why GreenSpace</SectionLabel>
              <h2
                id="about-purpose-heading"
                className="font-display text-[clamp(2.15rem,3.8vw,3.4rem)] leading-[1.03] font-medium tracking-[-0.04em] text-forest"
              >
                A school garden is a{' '}
                <em className="font-medium not-italic">classroom without walls.</em>
              </h2>
              <p className="mt-5 max-w-xl text-[0.98rem] leading-7 text-muted">
                GreenSpace is a digital botanical encyclopedia and garden explorer created for SMK
                Negeri 1 Adiwerna. Its purpose is simple: make the plants and garden spaces around
                the school easier to notice, name and understand.
              </p>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-7 text-muted">
                The project brings plant profiles, care notes and a visual gallery into one calm,
                accessible space. It is being built in phases, so the public experience can grow
                alongside the real school garden rather than ahead of it.
              </p>

              <dl className="mt-8 border-t border-line">
                {statusNotes.map((note) => (
                  <div
                    key={note.label}
                    className="flex flex-col gap-1 border-b border-line py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <dt className="text-[0.68rem] font-medium tracking-[0.14em] text-muted uppercase">
                      {note.label}
                    </dt>
                    <dd className="text-sm font-medium text-forest">{note.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      <section
        aria-labelledby="about-pillars-heading"
        className="border-y border-line/70 bg-white py-16 md:py-24"
      >
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="What we're cultivating"
              title={
                <span id="about-pillars-heading">
                  Three goals guide the <em className="font-medium not-italic">project.</em>
                </span>
              }
              description="GreenSpace is more than a plant list. Each part of the site is being shaped around three simple aims."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <Reveal key={pillar.number} delay={index * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-card border border-line bg-warm p-6 transition-colors duration-300 hover:border-forest/20 md:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-full bg-soft text-forest">
                        <Icon aria-hidden size={19} strokeWidth={1.8} />
                      </span>
                      <span className="font-display text-2xl leading-none font-medium text-gold">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[1.65rem] leading-[1.1] font-medium tracking-[-0.03em] text-forest">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{pillar.text}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="about-school-heading" className="py-16 md:py-24">
        <PageContainer>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <ImageFrame
                  src={IMG.greenhouseLeaves}
                  alt="Illustrative photo of dense tropical foliage reaching toward the light"
                  ratio="4 / 5"
                  wrapperClassName="rounded-panel shadow-soft"
                  style={{ objectPosition: 'center 50%' }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-panel bg-[linear-gradient(180deg,rgba(7,31,22,0.05)_30%,rgba(7,31,22,0.6)_100%)]"
                />
                <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-deep/65 px-3.5 py-2 text-[0.6rem] font-medium tracking-[0.16em] text-soft/85 uppercase backdrop-blur-md">
                  Illustrative botanical photo
                </span>
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-deep/70 p-5 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-6">
                  <p className="text-[0.6rem] font-medium tracking-[0.18em] text-sage/80 uppercase">
                    A field note
                  </p>
                  <p className="mt-2 font-display text-[1.45rem] leading-[1.12] font-medium tracking-[-0.025em] text-white sm:text-[1.65rem]">
                    Every plant has a name. Every name opens a story.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <SectionLabel className="mb-5">The school behind the project</SectionLabel>
              <h2
                id="about-school-heading"
                className="font-display text-[clamp(2.15rem,3.8vw,3.4rem)] leading-[1.03] font-medium tracking-[-0.04em] text-forest"
              >
                Rooted at <em className="font-medium not-italic">SMK Negeri 1 Adiwerna.</em>
              </h2>
              <p className="mt-5 max-w-2xl text-[0.98rem] leading-7 text-muted">
                GreenSpace is a school garden project for SMK Negeri 1 Adiwerna, a vocational high
                school in Adiwerna, Central Java, Indonesia. It is designed to help students and
                visitors explore the botanical life of the school grounds and learn how to care
                for it well.
              </p>
              <p className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-muted">
                This public preview focuses on the botanical encyclopedia experience. Official
                school statistics, verified garden plot records, school photography and student
                accounts will be connected only after they are confirmed.
              </p>

              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {schoolDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-2xl border border-line bg-white px-5 py-4"
                  >
                    <dt className="text-[0.6rem] font-medium tracking-[0.16em] text-muted uppercase">
                      {detail.label}
                    </dt>
                    <dd className="mt-2 font-display text-[1.15rem] leading-snug font-medium tracking-[-0.015em] text-forest">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="about-cta-heading" className="pb-20 md:pb-28 lg:pb-32">
        <PageContainer>
          <Reveal>
            <div className="relative overflow-hidden rounded-panel bg-deep shadow-float">
              <ImageFrame
                src={IMG.forestLight}
                alt="Illustrative photo of sunlight filtering through tall green trees"
                wrapperClassName="absolute inset-0"
                imgClassName="scale-105"
                style={{ objectPosition: 'center 50%' }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(7,31,22,0.94)_0%,rgba(7,31,22,0.74)_48%,rgba(7,31,22,0.32)_100%)]"
              />
              <div className="relative max-w-3xl px-6 py-14 text-warm sm:px-10 md:px-14 md:py-20 lg:px-16">
                <SectionLabel tone="light">Explore GreenSpace</SectionLabel>
                <h2
                  id="about-cta-heading"
                  className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.0] font-medium tracking-[-0.04em] text-white"
                >
                  Come see what&apos;s{' '}
                  <em className="font-medium text-sage not-italic">growing.</em>
                </h2>
                <p className="mt-5 max-w-xl text-[0.97rem] leading-7 text-soft/80">
                  Start with the plant directory, read a care field guide, or wander through the
                  gallery. There is always another leaf to notice.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink to="/plants" variant="light">
                    Explore plants
                    <ArrowUpRight aria-hidden size={16} />
                  </ButtonLink>
                  <ButtonLink to="/gallery" variant="ghost">
                    Visit the gallery
                  </ButtonLink>
                </div>
              </div>
              <p className="absolute right-5 bottom-4 hidden text-[0.6rem] tracking-[0.08em] text-soft/50 sm:block">
                Illustrative botanical stock
              </p>
            </div>
          </Reveal>
        </PageContainer>
      </section>
    </PageTransition>
  )
}
