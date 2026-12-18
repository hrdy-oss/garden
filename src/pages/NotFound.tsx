import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/ui/Reveal'
import { PageContainer } from '../components/layout/Containers'
import PageTransition from '../components/layout/PageTransition'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="relative flex min-h-[42rem] items-center overflow-hidden py-28 md:min-h-[48rem] md:py-36">
        <PageContainer>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="flex items-center gap-2.5 text-[0.68rem] font-medium tracking-[0.2em] text-forest/80 uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-forest" />
                Error 404
              </p>
              <p
                aria-hidden
                className="mt-6 font-display text-[clamp(5.5rem,14vw,11.5rem)] leading-[0.8] font-medium tracking-[-0.06em] text-forest"
              >
                404
              </p>
              <h1 className="mt-7 max-w-xl font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.03] font-medium tracking-[-0.04em] text-forest">
                This path hasn&apos;t <em className="font-medium italic">grown yet.</em>
              </h1>
              <p className="mt-5 max-w-lg text-[0.98rem] leading-7 text-muted">
                The page you were looking for may have moved, or the address may be incomplete.
                Let&apos;s guide you back to something green.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 text-sm font-medium text-warm transition-colors hover:bg-deep"
                >
                  <ArrowLeft aria-hidden size={16} />
                  Back to home
                </Link>
                <Link
                  to="/plants"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-forest/20 px-6 text-sm font-medium text-deep transition-colors hover:bg-soft"
                >
                  Explore plants
                  <ArrowUpRight aria-hidden size={16} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="hidden lg:col-span-5 lg:block">
              <div className="garden-plot-pattern relative aspect-square overflow-hidden rounded-panel">
                <svg
                  aria-hidden
                  viewBox="0 0 400 400"
                  fill="none"
                  className="absolute inset-0 size-full text-sage/25"
                >
                  <circle cx="200" cy="200" r="138" stroke="currentColor" strokeWidth="1" />
                  <circle
                    cx="200"
                    cy="200"
                    r="98"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 8"
                  />
                  <path
                    d="M96 270C150 190 202 292 252 208C282 160 316 148 344 116"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeDasharray="5 8"
                    strokeLinecap="round"
                  />
                  <circle cx="96" cy="270" r="6" fill="currentColor" />
                  <circle cx="252" cy="208" r="5" fill="currentColor" />
                  <circle cx="344" cy="116" r="6" fill="currentColor" />
                </svg>
                <div className="absolute inset-x-6 bottom-6 rounded-[1.35rem] border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                  <p className="text-[0.6rem] font-medium tracking-[0.2em] text-sage uppercase">
                    Off the garden path
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight font-medium text-warm">
                    Every detour is a chance to notice something new.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>
    </PageTransition>
  )
}
