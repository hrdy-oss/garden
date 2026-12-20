import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { GALLERY_FILTERS } from '../../content/gallery'
import { cn } from '../../lib/utils'
import type { GalleryImage } from '../../types/content'
import { ArrowChip, ButtonLink } from '../ui/Button'
import ImageFrame from '../ui/ImageFrame'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { PageContainer } from '../layout/Containers'
import { getPublicGallery } from '../../services/gallery'

const tileLayout = [
  'col-span-2 aspect-[4/3] md:col-span-5 md:row-span-2 md:aspect-auto md:h-full',
  'aspect-[4/3] md:col-span-4 md:aspect-auto md:h-full',
  'aspect-[4/5] md:col-span-3 md:row-span-2 md:aspect-auto md:h-full',
  'col-span-2 aspect-[16/10] md:col-span-4 md:aspect-auto md:h-full',
  'col-span-2 aspect-[16/7] md:col-span-12 md:aspect-auto md:h-full',
]

const categoryLabel = (slug: GalleryImage['category']) =>
  GALLERY_FILTERS.find((filter) => filter.slug === slug)?.label ?? slug

export default function GalleryPreview() {
  const [previewImages, setPreviewImages] = useState<GalleryImage[]>([])
  useEffect(() => {
    let active = true
    getPublicGallery().then((images) => { if (active) setPreviewImages(images.slice(0, 5)) }).catch(() => {})
    return () => { active = false }
  }, [])

  return (
    <section aria-labelledby="gallery-preview-heading" className="bg-warm py-20 md:py-28 lg:py-32">
      <PageContainer>
        <Reveal>
          <SectionHeading
            eyebrow="Galeri"
            title={
              <span id="gallery-preview-heading">
                Potret <em className="font-medium not-italic">taman.</em>
              </span>
            }
            description="Kumpulan foto daun, bunga, dan pohon dari dekat."
            aside={
              <div className="lg:flex lg:justify-end">
                <ButtonLink to="/gallery" variant="outline" className="group">
                  Lihat Semua Foto
                  <ArrowUpRight
                    aria-hidden
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </ButtonLink>
              </div>
            }
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 md:mt-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:grid-rows-[13rem_13rem_10rem] lg:grid-rows-[15rem_13rem_11rem] xl:grid-rows-[16rem_14rem_12rem]">
            {previewImages.map((image, index) => (
              <Link
                key={image.id}
                to={`/gallery?photo=${image.id}`}
                className={cn(
                  'group relative block overflow-hidden rounded-card bg-deep shadow-soft',
                  tileLayout[index] ?? tileLayout[1],
                )}
              >
                <ImageFrame
                  src={image.image.src}
                  alt={image.image.alt}
                  wrapperClassName="absolute inset-0"
                  imgClassName="transition-transform duration-[1600ms] ease-out group-hover:scale-[1.055]"
                  style={{ objectPosition: image.image.focal ?? 'center' }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,31,22,0.05)_35%,rgba(7,31,22,0.82)_100%)]"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div className="min-w-0">
                    <p className="text-[0.56rem] font-medium tracking-[0.18em] text-soft/70 uppercase">
                      {categoryLabel(image.category)}{image.image.illustrative ? ' · Ilustrasi' : ''}
                    </p>
                    <p className="mt-1.5 truncate font-display text-[1.2rem] leading-tight font-medium tracking-[-0.02em] text-white sm:text-[1.45rem]">
                      {image.title}
                    </p>
                  </div>
                  <ArrowChip className="hidden sm:grid" />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="mt-5 flex flex-col gap-1.5 text-[0.68rem] tracking-[0.04em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Foto dikelola admin</span>
          <span>Tambahkan foto melalui halaman admin</span>
        </div>
      </PageContainer>
    </section>
  )
}
