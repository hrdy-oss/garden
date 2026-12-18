import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  Ref,
  SelectHTMLAttributes,
} from 'react'
import { Loader2, Search, Sprout } from 'lucide-react'
import { cn } from '../../lib/utils'
import { buttonStyles } from './Button'

const field =
  'h-12 w-full rounded-full border border-line bg-white px-5 text-sm text-charcoal placeholder:text-muted/80 transition-colors focus:border-forest focus:outline-none'

export const Input = ({ className = '', ...p }: InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cn(field, className)} {...p} />
)

export const SearchInput = ({
  className = '',
  ref,
  ...p
}: InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) => (
  <div className="relative">
    <Search
      aria-hidden
      size={17}
      className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-muted"
    />
    <input ref={ref} type="search" className={cn(field, 'pl-12', className)} {...p} />
  </div>
)

export const Select = ({ className = '', ...p }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cn(field, 'appearance-none pr-10', className)} {...p} />
)

export const IconButton = ({
  label,
  children,
  className = '',
  type = 'button',
  ...p
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-label'> & {
  label: string
  type?: 'button' | 'submit' | 'reset'
}) => (
  <button
    type={type}
    aria-label={label}
    className={cn(
      'grid size-11 shrink-0 place-items-center rounded-full text-deep transition-colors duration-300 hover:bg-soft disabled:pointer-events-none disabled:opacity-35',
      className,
    )}
    {...p}
  >
    {children}
  </button>
)

export const Card = ({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) => (
  <div className={cn('rounded-card border border-line bg-white p-6 shadow-soft md:p-8', className)}>
    {children}
  </div>
)

export const Skeleton = ({ className = '' }: { className?: string }) => (
  <div aria-hidden className={cn('animate-pulse rounded-card bg-soft', className)} />
)

export const Divider = () => <hr className="border-0 border-t border-line" />

export const LoadingState = ({ label = 'Loading…' }: { label?: string }) => (
  <div role="status" className="flex items-center gap-2.5 py-10 text-sm text-muted">
    <Loader2 className="animate-spin" size={18} />
    {label}
  </div>
)

export const EmptyState = ({
  title,
  description,
  action,
  className = '',
}: {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) => (
  <div
    className={cn(
      'flex flex-col items-center rounded-card bg-soft px-6 py-14 text-center md:py-20',
      className,
    )}
  >
    <span className="grid size-14 place-items-center rounded-full bg-white text-forest">
      <Sprout aria-hidden size={26} />
    </span>
    <p className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-forest md:text-3xl">
      {title}
    </p>
    {description && <p className="mt-2.5 max-w-md text-sm leading-6 text-muted">{description}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
)

export { buttonStyles }
