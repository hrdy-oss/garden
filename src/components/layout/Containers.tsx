import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function PageContainer({
  children,
  className = '',
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <div
      id={id}
      className={cn('mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 xl:px-16', className)}
    >
      {children}
    </div>
  )
}

export function SectionContainer({
  children,
  className = '',
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={cn('py-20 md:py-28 lg:py-32', className)}>
      {children}
    </section>
  )
}
