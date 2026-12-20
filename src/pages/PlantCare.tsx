import { ArrowDown, ArrowUpRight, BookOpen, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { PageContainer } from '../components/layout/Containers'
import PageTransition from '../components/layout/PageTransition'
import { ArrowChip, ButtonLink, buttonStyles } from '../components/ui/Button'
import ImageFrame from '../components/ui/ImageFrame'
import Reveal from '../components/ui/Reveal'
import SectionHeading, { SectionLabel } from '../components/ui/SectionHeading'
import { getCollection } from '../content/collections'
import { IMG } from '../content/media'
import { CARE_PRINCIPLES, CARE_TOPICS } from '../content/plantCare'
import { cn } from '../lib/utils'
import { getPublicPlants } from '../services/plants'
import type { Plant } from '../types/content'

export default function PlantCare() {
  const [quickPlants, setQuickPlants] = useState<Plant[]>([])
  useEffect(() => {
    let active = true
    getPublicPlants().then((plants) => { if (active) setQuickPlants(plants.slice(0, 4)) }).catch(() => {})
    return () => { active = false }
  }, [])

  return (
    <PageTransition>
      <section className="pb-14 pt-28 md:pb-20 md:pt-36 lg:pt-40">
        <PageContainer>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <SectionLabel className="mb-5">Perawatan tanaman</SectionLabel>
              <h1 className="font-display text-[clamp(2.6rem,5.6vw,4.9rem)] leading-[0.98] font-medium tracking-[-0.045em] text-forest">
                Merawat itu{' '}
                <em className="font-medium not-italic">memperhatikan.</em>
              </h1>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-8 text-muted">
                Tanaman sehat bukan karena jadwal yang sempurna, tapi karena rajin diamati: cek
                cahaya, raba tanah sebelum menyiram, dan lihat daun baru yang tumbuh.
              </p>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-muted">
                Panduan ini berisi tips dasar. Mulai dari sini, lalu sesuaikan dengan kebutuhan
                tiap tanaman.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#care-topics" className={buttonStyles({ variant: 'primary' })}>
                  Baca panduan
                  <ArrowDown aria-hidden size={16} />
                </a>
                <ButtonLink to="/plants" variant="outline">
                  Lihat daftar tanaman
                  <ArrowUpRight aria-hidden size={16} />
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative">
                <ImageFrame
                  src={IMG.seedlings}
                  alt="Foto ilustrasi bibit hijau yang tumbuh bersama di wadah semai"
                  ratio="5 / 4"
                  priority
                  wrapperClassName="rounded-panel shadow-soft"
                  style={{ objectPosition: 'center 50%' }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-panel bg-[linear-gradient(180deg,transparent_55%,rgba(7,31,22,0.62)_100%)]"
                />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-deep/70 px-4 py-2 text-[0.62rem] font-medium tracking-[0.16em] text-soft/85 uppercase backdrop-blur-md">
                  <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                  Foto ilustrasi
                </span>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      <section
        aria-labelledby="care-principles-heading"
        className="border-y border-line/70 bg-white py-14 md:py-20"
      >
        <PageContainer>
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <SectionLabel className="mb-4">Prinsip perawatan</SectionLabel>
              <h2
                id="care-principles-heading"
                className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.04] font-medium tracking-[-0.035em] text-forest"
              >
                Empat kebiasaan <em className="font-medium not-italic">penting.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted sm:text-right">
              Ingat hal ini sebelum menyiram atau menanam.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4">
            {CARE_PRINCIPLES.map((principle, index) => (
              <Reveal
                key={principle.number}
                delay={index * 0.05}
                className="border-t border-forest/15 pt-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl leading-none font-medium text-gold">
                    {principle.number}
                  </span>
                  <span className="text-[0.58rem] font-medium tracking-[0.18em] text-muted/80 uppercase">
                    Prinsip
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.45rem] leading-[1.1] font-medium tracking-[-0.025em] text-forest">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">{principle.text}</p>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </section>

      <section
        id="care-topics"
        aria-labelledby="care-topics-heading"
        className="scroll-mt-24 py-20 md:py-28 lg:py-32"
      >
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Panduan perawatan"
              title={
                <span id="care-topics-heading">
                  Empat pelajaran dari <em className="font-medium not-italic">taman.</em>
                </span>
              }
              description="Kenali kebutuhan dasar tanaman, lalu amati hasilnya. Setiap panduan berisi penjelasan singkat dan langkah praktis."
              aside={
                <div className="lg:flex lg:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs text-muted">
                    <BookOpen aria-hidden size={14} className="text-forest" />
                    Panduan umum
                  </span>
                </div>
              }
            />
          </Reveal>

          <div className="mt-12 md:mt-16">
            {CARE_TOPICS.map((topic, index) => {
              const reversed = index % 2 === 1
              return (
                <article
                  key={topic.slug}
                  className="grid items-center gap-8 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-14 lg:py-14 lg:first:pt-0"
                >
                  <Reveal className={cn('lg:col-span-6', reversed && 'lg:order-2')}>
                    <div className="group relative overflow-hidden rounded-panel bg-soft shadow-soft">
                      <ImageFrame
                        src={topic.image.src}
                        alt={topic.image.alt}
                        ratio="4 / 3"
                        wrapperClassName="rounded-panel"
                        imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                        style={{ objectPosition: topic.image.focal ?? 'center' }}
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(7,31,22,0.6)_100%)]"
                      />
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-deep/70 px-3.5 py-2 text-[0.6rem] font-medium tracking-[0.16em] text-soft/85 uppercase backdrop-blur-md">
                        Panduan {topic.number} · Ilustrasi
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.06} className={cn('lg:col-span-6', reversed && 'lg:order-1')}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[2.1rem] leading-none font-medium text-gold">
                        {topic.number}
                      </span>
                      <span aria-hidden className="h-px w-8 bg-forest/20" />
                      <span className="text-[0.64rem] font-semibold tracking-[0.2em] text-forest/75 uppercase">
                        {{ light: 'Cahaya', water: 'Air', soil: 'Tanah', maintenance: 'Perawatan' }[topic.slug]}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.04] font-medium tracking-[-0.035em] text-forest">
                      {topic.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-[0.97rem] leading-7 text-muted">
                      {topic.summary}
                    </p>
                    <ul className="mt-6 grid gap-3">
                      {topic.tips.map((tip) => (
                        <li
                          key={tip}
                          className="flex items-start gap-3 text-[0.9rem] leading-6 text-charcoal/85"
                        >
                          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-soft text-forest">
                            <Check aria-hidden size={12} strokeWidth={2.3} />
                          </span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </article>
              )
            })}
          </div>
        </PageContainer>
      </section>

      <section
        aria-labelledby="quick-reference-heading"
        className="border-y border-line/70 bg-white py-16 md:py-24"
      >
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionLabel className="mb-5">Contoh tanaman</SectionLabel>
              <h2
                id="quick-reference-heading"
                className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] font-medium tracking-[-0.035em] text-forest"
              >
                Beda tanaman, <em className="font-medium not-italic">beda kebutuhan.</em>
              </h2>
              <p className="mt-4 max-w-md text-[0.96rem] leading-7 text-muted">
                Panduan di atas bukan jadwal pasti. Setiap tanaman punya kebutuhan cahaya, air,
                dan tanah sendiri. Lihat contohnya di sini.
              </p>
              <div className="mt-7">
                <ButtonLink to="/plants" variant="outline">
                  Lihat daftar tanaman
                  <ArrowUpRight aria-hidden size={16} />
                </ButtonLink>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {quickPlants.length === 0 && <p className="self-center rounded-2xl border border-line bg-white p-5 text-sm leading-6 text-muted">Belum ada tanaman yang ditambahkan admin.</p>}
              {quickPlants.map((plant, index) => (
                <Reveal key={plant.slug} delay={index * 0.05} className="h-full">
                  <Link
                    to={`/plants/${plant.slug}`}
                    className="group flex h-full items-center gap-3.5 rounded-card border border-line bg-warm p-3 transition-all duration-300 hover:border-forest/20 hover:bg-white hover:shadow-soft sm:p-3.5"
                  >
                    <div className="relative size-[4.25rem] shrink-0 overflow-hidden rounded-2xl bg-soft sm:size-20">
                      <ImageFrame
                        src={plant.image.src}
                        alt={plant.image.alt}
                        wrapperClassName="absolute inset-0"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                        style={{ objectPosition: plant.image.focal ?? 'center' }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.56rem] font-medium tracking-[0.16em] text-muted uppercase">
                        {getCollection(plant.category)?.shortName ?? plant.category}
                      </p>
                      <h3 className="mt-1 truncate font-display text-[1.2rem] leading-tight font-medium tracking-[-0.02em] text-forest">
                        {plant.name}
                      </h3>
                      <p className="mt-0.5 truncate font-display text-[0.82rem] leading-snug text-muted italic">
                        {plant.scientificName}
                      </p>
                    </div>
                    <ArrowChip tone="light" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="care-cta-heading" className="py-16 md:py-24">
        <PageContainer>
          <Reveal>
            <div className="relative overflow-hidden rounded-panel bg-forest px-6 py-10 text-warm shadow-soft sm:px-10 md:px-14 md:py-14">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-sage/15 blur-3xl"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                <div className="max-w-2xl">
                  <SectionLabel tone="light">Terus belajar</SectionLabel>
                  <h2
                    id="care-cta-heading"
                    className="mt-4 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.035em] text-white"
                  >
                    Ayo langsung{' '}
                    <em className="font-medium text-sage not-italic">praktik.</em>
                  </h2>
                  <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-soft/75">
                    Kenali tanaman satu per satu, atau lihat galeri foto daun, bunga, dan detail
                    taman.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink to="/plants" variant="light">
                    Lihat tanaman
                    <ArrowUpRight aria-hidden size={16} />
                  </ButtonLink>
                  <ButtonLink to="/gallery" variant="ghost">
                    Buka galeri
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </section>
    </PageTransition>
  )
}
