import type { Collection } from '../types/content'
import { IMG } from './media'

export const COLLECTIONS: Collection[] = [
  {
    slug: 'ornamental',
    name: 'Ornamental Plants',
    shortName: 'Ornamental',
    description:
      'Foliage, form and texture that turn everyday corners into living displays.',
    image: {
      src: IMG.monsteraWhite,
      alt: 'Illustrative photo of a monstera plant with broad split leaves',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    slug: 'flowering',
    name: 'Flowering Plants',
    shortName: 'Flowering',
    description:
      'Colour, scent and seasonal blooms that bring pollinators into the garden.',
    image: {
      src: IMG.yellowFlowers,
      alt: 'Illustrative photo of golden-orange flowers against a blue sky',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    slug: 'medicinal',
    name: 'Medicinal Plants',
    shortName: 'Medicinal',
    description:
      'Aromatic and useful species traditionally valued for everyday wellness.',
    image: {
      src: IMG.aloeVera,
      alt: 'Illustrative close-up of an aloe vera plant with serrated leaves',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    slug: 'fruit',
    name: 'Fruit Plants',
    shortName: 'Fruit',
    description:
      'Edible harvests that connect planting, patience and the school table.',
    image: {
      src: IMG.bananaBunch,
      alt: 'Illustrative photo of a bunch of green bananas on a banana plant',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    slug: 'shade-trees',
    name: 'Shade Trees',
    shortName: 'Shade Trees',
    description:
      'Broad canopies that cool the grounds and shelter birds and people alike.',
    image: {
      src: IMG.acaciaTree,
      alt: 'Illustrative photo of a wide-canopied tree in an open landscape',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    slug: 'other',
    name: 'Other Collections',
    shortName: 'Other',
    description:
      'Ferns, tropical accents and the unexpected details that complete a garden.',
    image: {
      src: IMG.fernClose,
      alt: 'Illustrative photo of layers of deep green fern fronds',
      focal: 'center 50%',
      illustrative: true,
    },
  },
]

export const getCollection = (slug: string) =>
  COLLECTIONS.find((collection) => collection.slug === slug)
