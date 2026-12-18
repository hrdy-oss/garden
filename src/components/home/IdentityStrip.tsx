import { Leaf } from 'lucide-react'
import { IDENTITY_STRIP } from '../../content/site'
import { cn } from '../../lib/utils'
import { PageContainer } from '../layout/Containers'

export default function IdentityStrip() {
  return (
    <section aria-label="GreenSpace school identity" className="bg-warm">
      <PageContainer className="pt-7 pb-2 sm:pt-9">
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory overflow-x-auto border-y border-line px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {IDENTITY_STRIP.map((item, index) => (
            <div
              key={item.primary}
              className={cn(
                'flex min-h-[5.5rem] min-w-[60%] shrink-0 snap-start flex-col items-center justify-center border-line px-5 py-5 text-center sm:min-w-[36%] lg:min-w-0 lg:border-l lg:px-4 xl:px-6',
                index === 0 && 'lg:border-l-0',
              )}
            >
              {item.style === 'brand' ? (
                <span className="inline-flex items-center gap-2 font-display text-[1.45rem] leading-none font-semibold tracking-[-0.035em] text-forest">
                  <span className="grid size-7 place-items-center rounded-full bg-forest text-warm">
                    <Leaf aria-hidden size={13} strokeWidth={2.2} />
                  </span>
                  {item.primary}
                </span>
              ) : (
                <span
                  className={cn(
                    'leading-tight text-forest/75',
                    item.style === 'school' &&
                      'text-[0.72rem] font-semibold tracking-[0.15em] uppercase',
                    item.style === 'serif' && 'font-display text-[1.22rem] italic',
                    item.style === 'caps' &&
                      'text-[0.7rem] font-medium tracking-[0.16em] uppercase',
                  )}
                >
                  {item.primary}
                </span>
              )}
              <span className="mt-2 text-[0.64rem] tracking-[0.06em] text-muted/80">
                {item.secondary}
              </span>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
