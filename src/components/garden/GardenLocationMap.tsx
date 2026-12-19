import { Check, Copy, MapPin, Navigation, ExternalLink, Map as MapIcon } from 'lucide-react'
import { useState } from 'react'
import { buttonStyles } from '../ui/Button'
import type { GardenLocation } from '../../types/content'

const MAPS_HOSTS = ['www.google.com', 'google.com', 'maps.google.com', 'maps.app.goo.gl', 'goo.gl']

/** https + a known Google Maps host; embeds must also be a /maps path on google.com. */
export function isGoogleMapsUrl(value: string | undefined, embed = false): value is string {
  if (!value) return false
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || !MAPS_HOSTS.includes(url.hostname)) return false
    if (url.hostname === 'goo.gl' && !url.pathname.startsWith('/maps')) return false
    if (!embed) return true
    return url.hostname.endsWith('google.com') && url.pathname.startsWith('/maps')
  } catch {
    return false
  }
}

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function GardenLocationMap({ location }: { location: GardenLocation | null }) {
  const [copyStatus, setCopyStatus] = useState('')

  const mapsUrl = location && isGoogleMapsUrl(location.mapsUrl) ? location.mapsUrl : null

  if (!location || !mapsUrl) {
    return (
      <div className="rounded-[1.4rem] border border-dashed border-sage/30 bg-deep/25 px-5 py-8 text-center sm:px-7 sm:py-10">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-white/10 text-sage">
          <MapIcon aria-hidden size={25} strokeWidth={1.6} />
        </span>
        <p className="mt-5 font-display text-[1.75rem] leading-[1.08] font-medium tracking-[-0.03em] text-white">
          Garden location awaiting verification.
        </p>
        <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-soft/65">
          The school has not published a verified garden address yet.
        </p>
      </div>
    )
  }

  const embedUrl = isGoogleMapsUrl(location.embedUrl, true) ? location.embedUrl : null
  const directionsUrl = isGoogleMapsUrl(location.directionsUrl) ? location.directionsUrl : null
  const addressText = [location.placeName, ...location.addressLines].join(', ')

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(addressText)
      setCopyStatus('Address copied.')
    } catch {
      setCopyStatus('Copy is unavailable here. Select the address above to copy it manually.')
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {embedUrl && (
        <div className="lg:order-first">
          <div className="aspect-[16/10] overflow-hidden rounded-[1.4rem] border border-white/12 bg-deep/40">
            <iframe
              src={embedUrl}
              title={`Google Maps location of ${location.placeName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
            />
          </div>
          <p className="mt-2 text-[0.7rem] leading-5 text-soft/60">
            Map not loading?{' '}
            <a href={mapsUrl} {...external} className="underline underline-offset-2 hover:text-white">
              Open the location in Google Maps.
            </a>
          </p>
        </div>
      )}

      <div className="order-first lg:order-none">
        <p className="inline-flex items-center gap-2 text-[0.6rem] font-medium tracking-[0.18em] text-sage uppercase">
          <MapPin aria-hidden size={13} />
          Garden location
        </p>
        <address className="mt-2 break-words not-italic">
          <span className="block font-display text-[1.45rem] leading-tight font-medium text-white">
            {location.placeName}
          </span>
          {location.addressLines.map((line) => (
            <span key={line} className="mt-1 block text-sm leading-6 text-soft/80">
              {line}
            </span>
          ))}
        </address>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <a href={mapsUrl} {...external} className={buttonStyles({ variant: 'light', size: 'sm' })}>
            Open in Google Maps
            <ExternalLink aria-hidden size={15} />
          </a>
          {directionsUrl && (
            <a
              href={directionsUrl}
              {...external}
              className={buttonStyles({ variant: 'ghost', size: 'sm' })}
            >
              Get directions
              <Navigation aria-hidden size={15} />
            </a>
          )}
          <button
            type="button"
            onClick={copyAddress}
            className={buttonStyles({ variant: 'ghost', size: 'sm' })}
          >
            Copy address
            {copyStatus === 'Address copied.' ? (
              <Check aria-hidden size={15} />
            ) : (
              <Copy aria-hidden size={15} />
            )}
          </button>
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-xs text-sage">
          {copyStatus}
        </p>

        <p className="mt-1 text-xs leading-5 text-soft/65">
          <span className="font-semibold text-sage">Verified location</span> ·{' '}
          <time dateTime={location.verifiedAt}>{location.verifiedAt}</time>
          {location.sourceNote && <> · {location.sourceNote}</>}
        </p>
      </div>
    </div>
  )
}
