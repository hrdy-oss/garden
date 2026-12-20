import { IMG } from '../content/media'
import type { Plant } from '../types/content'
import { api } from './api'

type PlantRecord = {
  id: number
  name: string
  scientific_name: string | null
  description: string
  image_url: string | null
}

export function mapPlantRecord(record: PlantRecord): Plant {
  const description = record.description.trim()
  const imageUrl = record.image_url?.trim()
  const missing = 'Belum diisi oleh admin.'
  return {
    slug: `plant-${record.id}`,
    name: record.name,
    scientificName: record.scientific_name ?? '',
    family: '',
    origin: '',
    category: 'other',
    shortDescription: description || 'Informasi tanaman belum ditambahkan.',
    description: description || 'Informasi tanaman belum ditambahkan oleh admin.',
    image: {
      src: imageUrl || IMG.smallPlant,
      alt: imageUrl ? `Foto ${record.name}` : `Foto ilustrasi ${record.name}`,
      illustrative: !imageUrl,
    },
    benefits: [],
    care: { light: missing, water: missing, soil: missing, maintenance: missing },
  }
}

export async function getPublicPlants() {
  const { data } = await api.get<{ data: PlantRecord[] }>('/api/plants')
  return data.data.map(mapPlantRecord)
}
