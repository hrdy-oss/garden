import { Sprout } from 'lucide-react'
import { useState, type ImgHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type ImageFrameProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'alt' | 'loading' | 'decoding' | 'fetchPriority'
> & {
  src: string
  alt: string
  /** CSS aspect-ratio value such as "4 / 5". Omit when the parent controls height. */
  ratio?: string
  wrapperClassName?: string
  imgClassName?: string
  priority?: boolean
  fallbackLabel?: string
}

export default function ImageFrame({
  src,
  alt,
  ratio,
  wrapperClassName,
  imgClassName,
  priority = false,
  fallbackLabel = 'Botanical image',
  className,
  style,
  ...rest
}: ImageFrameProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={cn('isolate overflow-hidden bg-soft', wrapperClassName)}
      style={{ aspectRatio: ratio }}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex size-full min-h-40 flex-col items-center justify-center gap-2 bg-soft px-4 text-center text-forest"
        >
          <Sprout aria-hidden size={28} className="text-sage" />
          <span className="text-[0.65rem] font-medium tracking-[0.18em] text-muted uppercase">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'size-full object-cover transition-[opacity,transform] duration-700 ease-out',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
          style={{ objectPosition: 'var(--img-focal, center)', ...style }}
          {...rest}
        />
      )}
    </div>
  )
}
