import type { GardenSpotlightData, HomeStats } from '../types/content'

export const SITE = {
  name: 'GreenSpace',
  school: 'SMK Negeri 1 Adiwerna',
  tagline: 'A living encyclopedia of our school garden.',
  description:
    'GreenSpace is a digital botanical encyclopedia that documents the plants and garden spaces of SMK Negeri 1 Adiwerna.',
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

export const IDENTITY_STRIP = [
  { primary: 'GreenSpace', secondary: 'Botanical encyclopedia', style: 'brand' },
  { primary: 'SMK Negeri 1 Adiwerna', secondary: 'Adiwerna, Central Java', style: 'school' },
  { primary: 'Botanical Education', secondary: 'Learning from living things', style: 'serif' },
  { primary: 'School Garden Project', secondary: 'Places to explore', style: 'caps' },
  { primary: 'Environmental Learning', secondary: 'Curiosity for nature', style: 'serif' },
] as const
