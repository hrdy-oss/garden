import type { GalleryCategory, GalleryImage } from '../types/content'
import { api } from './api'

type GalleryRecord = {
  id: number
  title: string
  caption: string
  image_url: string
  category: GalleryCategory
  ratio: 'portrait' | 'landscape' | 'square'
  illustrative: number | boolean
}

export function mapGalleryRecord(record: GalleryRecord): GalleryImage {
  return {
    id: String(record.id),
    title: record.title,
    caption: record.caption,
    category: record.category,
    ratio: record.ratio,
    image: {
      src: record.image_url,
      alt: record.title,
      focal: 'center',
      illustrative: Boolean(record.illustrative),
    },
  }
}

export async function getPublicGallery() {
  const { data } = await api.get<{ data: GalleryRecord[] }>('/api/gallery')
  return data.data.map(mapGalleryRecord)
}
