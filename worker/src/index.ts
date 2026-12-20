interface Env {
  DB: D1Database
  FRONTEND_ORIGINS: string
  ADMIN_USERS: string
  JWT_SECRET: string
}

type AdminRecord = { email: string; salt: string; hash: string; iterations: number }
type AdminUser = { email: string }
type Plant = { id: number; name: string; scientific_name: string | null; description: string; image_url: string | null; created_at: string; updated_at: string }
type GardenCondition = { id: number; status: string; description: string; recorded_at: string; created_at: string }

const encoder = new TextEncoder()
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } })
const bytesToBase64Url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
const base64UrlToBytes = (value: string) => Uint8Array.from(atob(value.replaceAll('-', '+').replaceAll('_', '/')), char => char.charCodeAt(0))

async function hmac(secret: string, value: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value)))
}

async function createToken(email: string, secret: string) {
  const payload = bytesToBase64Url(encoder.encode(JSON.stringify({ sub: email, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8 })))
  const body = `v1.${payload}`
  return `${body}.${bytesToBase64Url(await hmac(secret, body))}`
}

async function verifyToken(token: string, secret: string): Promise<AdminUser | null> {
  const [version, payload, signature, extra] = token.split('.')
  if (version !== 'v1' || !payload || !signature || extra) return null
  const body = `${version}.${payload}`
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  const valid = await crypto.subtle.verify('HMAC', key, base64UrlToBytes(signature), encoder.encode(body))
  if (!valid) return null
  try {
    const claims = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payload))) as { sub?: string; exp?: number }
    if (!claims.sub || !claims.exp || claims.exp <= Math.floor(Date.now() / 1000)) return null
    return { email: claims.sub }
  } catch { return null }
}

async function passwordMatches(password: string, admin: AdminRecord) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const result = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: base64UrlToBytes(admin.salt), iterations: admin.iterations }, key, 256))
  const expected = base64UrlToBytes(admin.hash)
  if (result.length !== expected.length) return false
  let difference = 0
  for (let i = 0; i < result.length; i++) difference |= result[i] ^ expected[i]
  return difference === 0
}

async function burnPasswordCheck(password: string) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(16), iterations: 100000 }, key, 256)
}

const getAdmin = async (request: Request, env: Env) => {
  const authorization = request.headers.get('Authorization')
  if (!authorization?.startsWith('Bearer ')) return null
  return verifyToken(authorization.slice(7), env.JWT_SECRET)
}
const readJson = async (request: Request) => {
  try { return await request.json() as Record<string, unknown> } catch { return null }
}
const cleanText = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : ''

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const origin = request.headers.get('Origin')
    const headers = new Headers({
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Vary': 'Origin',
    })
    const allowedOrigins = env.FRONTEND_ORIGINS.split(',').map(value => value.trim()).filter(Boolean)
    if (origin && allowedOrigins.includes(origin)) headers.set('Access-Control-Allow-Origin', origin)
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    const withCors = (response: Response) => {
      headers.forEach((value, key) => response.headers.set(key, value))
      return response
    }

    try {
      if (url.pathname === '/api/health' && request.method === 'GET') return withCors(json({ status: 'ok', service: 'greenspace-api' }))

      if (url.pathname === '/api/plants' && request.method === 'GET') {
        const result = await env.DB.prepare('SELECT id, name, scientific_name, description, image_url FROM plants ORDER BY id DESC').all()
        return withCors(json({ data: result.results }))
      }

      if (url.pathname === '/api/gallery' && request.method === 'GET') {
        const result = await env.DB.prepare('SELECT id, title, caption, image_url, category, ratio, illustrative FROM gallery_items ORDER BY id DESC').all()
        return withCors(json({ data: result.results }))
      }

      if (url.pathname === '/api/auth/login' && request.method === 'POST') {
        const body = await readJson(request)
        const email = cleanText(body?.email, 254).toLowerCase()
        const password = typeof body?.password === 'string' ? body.password : ''
        let admins: AdminRecord[]
        try {
          admins = JSON.parse(env.ADMIN_USERS) as AdminRecord[]
          if (admins.length !== 2 || admins.some(item => !item.email || !item.salt || !item.hash || item.iterations !== 100000)) throw new Error('Invalid admin config')
        } catch { return withCors(json({ error: 'Konfigurasi akun admin belum benar.' }, 500)) }
        const admin = admins.find(item => item.email.toLowerCase() === email)
        const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
        const attempts = await env.DB.prepare("SELECT COUNT(*) AS count FROM login_attempts WHERE ip=? AND attempted_at > datetime('now', '-15 minutes')").bind(ip).first<{ count: number }>()
        if ((attempts?.count ?? 0) >= 10) return withCors(json({ error: 'Terlalu banyak percobaan. Coba lagi 15 menit.' }, 429))
        await env.DB.prepare('INSERT INTO login_attempts (ip) VALUES (?)').bind(ip).run()
        await env.DB.prepare("DELETE FROM login_attempts WHERE attempted_at < datetime('now', '-1 day')").run()
        const validPassword = admin && password ? await passwordMatches(password, admin) : (await burnPasswordCheck(password), false)
        if (!admin || !password || !validPassword) return withCors(json({ error: 'Email atau password salah.' }, 401))
        const token = await createToken(admin.email, env.JWT_SECRET)
        return withCors(json({ token, admin: { email: admin.email } }))
      }

      if (url.pathname.startsWith('/api/admin/')) {
        const admin = await getAdmin(request, env)
        if (!admin) return withCors(json({ error: 'Sesi admin tidak valid atau sudah berakhir.' }, 401))
        if (url.pathname === '/api/admin/me' && request.method === 'GET') return withCors(json({ admin }))

        const resources = url.pathname.startsWith('/api/admin/plants') ? 'plants' : url.pathname.startsWith('/api/admin/garden-conditions') ? 'garden_conditions' : url.pathname.startsWith('/api/admin/gallery') ? 'gallery_items' : null
        if (!resources) return withCors(json({ error: 'Endpoint tidak ditemukan.' }, 404))
        if (request.method === 'GET') {
          const result = await env.DB.prepare(`SELECT * FROM ${resources} ORDER BY id DESC`).all()
          return withCors(json({ data: result.results }))
        }
        if (request.method === 'POST' || request.method === 'PUT') {
          const body = await readJson(request)
          if (!body) return withCors(json({ error: 'Body JSON tidak valid.' }, 400))
          const name = cleanText(body.name, 160)
          const status = cleanText(body.status, 80)
          const description = cleanText(body.description, 4000)
          if (resources === 'plants' && !name) return withCors(json({ error: 'Nama tanaman wajib diisi.' }, 400))
          if (resources === 'garden_conditions' && !status) return withCors(json({ error: 'Status taman wajib diisi.' }, 400))
          const imageUrl = cleanText(body.image_url, 2048) || null
          const scientificName = cleanText(body.scientific_name, 200) || null
          const title = cleanText(body.title, 160)
          const caption = cleanText(body.caption, 1000)
          const category = cleanText(body.category, 20)
          const ratio = cleanText(body.ratio, 20)
          const illustrative = body.illustrative === true ? 1 : 0
          if (resources === 'gallery_items') {
            let validImageUrl = false
            try { const parsed = new URL(imageUrl ?? ''); validImageUrl = parsed.protocol === 'https:' || parsed.protocol === 'http:' } catch { validImageUrl = false }
            if (!title || !validImageUrl) return withCors(json({ error: 'Judul dan URL gambar yang valid wajib diisi.' }, 400))
            if (!['foliage', 'flowers', 'trees', 'details'].includes(category) || !['portrait', 'landscape', 'square'].includes(ratio)) return withCors(json({ error: 'Kategori atau rasio foto tidak valid.' }, 400))
          }
          const id = Number(url.pathname.split('/').at(-1))
          if (request.method === 'PUT') {
            if (!Number.isInteger(id) || id < 1) return withCors(json({ error: 'ID tidak valid.' }, 400))
            const result = resources === 'plants'
              ? await env.DB.prepare("UPDATE plants SET name=?, scientific_name=?, description=?, image_url=?, updated_at=datetime('now') WHERE id=?").bind(name, scientificName, description, imageUrl, id).run()
              : resources === 'gallery_items'
                ? await env.DB.prepare("UPDATE gallery_items SET title=?, caption=?, image_url=?, category=?, ratio=?, illustrative=?, updated_at=datetime('now') WHERE id=?").bind(title, caption, imageUrl, category, ratio, illustrative, id).run()
              : await env.DB.prepare('UPDATE garden_conditions SET status=?, description=?, recorded_at=datetime(\'now\') WHERE id=?').bind(status, description, id).run()
            if (!result.meta.changes) return withCors(json({ error: 'Data tidak ditemukan.' }, 404))
            return withCors(json({ success: true }))
          }
          if (resources === 'plants') await env.DB.prepare('INSERT INTO plants (name, scientific_name, description, image_url) VALUES (?, ?, ?, ?)').bind(name, scientificName, description, imageUrl).run()
          else if (resources === 'gallery_items') await env.DB.prepare('INSERT INTO gallery_items (title, caption, image_url, category, ratio, illustrative) VALUES (?, ?, ?, ?, ?, ?)').bind(title, caption, imageUrl, category, ratio, illustrative).run()
          else await env.DB.prepare('INSERT INTO garden_conditions (status, description) VALUES (?, ?)').bind(status, description).run()
          return withCors(json({ success: true }, 201))
        }
        if (request.method === 'DELETE') {
          const id = Number(url.pathname.split('/').at(-1))
          if (!Number.isInteger(id) || id < 1) return withCors(json({ error: 'ID tidak valid.' }, 400))
          const result = await env.DB.prepare(`DELETE FROM ${resources} WHERE id=?`).bind(id).run()
          if (!result.meta.changes) return withCors(json({ error: 'Data tidak ditemukan.' }, 404))
          return withCors(json({ success: true }))
        }
        return withCors(json({ error: 'Metode tidak didukung.' }, 405))
      }
      return withCors(json({ error: 'Endpoint tidak ditemukan.' }, 404))
    } catch (error) {
      console.error('GreenSpace API request failed', error instanceof Error ? { name: error.name, message: error.message } : String(error))
      return withCors(json({ error: 'Terjadi kesalahan pada server.' }, 500))
    }
  },
} satisfies ExportedHandler<Env>
