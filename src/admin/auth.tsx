import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, setAdminToken } from '../services/api'

export type AdminUser = { email: string }
type AdminAuthValue = {
  configured: boolean
  loading: boolean
  admin: AdminUser | null
  signIn: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null)
const configured = Boolean(import.meta.env.VITE_API_BASE_URL)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [admin, setAdmin] = useState<AdminUser | null>(null)

  useEffect(() => {
    const token = sessionStorage.getItem('greenspace-admin-token')
    if (!token || !configured) { setLoading(false); return }
    setAdminToken(token)
    void api.get<{ admin: AdminUser }>('/api/admin/me')
      .then(({ data }) => setAdmin(data.admin))
      .catch(() => { sessionStorage.removeItem('greenspace-admin-token'); setAdminToken(null) })
      .finally(() => setLoading(false))
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!configured) return 'URL API Cloudflare belum diatur di Vercel.'
    try {
      const { data } = await api.post<{ token: string; admin: AdminUser }>('/api/auth/login', { email, password })
      sessionStorage.setItem('greenspace-admin-token', data.token)
      setAdminToken(data.token)
      setAdmin(data.admin)
      return null
    } catch (error) {
      return (error as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Tidak dapat menghubungi server.'
    }
  }, [])

  const signOut = useCallback(async () => {
    sessionStorage.removeItem('greenspace-admin-token')
    setAdminToken(null)
    setAdmin(null)
  }, [])

  const value = useMemo(() => ({ configured, loading, admin, signIn, signOut }), [loading, admin, signIn, signOut])
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (!context) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  return context
}
