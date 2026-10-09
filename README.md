# Tracker Meals

Tracker Meals is a SvelteKit app for managing meal access, attendance tracking, and role-based staff workflows. It supports a mock data mode for local development and can connect to a Django REST API for production or staging deployments.

## Features

- Member dashboard with meal plan overview and attendance history
- Admin controls for user management, package configuration, and exports
- QR-based access and scanner verification flows
- Authentication flows for login, password reset, and account updates
- Offline-friendly mock API layer for local UI testing
- CSV and Excel import/export support for admin workflows

## Tech stack

- SvelteKit 2
- Svelte 5
- Vite 8
- JavaScript with SvelteKit route-based app structure
- QR and scanner utilities via `html5-qrcode` and `qrcode`
- Excel and CSV processing via `exceljs` and `papaparse`

## Requirements

- Node.js 20.19+ or 22.12+
- Recommended workflow: use `nvm` and the version in `.nvmrc`

```bash
nvm install
nvm use
```

You can also run the repo-local Node runtime if needed:

```bash
export PATH="$PWD/node-v20.12.2-linux-x64/bin:$PATH"
node -v
```

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

Then open:

- http://localhost:5173

## Environment configuration

The app expects a `.env` file based on `.env.example`:

```env
VITE_USE_MOCK=false
VITE_API_BASE_URL=https://meal-server-s4fz.onrender.com/api
```

### Variables

- `VITE_USE_MOCK`: set to `true` to use local mock data, or `false` to hit the live backend
- `VITE_API_BASE_URL`: base URL for the Django API, including the `/api` suffix

## Development accounts

These demo accounts are available in mock mode only:

| Role | Email | Password |
| --- | --- | --- |
| Member | michel@example.com | password |
| Admin | admin@trackers.com | admin123 |
| Scanner | scanner@trackers.com | scanner123 |

> Do not use these credentials in a production environment.

## Backend integration

This frontend is designed to work with a Django REST backend. When connecting to a live API:

1. Set `VITE_USE_MOCK=false` in your local environment or deployment config.
2. Set `VITE_API_BASE_URL` to the API base URL for the backend.
3. Ensure the backend exposes the endpoints used by the service layer under `src/lib/services/`.
4. Enable CORS for your frontend domain if the app is hosted separately from the API.

Example Django CORS config:

```python
ALLOWED_HOSTS = [
    'meal-server-s4fz.onrender.com',
    'localhost',
    '127.0.0.1',
]

CORS_ALLOWED_ORIGINS = [
    'https://tracker-meals.vercel.app',
    'https://tracker-meals-git-main-michel-munezeros-projects.vercel.app',
]

CSRF_TRUSTED_ORIGINS = [
    'https://tracker-meals.vercel.app',
    'https://tracker-meals-git-main-michel-munezeros-projects.vercel.app',
]
```

If the backend is using cookie-based auth or CSRF-protected requests, also enable:

```python
CORS_ALLOW_CREDENTIALS = True
CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the built app locally |
| `npm run check` | Run SvelteKit + Svelte type checking |

## Project structure

```text
src/
  lib/
    components/
    services/
    stores/
    utils/
  routes/
    admin/
    api/
    dashboard/
    forgot-password/
    login/
    reset-password/
    scanner/
static/
  robots.txt
```

## Notes

- The app is intentionally built to work in mock mode before the live backend is ready.
- Services and route logic are organized around API-driven features, making backend swaps straightforward.
- This project is currently private and intended for internal or project-specific use.

## License

Private project — Michel Munezero.
