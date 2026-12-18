import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type BadgeProps = {
  children: ReactNode
  className?: string
  tone?: 'soft' | 'light' | 'dark' | 'outline'
}

const tones = {
  soft: 'bg-soft text-forest',
  light: 'bg-warm/95 text-forest shadow-soft',
  dark: 'bg-deep/80 text-warm ring-1 ring-white/15',
  outline: 'border border-forest/15 bg-transparent text-forest',
}

export default function Badge({ children, className = '', tone = 'soft' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[0.66rem] font-medium tracking-[0.16em] uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
