import type { GalleryCategory } from '../types/content'

export const GALLERY_FILTERS: Array<{ slug: GalleryCategory | 'all'; label: string }> = [
  { slug: 'all', label: 'Semua' },
  { slug: 'foliage', label: 'Daun' },
  { slug: 'flowers', label: 'Bunga' },
  { slug: 'trees', label: 'Pohon' },
  { slug: 'details', label: 'Detail taman' },
]
