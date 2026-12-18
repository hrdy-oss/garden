import AboutIntro from '../components/home/AboutIntro'
import CollectionsShowcase from '../components/home/CollectionsShowcase'
import ExploreSteps from '../components/home/ExploreSteps'
import GalleryPreview from '../components/home/GalleryPreview'
import GardenSpotlight from '../components/home/GardenSpotlight'
import Hero from '../components/home/Hero'
import IdentityStrip from '../components/home/IdentityStrip'
import PageTransition from '../components/layout/PageTransition'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <IdentityStrip />
      <AboutIntro />
      <CollectionsShowcase />
      <ExploreSteps />
      <GardenSpotlight />
      <GalleryPreview />
    </PageTransition>
  )
}
