import { LoaderCircle } from 'lucide-react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAdminAuth } from './auth'

export default function AdminGate() {
  const { configured, loading, admin } = useAdminAuth()
  const location = useLocation()

  if (loading) {
    return <div className="admin-legacy grid min-h-screen place-items-center bg-warm text-forest" role="status"><LoaderCircle className="animate-spin" size={24} /><span className="sr-only">Memeriksa sesi administrator</span></div>
  }
  if (!configured || !admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
