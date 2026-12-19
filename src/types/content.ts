export type CategorySlug =
  | 'ornamental'
  | 'flowering'
  | 'medicinal'
  | 'fruit'
  | 'shade-trees'
  | 'other'

export type GalleryCategory = 'foliage' | 'flowers' | 'trees' | 'details'

export type MediaImage = {
  src: string
  alt: string
  /** CSS object-position value, e.g. "center 35%". */
  focal?: string
  /** True while the image is temporary botanical stock, not official school documentation. */
  illustrative: boolean
}

export type Collection = {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
  image: MediaImage
}

export type PlantCareInfo = {
  light: string
  water: string
  soil: string
  maintenance: string
}

export type Plant = {
  slug: string
  name: string
  scientificName: string
  family: string
  origin: string
  category: CategorySlug
  shortDescription: string
  description: string
  image: MediaImage
  benefits: string[]
  care: PlantCareInfo
  featured?: boolean
}

export type CareTopic = {
  slug: 'light' | 'water' | 'soil' | 'maintenance'
  number: string
  title: string
  italicWord: string
  summary: string
  image: MediaImage
  tips: string[]
}

export type GalleryImage = {
  id: string
  title: string
  caption: string
  category: GalleryCategory
  ratio: 'portrait' | 'landscape' | 'square'
  image: MediaImage
}

/** Populate from verified school statistics when a public statistics endpoint exists. */
export type HomeStats = {
  totalPlants: number
  totalPlots: number
  featuredCollection: string
}

/** Populate only from a verified school plot record. */
export type GardenSpotlightData = {
  plotName: string
  plotCode: string
  description: string
  image: MediaImage
  plants: Array<{ name: string; scientificName: string }>
}

/** Populate only from an address and Google Maps links confirmed by the school. */
export type GardenLocation = {
  placeName: string
  addressLines: string[]
  /** Full Google Maps link used by "Open in Google Maps". */
  mapsUrl: string
  /** iframe src from Google Maps → Share → Embed a map (https://www.google.com/maps/embed?...). */
  embedUrl: string
  directionsUrl?: string
  coordinates?: { lat: number; lng: number }
  /** ISO date, e.g. "2026-12-19". */
  verifiedAt: string
  sourceNote?: string
}
