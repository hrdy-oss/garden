import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COLLECTIONS } from '../../content/collections'
import { SITE } from '../../content/site'
import { NAV_ITEMS } from '../../lib/nav'
import { BrandLogo } from './Navbar'
import { PageContainer } from './Containers'

const footerLink =
  'inline-flex items-center gap-1.5 text-sm text-sage transition-colors duration-200 hover:text-warm'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-deep text-warm">
      <PageContainer className="pt-16 pb-7 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BrandLogo tone="light" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-7 text-sage">
              A living botanical encyclopedia for SMK Negeri 1 Adiwerna — documenting plants,
              garden spaces and the knowledge that grows between them.
            </p>
            <div className="mt-7 flex items-start gap-2.5 text-sm text-soft/80">
              <MapPin aria-hidden size={17} className="mt-0.5 shrink-0 text-sage" />
              <div>
                <p className="font-medium text-soft">{SITE.school}</p>
                <p className="mt-0.5 text-xs text-sage">Adiwerna, Central Java · Indonesia</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="text-[0.66rem] font-medium tracking-[0.2em] text-sage/70 uppercase">
              Explore
            </p>
            <nav aria-label="Footer" className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-1">
              {NAV_ITEMS.map((item) => (
                <Link key={item.to} to={item.to} className={footerLink}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.66rem] font-medium tracking-[0.2em] text-sage/70 uppercase">
              Living collections
            </p>
            <nav aria-label="Plant collections" className="mt-5 grid gap-3">
              {COLLECTIONS.slice(0, 5).map((collection) => (
                <Link
                  key={collection.slug}
                  to={`/plants?category=${collection.slug}`}
                  className="group inline-flex items-center justify-between gap-3 text-sm text-sage transition-colors duration-200 hover:text-warm"
                >
                  {collection.name}
                  <ArrowUpRight
                    aria-hidden
                    size={14}
                    className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              ))}
              <Link to="/plants" className="text-sm font-medium text-soft hover:text-warm">
                View all plants →
              </Link>
            </nav>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-16 hidden cursor-default leading-[0.72] font-display text-[clamp(4.5rem,15.5vw,13rem)] font-medium tracking-[-0.065em] whitespace-nowrap text-white/[0.05] select-none md:block"
        >
          GreenSpace
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-5 text-sage/75 md:flex-row md:items-start md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name} · {SITE.school}
          </p>
          <p className="max-w-md md:text-right">
            Photography is illustrative botanical stock until official school imagery is published.
          </p>
        </div>
      </PageContainer>
    </footer>
  )
}
