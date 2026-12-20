# Menyiapkan backend GreenSpace di Cloudflare

Frontend tetap di Vercel. API berjalan di Cloudflare Workers dan data disimpan di Cloudflare D1. Worker menyediakan login dua admin, API CRUD untuk tanaman dan kondisi taman, serta pemeriksaan kesehatan.

## File utama

- `worker/wrangler.toml`: konfigurasi Worker dan binding D1.
- `worker/src/index.ts`: API, verifikasi password dan token sesi.
- `worker/migrations/0001_initial.sql`: tabel `plants` dan `garden_conditions`.
- `worker/migrations/0002_login_rate_limit.sql`: pembatasan percobaan login.
- `worker/migrations/0003_gallery.sql`: tabel galeri dan pemindahan foto contoh yang sebelumnya tampil statis.
- `worker/scripts/create-admin-secret.mjs`: membuat hash password untuk dua admin tanpa menampilkan password.

## 1. Instal dan login Wrangler

Jalankan perintah berikut dari folder frontend:

```powershell
cd worker
npm install
npx wrangler login
```

## 2. Siapkan database

```powershell
npx wrangler d1 create greenspace-db
```

Salin `database_id` dari output ke `worker/wrangler.toml`. `FRONTEND_ORIGINS` berisi origin situs Vercel dan origin lokal yang dipisahkan koma. Tambahkan domain Preview Vercel yang dipakai secara eksplisit bila perlu. Jangan menambahkan garis miring di akhir origin.

Terapkan semua migrasi:

```powershell
npx wrangler d1 migrations apply greenspace-db --local
npx wrangler d1 migrations apply greenspace-db --remote
```

## 3. Buat secret untuk sesi login

Jalankan perintah ini dari folder `worker` untuk menghasilkan kunci acak:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Salin hasilnya. Buat secret Cloudflare dan tempel nilainya saat diminta:

```powershell
npx wrangler secret put JWT_SECRET
```

## 4. Buat dua akun admin

Jalankan script interaktif berikut dari folder `worker`:

```powershell
node scripts/create-admin-secret.mjs
```

Masukkan dua alamat email admin yang berbeda dan password kuat minimal 12 karakter. Saat mengetik password, karakter tidak ditampilkan. Script mencetak JSON berisi salt dan hash password, bukan password aslinya. Script memakai PBKDF2 SHA-256 100.000 iterasi agar cocok dengan batas Cloudflare Workers.

Simpan JSON hasil script sebagai secret Worker:

```powershell
npx wrangler secret put ADMIN_USERS
```

Tempel seluruh JSON saat diminta. Jangan taruh password atau secret di file proyek, Git, atau variabel Vercel yang namanya diawali `VITE_`.

## 5. Deploy Worker

```powershell
npx wrangler deploy
```

Buka `https://<nama-worker>.<subdomain>.workers.dev/api/health`. Respons `{"status":"ok","service":"greenspace-api"}` berarti Worker aktif.

Login admin tersedia di `/admin/login`. Worker memeriksa password, membatasi percobaan login per IP, dan memberikan token sesi yang berlaku 8 jam. Endpoint pengelolaan data menolak permintaan tanpa token valid.

## 6. Hubungkan frontend Vercel

Di Vercel, buka **Project Settings ? Environment Variables** dan atur:

- Key: `VITE_API_BASE_URL`
- Value: URL Worker tanpa `/api/health`, misalnya `https://greenspace-api.<subdomain>.workers.dev`
- Environment: Production; tambahkan Preview jika dipakai.

Redeploy frontend setelah mengubah environment variable. Pastikan alamat situs yang dibuka cocok dengan salah satu nilai di `FRONTEND_ORIGINS`.

Jika password admin perlu diganti, jalankan ulang script pembuatan hash dan perbarui secret `ADMIN_USERS` dengan `npx wrangler secret put ADMIN_USERS`.

Admin mengelola foto lewat `/admin/gallery`. Foto contoh lama dipindahkan ke D1 agar bisa diedit atau dihapus dari admin. Galeri publik dan preview beranda membaca `/api/gallery`.
