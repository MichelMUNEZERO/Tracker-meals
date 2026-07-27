# Meal Trackers

QR-based meal access and attendance frontend built with **SvelteKit 2** and **Svelte 5**. Designed to connect to a **Django REST** backend (integration points are marked in the codebase).

## Features

- **Member dashboard** — meal plan overview, rotating QR codes, attendance history
- **Admin panel** — users, meal packages, attendance export, bulk Excel and CSV import
- **Scanner** — camera QR verification with session log
- **Auth** — login, forgot password, reset password (token link), change password in account settings
- **Mock API layer** — full UI works offline until `VITE_USE_MOCK=false`

## Requirements

- **Node.js 20.19+** or **22.12+** (required by Vite 8). Node 18 will not work.
- If you use [nvm](https://github.com/nvm-sh/nvm): `nvm install` then `nvm use` (see `.nvmrc`).
- This repo includes local Node archives; you can also extract one and prepend it to `PATH`, for example:
  ```bash
  export PATH="$PWD/node-v20.12.2-linux-x64/bin:$PATH"
  node -v   # should show v20.x
  ```

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Development accounts (mock mode only)

| Role    | Email                 | Password     |
|---------|-----------------------|--------------|
| Member  | michel@example.com    | password     |
| Admin   | admin@trackers.com    | admin123     |
| Scanner | scanner@trackers.com  | scanner123   |

Do not use these credentials in production.

## Backend integration

1. Set `VITE_API_BASE_URL=https://meal-server-s4fz.onrender.com/api` in the Vercel project settings.
2. Set `VITE_USE_MOCK=false` in Vercel and in local `.env` when testing the live backend.
3. Deploy the Django backend on Render with CORS allowed for your Vercel domain.
4. Confirm the backend endpoints referenced in `src/lib/services/` are live and return data.

### Django / Render checklist

Use the following backend settings in the Django project that is deployed on Render:

```python
import os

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

if os.environ.get('RENDER_EXTERNAL_HOSTNAME'):
  ALLOWED_HOSTS.append(os.environ['RENDER_EXTERNAL_HOSTNAME'])
```

Install and enable `django-cors-headers` if it is not already part of the backend:

```python
INSTALLED_APPS = [
  # ...
  'corsheaders',
  # ...
]

MIDDLEWARE = [
  'corsheaders.middleware.CorsMiddleware',
  # ...
]
```

If your API uses session auth or CSRF-protected POST requests, also ensure:

```python
CORS_ALLOW_CREDENTIALS = True
CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
```

### Quick verification

1. Open the deployed frontend on Vercel.
2. Open DevTools and confirm requests go to `https://meal-server-s4fz.onrender.com/api/...`.
3. Check the Network tab for successful `200` or `201` responses from the live API.
4. If a request is blocked, fix CORS on the Django side and redeploy Render.

Core services:

- `auth.service.js` — login / logout
- `users.service.js` — CRUD, password reset, change password
- `meals.service.js` — meal plan per user
- `attendance.service.js` — history, QR generation, scan verification

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Development server       |
| `npm run build`| Production build         |
| `npm run check`| Typecheck / svelte-check |

## Project structure

```
src/
  lib/
    components/   # UI building blocks
    services/     # API layer (mock + real)
    stores/       # Auth, toast, scanner session
    utils/        # Guards, helpers, constants
  routes/         # SvelteKit pages
```

## License

Private — Michel Munezero.
