import { Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Garden from './pages/Garden'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PlantCare from './pages/PlantCare'
import PlantDetail from './pages/PlantDetail'
import Plants from './pages/Plants'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="plants" element={<Plants />} />
        <Route path="plants/:slug" element={<PlantDetail />} />
        <Route path="garden" element={<Garden />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="plant-care" element={<PlantCare />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
