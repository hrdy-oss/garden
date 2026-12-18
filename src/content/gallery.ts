import type { GalleryCategory, GalleryImage } from '../types/content'
import { IMG } from './media'

export const GALLERY_FILTERS: Array<{ slug: GalleryCategory | 'all'; label: string }> = [
  { slug: 'all', label: 'All frames' },
  { slug: 'foliage', label: 'Foliage' },
  { slug: 'flowers', label: 'Flowers' },
  { slug: 'trees', label: 'Trees' },
  { slug: 'details', label: 'Garden details' },
]

export const GALLERY: GalleryImage[] = [
  {
    id: 'patterns-in-green',
    title: 'Patterns in green',
    caption: 'Layered foliage catching soft shade.',
    category: 'foliage',
    ratio: 'portrait',
    image: {
      src: IMG.foliageDark,
      alt: 'Illustrative photo of overlapping dark green leaves',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    id: 'chasing-the-light',
    title: 'Chasing the light',
    caption: 'Golden blooms opening beneath an open sky.',
    category: 'flowers',
    ratio: 'landscape',
    image: {
      src: IMG.yellowFlowers,
      alt: 'Illustrative photo of orange and yellow flowers against blue sky',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    id: 'under-the-canopy',
    title: 'Under the canopy',
    caption: 'Morning light filtering through tall trees.',
    category: 'trees',
    ratio: 'portrait',
    image: {
      src: IMG.forestLight,
      alt: 'Illustrative photo of sunlight streaming through a tall forest',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    id: 'quiet-resilience',
    title: 'Quiet resilience',
    caption: 'A sculptural cactus holding water in its stems.',
    category: 'details',
    ratio: 'portrait',
    image: {
      src: IMG.cactusPot,
      alt: 'Illustrative photo of a small columnar cactus in a terracotta pot',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    id: 'inside-the-glasshouse',
    title: 'Inside the glasshouse',
    caption: 'A dense layer of tropical leaves reaching for light.',
    category: 'foliage',
    ratio: 'landscape',
    image: {
      src: IMG.greenhouseLeaves,
      alt: 'Illustrative photo of dense tropical foliage filling a glasshouse',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    id: 'a-wider-horizon',
    title: 'A wider horizon',
    caption: 'A broad tree crown shaped by sun and wind.',
    category: 'trees',
    ratio: 'landscape',
    image: {
      src: IMG.acaciaTree,
      alt: 'Illustrative photo of a broad flat-topped tree beneath a blue sky',
      focal: 'center 55%',
      illustrative: true,
    },
  },
  {
    id: 'a-place-by-the-window',
    title: 'A place by the window',
    caption: 'A monstera settling into a bright corner.',
    category: 'foliage',
    ratio: 'portrait',
    image: {
      src: IMG.monsteraInterior,
      alt: 'Illustrative photo of a potted monstera beside a white chair',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    id: 'soft-bloom',
    title: 'Soft bloom',
    caption: 'A single tulip in quiet pink light.',
    category: 'flowers',
    ratio: 'portrait',
    image: {
      src: IMG.tulip,
      alt: 'Illustrative close-up of a pink tulip flower',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    id: 'from-the-ground-up',
    title: 'From the ground up',
    caption: 'Soil, compost and a trowel ready for planting.',
    category: 'details',
    ratio: 'landscape',
    image: {
      src: IMG.soilScoop,
      alt: 'Illustrative photo of a garden trowel resting in dark potting soil',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    id: 'fronds-unfolding',
    title: 'Fronds unfolding',
    caption: 'A close study of fern texture and repetition.',
    category: 'foliage',
    ratio: 'landscape',
    image: {
      src: IMG.fernClose,
      alt: 'Illustrative photo of fine green fern fronds filling the frame',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    id: 'tropical-pink',
    title: 'Tropical pink',
    caption: 'A hibiscus opening wide in warm sunlight.',
    category: 'flowers',
    ratio: 'portrait',
    image: {
      src: IMG.hibiscusPink,
      alt: 'Illustrative photo of a pink hibiscus flower in bloom',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    id: 'a-shelf-of-leaves',
    title: 'A shelf of leaves',
    caption: 'Potted foliage turning a quiet corner green.',
    category: 'foliage',
    ratio: 'portrait',
    image: {
      src: IMG.shelfPlants,
      alt: 'Illustrative photo of leafy houseplants arranged on shelves and a cabinet',
      focal: 'center 50%',
      illustrative: true,
    },
  },
]

export const GALLERY_PREVIEW_IDS = [
  'patterns-in-green',
  'chasing-the-light',
  'quiet-resilience',
  'inside-the-glasshouse',
  'under-the-canopy',
]

export const getGalleryImage = (id: string) => GALLERY.find((image) => image.id === id)
