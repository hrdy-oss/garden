import type { Plant } from '../types/content'

// Katalog publik dimuat dari Cloudflare D1. Tidak ada profil contoh lokal.
export const PLANTS: Plant[] = []

export const getPlant = (slug: string) => PLANTS.find((plant) => plant.slug === slug)

export const getRelatedPlants = (plant: Plant, count = 3) =>
  PLANTS.filter((item) => item.slug !== plant.slug).slice(0, count)
