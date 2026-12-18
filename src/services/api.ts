import axios from 'axios'

export type ApiResponse<T> = { success: boolean; message: string; data: T; errors?: Record<string, string[]> }

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1',
  headers: { Accept: 'application/json' },
  timeout: 10000,
})

export type Health = { application: string; version: string; status: string }
export const getHealth = async () => (await api.get<ApiResponse<Health>>('/health')).data
