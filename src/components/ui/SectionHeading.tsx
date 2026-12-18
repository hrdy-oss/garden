import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function SectionLabel({
  children,
  className = '',
  tone = 'forest',
}: {
  children: ReactNode
  className?: string
  tone?: 'forest' | 'light'
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-2.5 text-[0.68rem] font-medium tracking-[0.2em] uppercase',
        tone === 'light' ? 'text-soft/75' : 'text-forest/80',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn('size-1.5 rounded-full', tone === 'light' ? 'bg-sage' : 'bg-forest')}
      />
      {children}
    </p>
  )
}

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
  className?: string
  titleClassName?: string
  align?: 'split' | 'stack'
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
  className = '',
  titleClassName = '',
  align = 'split',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10',
        align === 'stack' && 'lg:grid-cols-1',
        className,
      )}
    >
      <div className={cn(align === 'split' ? 'lg:col-span-7' : '')}>
        {eyebrow && <SectionLabel className="mb-5">{eyebrow}</SectionLabel>}
        <h2
          className={cn(
            'font-display text-[clamp(2.15rem,4.4vw,3.85rem)] leading-[1.02] font-medium tracking-[-0.035em] text-forest',
            titleClassName,
          )}
        >
          {title}
        </h2>
      </div>
      {(description || aside) && (
        <div
          className={cn(
            'flex flex-col gap-5 lg:pb-1',
            align === 'split' && 'lg:col-span-4 lg:col-start-9',
          )}
        >
          {description && (
            <div className="max-w-md text-[0.98rem] leading-7 text-muted lg:ml-auto">
              {description}
            </div>
          )}
          {aside}
        </div>
      )}
    </div>
  )
}
