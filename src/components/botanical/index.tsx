import { Star } from 'lucide-react'
import type { ImgHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'
import Badge from '../ui/Badge'
import ImageFrame from '../ui/ImageFrame'
import SectionHeading, { SectionLabel } from '../ui/SectionHeading'

export const BotanicalImage = ({
  alt,
  ratio = '4 / 5',
  className = '',
  wrapperClassName = '',
  priority = false,
  ...p
}: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'loading' | 'decoding'> & {
  src: string
  alt: string
  ratio?: string
  wrapperClassName?: string
  priority?: boolean
}) => (
  <ImageFrame
    alt={alt}
    ratio={ratio}
    priority={priority}
    wrapperClassName={cn('rounded-card', className, wrapperClassName)}
    {...p}
  />
)

export const PlantCategoryBadge = ({
  name,
  tone = 'soft',
  className,
}: {
  name: string
  tone?: 'soft' | 'light' | 'dark' | 'outline'
  className?: string
}) => (
  <Badge tone={tone} className={className}>
    {name}
  </Badge>
)

export const RatingStars = ({
  value,
  max = 5,
  size = 16,
  className = '',
}: {
  value: number
  max?: number
  size?: number
  className?: string
}) => (
  <span
    role="img"
    aria-label={value > 0 ? `${value} out of ${max} stars` : 'Not yet rated'}
    className={cn('inline-flex gap-1', className)}
  >
    {Array.from({ length: max }, (_, i) => (
      <Star
        key={i}
        aria-hidden
        size={size}
        strokeWidth={1.5}
        className={i < Math.round(value) ? 'fill-gold text-gold' : 'text-sage'}
      />
    ))}
  </span>
)

export const BotanicalSectionHeading = ({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  className?: string
}) => (
  <SectionHeading
    eyebrow={eyebrow}
    title={title}
    description={description}
    className={className}
  />
)

export { SectionLabel }
