import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'light' | 'outline' | 'ghost' | 'inverse'
export type ButtonSize = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-forest text-warm shadow-soft hover:bg-deep hover:shadow-float',
  light: 'bg-warm text-deep shadow-soft hover:bg-white',
  outline:
    'border border-forest/20 bg-transparent text-deep hover:border-forest/40 hover:bg-soft',
  ghost: 'border border-white/25 text-warm hover:border-white/50 hover:bg-white/10',
  inverse: 'bg-white text-deep hover:bg-soft',
}

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-12 px-6 text-sm',
  sm: 'min-h-10 px-5 text-sm',
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}) {
  return cn(base, variants[variant], sizes[size], className)
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...rest} />
}

type ButtonLinkProps = LinkProps & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: ButtonLinkProps) {
  return <Link className={buttonStyles({ variant, size, className })} {...rest} />
}

export function ArrowChip({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300',
        tone === 'dark'
          ? 'border border-white/25 bg-white/10 text-white group-hover:bg-warm group-hover:text-deep'
          : 'border border-deep/10 bg-soft text-deep group-hover:bg-forest group-hover:text-warm',
        className,
      )}
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M4 12L12 4M12 4H5.5M12 4V10.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
