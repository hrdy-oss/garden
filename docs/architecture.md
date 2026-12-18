# Architecture

## Frontend (implemented)

```
frontend/src/
├── components/
│   ├── layout/      Navbar (+BrandLogo), Footer, PublicLayout, Containers, PageTransition
│   ├── ui/          Button, Badge, index.tsx (Input, SearchInput, Select, IconButton,
│   │                Card, Skeleton, Divider, LoadingState, EmptyState)
│   └── botanical/   BotanicalImage, PlantCategoryBadge, RatingStars, BotanicalSectionHeading
├── lib/             nav.ts (menu items), motion.ts (animation presets)
├── pages/           Placeholder (all Phase 1 pages), NotFound
├── services/        api.ts (Axios instance, getHealth)
├── styles/          index.css (Tailwind + design tokens)
├── App.tsx          routes
└── main.tsx         router + MotionConfig (reducedMotion="user")
```

Routing: React Router. All public routes share `PublicLayout`. Unknown paths render `NotFound`.

Simplifications versus the PRD structure: `NavigationLink` and `MobileMenu` live inside `Navbar.tsx`, and several small UI components share `ui/index.tsx`. Split them when they grow.

## API communication

The frontend talks to Laravel only through `VITE_API_BASE_URL` (Axios). It never touches MySQL.

Response convention the backend must follow:

```json
{ "success": true,  "message": "Request successful", "data": {} }
{ "success": false, "message": "An error occurred",  "errors": {} }
```

`GET /api/v1/health` must return:

```json
{ "success": true, "message": "GreenSpace API is running",
  "data": { "application": "GreenSpace", "version": "1.0.0", "status": "healthy" } }
```

## Backend (planned, not built)

Laravel in `backend/`, versioned routes under `/api/v1`, Sanctum for auth, Form Requests for validation, Eloquent models, CORS allowing `http://localhost:5173`. Hide stack traces and SQL errors when `APP_DEBUG=false`.

## Database (planned)

- `users`: name, email, password, role (`admin` | `visitor`), email_verified_at, remember_token
- `categories`: name, unique slug, description
- `plants`: category_id (FK), name, unique slug, scientific_name, short_description, description, status (`published` | `draft` | `archived`), soft deletes
- `garden_plots`: unique plot_code, name, unique slug, description, location_description, area_size, status
- `plant_plot`: plant_id and garden_plot_id (both FK), unique pair

Map data (coordinates, polygons, map image) is deliberately left out and stays separate from plant data. Do not invent plot locations or dimensions; add them in Phase 4 from the real school layout.

## Authentication (planned)

Public browsing needs no login. Admin and visitor routes are protected on the backend with Sanctum plus role checks, not only hidden in the frontend.
