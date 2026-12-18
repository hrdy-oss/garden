import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import Reveal from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionHeading'
import { PageContainer } from './Containers'

type PageHeaderProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
  children?: ReactNode
  className?: string
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  aside,
  children,
  className = '',
}: PageHeaderProps) {
  return (
    <section className={cn('relative pb-10 pt-28 md:pb-14 md:pt-36 lg:pt-40', className)}>
      <PageContainer>
        <div className="grid gap-7 lg:grid-cols-12 lg:items-start lg:gap-10 xl:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel className="mb-5">{eyebrow}</SectionLabel>
            <h1 className="font-display text-[clamp(2.6rem,5.8vw,5.1rem)] leading-[0.98] font-medium tracking-[-0.045em] text-forest">
              {title}
            </h1>
          </Reveal>
          {(description || aside) && (
            <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9 lg:pb-1.5">
              {description && (
                <div className="max-w-md text-[1.02rem] leading-7 text-muted">{description}</div>
              )}
              {aside && <div className="mt-4">{aside}</div>}
            </Reveal>
          )}
        </div>
        {children && <div className="mt-10 md:mt-12">{children}</div>}
      </PageContainer>
    </section>
  )
}
