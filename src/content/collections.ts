import type { Collection } from '../types/content'
import { IMG } from './media'

export const COLLECTIONS: Collection[] = [
  {
    slug: 'ornamental',
    name: 'Tanaman Hias',
    shortName: 'Hias',
    description:
      'Daun dan bentuk yang cantik untuk menghias sudut taman.',
    image: {
      src: IMG.monsteraWhite,
      alt: 'Foto ilustrasi tanaman monstera dengan daun lebar berlubang',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    slug: 'flowering',
    name: 'Tanaman Bunga',
    shortName: 'Bunga',
    description:
      'Bunga warna-warni yang mengundang kupu-kupu dan lebah.',
    image: {
      src: IMG.yellowFlowers,
      alt: 'Foto ilustrasi bunga jingga keemasan dengan langit biru',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    slug: 'medicinal',
    name: 'Tanaman Obat',
    shortName: 'Obat',
    description:
      'Tanaman berkhasiat yang sejak dulu dipakai untuk kesehatan.',
    image: {
      src: IMG.aloeVera,
      alt: 'Foto ilustrasi lidah buaya dengan daun berduri halus',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    slug: 'fruit',
    name: 'Tanaman Buah',
    shortName: 'Buah',
    description:
      'Tanaman yang buahnya bisa dipanen dan dinikmati bersama.',
    image: {
      src: IMG.bananaBunch,
      alt: 'Foto ilustrasi tandan pisang hijau di pohonnya',
      focal: 'center 45%',
      illustrative: true,
    },
  },
  {
    slug: 'shade-trees',
    name: 'Pohon Peneduh',
    shortName: 'Peneduh',
    description:
      'Pohon rindang yang menyejukkan sekolah dan jadi rumah burung.',
    image: {
      src: IMG.acaciaTree,
      alt: 'Foto ilustrasi pohon rindang di lahan terbuka',
      focal: 'center 50%',
      illustrative: true,
    },
  },
  {
    slug: 'other',
    name: 'Koleksi Lainnya',
    shortName: 'Lainnya',
    description:
      'Pakis dan tanaman tropis lain yang melengkapi taman.',
    image: {
      src: IMG.fernClose,
      alt: 'Foto ilustrasi daun pakis hijau berlapis',
      focal: 'center 50%',
      illustrative: true,
    },
  },
]

export const getCollection = (slug: string) =>
  COLLECTIONS.find((collection) => collection.slug === slug)
