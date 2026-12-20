import { Route, Routes } from 'react-router-dom'
import { AdminAuthProvider } from './admin/auth'
import AdminGate from './admin/AdminGate'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminPlaceholder from './admin/pages/AdminPlaceholder'
import AdminLogin from './admin/pages/AdminLogin'
import AdminGallery from './admin/pages/AdminGallery'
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
    <AdminAuthProvider>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<AdminGate />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="plants" element={<AdminPlaceholder title="Plants" description="Create and update plant records stored in Cloudflare D1." />} />
            <Route path="garden-condition" element={<AdminPlaceholder title="Garden condition" description="Create and update garden condition records stored in Cloudflare D1." />} />
            <Route path="gallery" element={<AdminGallery />} />
          </Route>
        </Route>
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
    </AdminAuthProvider>
  )
}

