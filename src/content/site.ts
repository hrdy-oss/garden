import type { GardenLocation, GardenSpotlightData, HomeStats } from '../types/content'

export const SITE = {
  name: 'GreenSpace',
  school: 'SMK Negeri 1 Adiwerna',
  tagline: 'Ensiklopedia taman hijau kelas XI TKJ 2.',
  description:
    'GreenSpace adalah ensiklopedia digital tentang taman hijau kelas XI TKJ 2 di SMK Negeri 1 Adiwerna.',
} as const

/**
 * Keep null until real values can be read from the application backend.
 * HeroStatsCard renders an editorial fallback while these are unavailable.
 */
export const HOME_STATS: HomeStats | null = null

/**
 * Keep null until a verified school plot record and photo are available.
 * GardenSpotlight renders its held-space composition while this is null.
 */
export const GARDEN_SPOTLIGHT: GardenSpotlightData | null = null

/**
 * Keep null until the school confirms the garden address and Google Maps links.
 * GardenLocationMap renders a pending state while this is null.
 */
export const GARDEN_LOCATION: GardenLocation | null = {
  placeName: 'SMK Negeri 1 Adiwerna',
  addressLines: ['Depan Bengkel TKJ 4'],
  mapsUrl: 'https://maps.app.goo.gl/4cVPdCiJZkRWaUNeA',          // link Share biasa
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d359.051147795926!2d109.12521954125124!3d-6.92161273060719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1797672105782!5m2!1sid!2sid', // Share → Embed a map → src iframe
  verifiedAt: '2026-12-19',
  sourceNote: 'Dikonfirmasi oleh pihak sekolah',

}

export const IDENTITY_STRIP = [
  { primary: 'GreenSpace', secondary: 'Ensiklopedia tanaman', style: 'brand' },
  { primary: 'SMK Negeri 1 Adiwerna', secondary: 'Adiwerna, Jawa Tengah', style: 'school' },
  { primary: 'Kelas XI TKJ 2', secondary: 'Pengelola taman', style: 'serif' },
  { primary: 'Taman Kelas', secondary: 'Depan Bengkel TKJ 4', style: 'caps' },
  { primary: 'Belajar dari Alam', secondary: 'Peduli lingkungan', style: 'serif' },
] as const
