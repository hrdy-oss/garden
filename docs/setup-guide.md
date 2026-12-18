# Setup guide

## 1. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173. Check the build with `npm run build`.

## 2. Backend (not created yet)

Planned steps for whoever builds it:

```bash
# from the repository root
composer create-project laravel/laravel backend
cd backend
composer require laravel/sanctum
php artisan install:api        # skip if Sanctum/API scaffolding already exists
cp .env.example .env
php artisan key:generate
```

Edit `backend/.env`:

```
APP_NAME=GreenSpace
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=greenspace
DB_USERNAME=root
DB_PASSWORD=
```

Create the database, then run:

```bash
mysql -u root -e "CREATE DATABASE greenspace CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
php artisan migrate
php artisan serve              # http://localhost:8000
```

Prefix API routes with `/api/v1`, add `GET /api/v1/health`, and allow `http://localhost:5173` in `config/cors.php`. Response formats are in `architecture.md`.

## 3. Verify the connection

With both servers running, `curl http://localhost:8000/api/v1/health` should return the health JSON. The frontend `getHealth()` in `src/services/api.ts` calls the same endpoint.

## Known limitations

- Backend and database are not built in this repository yet.
- Google Fonts are loaded from the internet; offline, system fonts are used.
