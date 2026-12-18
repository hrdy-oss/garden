import { ArrowRight } from 'lucide-react'
import { IMG } from '../../content/media'
import { SITE } from '../../content/site'
import { ButtonLink } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'
import Reveal from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionHeading'
import { PageContainer } from '../layout/Containers'

const aboutFacts = [
  { label: 'Plants', detail: 'Profiles, names and care notes' },
  { label: 'Garden', detail: 'Spaces mapped to real plots' },
  { label: 'Learning', detail: 'Field notes for curious minds' },
]

export default function AboutIntro() {
  return (
    <section aria-labelledby="about-heading" className="bg-warm py-20 md:py-28 lg:py-32">
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative isolate lg:col-span-5">
            <span
              aria-hidden
              className="absolute -top-4 -left-4 -z-10 hidden h-44 w-44 rounded-card bg-soft lg:block"
            />
            <div className="relative">
              <ImageFrame
                src={IMG.greenhouseLeaves}
                alt="Illustrative photo of layered tropical leaves inside a glasshouse"
                ratio="4 / 5"
                wrapperClassName="group rounded-card shadow-soft"
                imgClassName="transition-transform duration-[1600ms] ease-out group-hover:scale-[1.035]"
                style={{ objectPosition: 'center 52%' }}
              />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-[1.35rem] border border-white/15 bg-deep/85 p-4 text-warm backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                <div>
                  <p className="text-[0.6rem] font-medium tracking-[0.2em] text-sage uppercase">
                    Field note · 01
                  </p>
                  <p className="mt-1.5 font-display text-xl leading-tight font-medium">
                    A living encyclopedia.
                  </p>
                </div>
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.58rem] tracking-[0.12em] text-soft/75 uppercase">
                  Illustrative
                </span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4 text-[0.68rem] tracking-[0.04em] text-muted">
              <span>Botanical learning · {SITE.school}</span>
              <span className="shrink-0 tabular-nums">01 / 04</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <SectionLabel className="mb-5">About GreenSpace</SectionLabel>
            <h2
              id="about-heading"
              className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-forest"
            >
              Growing knowledge
              <span className="block">
                <em className="font-medium text-forest/75 italic">through nature.</em>
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-[1rem] leading-8 text-muted">
              GreenSpace is a digital botanical encyclopedia that documents the plants and garden
              spaces of SMK Negeri 1 Adiwerna. It brings botanical knowledge closer to students
              through exploration, photography, and educational information.
            </p>

            <dl className="mt-8 grid gap-5 border-y border-line py-6 sm:grid-cols-3 sm:gap-4">
              {aboutFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.64rem] font-semibold tracking-[0.18em] text-forest uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-[0.82rem] leading-5 text-muted">{fact.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
              <ButtonLink to="/about" variant="primary">
                Discover our story
                <ArrowRight aria-hidden size={16} />
              </ButtonLink>
              <div className="border-l border-line pl-5 text-xs leading-5 text-muted">
                <span className="block font-semibold tracking-[0.08em] text-forest uppercase">
                  {SITE.school}
                </span>
                Adiwerna, Central Java
              </div>
            </div>
          </Reveal>
        </div>
      </PageContainer>
    </section>
  )
}
