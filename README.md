# Kamuta Meal Tracker

A web app for **Kamuta Ltd (Delish Kamuta Catering Services)** that tracks who gets served meals at catering programs and events.

Each member gets a **QR meal pass**. Staff scan the pass at check-in, and the app records the meal against that member's program. Admins see what is happening across all programs, and members see their own pass and meal history.

**Live demo:** https://eventmanage-green.vercel.app

> **Note:** this is a front-end prototype. It uses sample data and stores sign-in and profile changes in the browser (`localStorage`). It is not connected to a backend yet.

## What it does

### For admins and staff
| Page | Route | What it's for |
|---|---|---|
| Dashboard | `/admin` | Today's activity across all meal programs, with charts and key numbers |
| Meal scanner | `/scanner` | Scan members' QR meal passes with the device camera (or type the member ID) to check them in. Each pass can be used once a day |
| Meal activity | `/activity` | Log of every recorded meal |
| Members | `/members` | Find members, update details, manage meal balances |
| Import members | `/imports` | Upload an Excel (`.xlsx`) list, set the event duration and preview the member accounts it creates |
| Programs | `/programs` | Meal allocations and progress per program |
| Reports | `/reports` | Meal activity and program performance at a glance |
| Users, Notifications, Settings | `/users`, `/notifications`, `/settings` | Manage staff accounts, alerts and app settings |

### For scanner staff
Scanner staff work at the serving point. When they sign in they go straight to the **meal scanner** (`/scanner`). There they scan a member's QR meal pass, or type the member ID, to record that the member has eaten. **Today's scans** (`/scanner#todays-scans`) lists every pass scanned on that device today. It shows totals for served, already served and refused scans, and the list can be searched and filtered by result. They can't open any other admin page. Their sidebar links only to the scanner and today's scans, with their name and a **Sign out** button at the bottom.

### For members (customers)
Members sign in to their own area:

| Page | Route | What it's for |
|---|---|---|
| Overview | `/customer` | Welcome page with the meal pass, key stats and latest check-in |
| My meal pass | `/customer/meal-pass` | QR code to show at check-in, downloadable as an image |
| Meal activity | `/customer/activity` | History of the member's meals |
| Notifications | `/customer/notifications` | Messages about the member's meal access |
| Settings | `/customer/settings` | Update profile details and profile photo |

## Demo accounts

| Role | Username / email | Password |
|---|---|---|
| Admin | `admin@trackers.com` | `admin123` |
| Scanner staff | `scanner.demo@kamuta.example` | `scanner123` |
| Member | `amara.n` | `customer123` |

Sign in at `/login`.

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [`qrcode`](https://www.npmjs.com/package/qrcode) to generate meal-pass QR codes
- [`jsqr`](https://www.npmjs.com/package/jsqr) to read QR codes from the camera
- [`read-excel-file`](https://www.npmjs.com/package/read-excel-file) to import member lists
- [Oxlint](https://oxc.rs) for linting
- [Vitest](https://vitest.dev) for tests

## Run it locally

Requires [Node.js](https://nodejs.org) 20.19+ or 22.12+ (required by Vite).

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with Oxlint |
| `npm test` | Run the tests with Vitest |

## Project structure

```
pages/              One file per screen (admin and customer dashboards, login, landing page)
src/
  App.jsx           Routes each URL to its page
  components/       Reusable pieces: auth, customer, landing, layout, scanner, common UI
  services/         API helper, sign-in, members, meal scans, profile, notification and program helpers
  services/__tests__/  Tests for the services
  hooks/            Shared React hooks
public/             Static files
```

## Roadmap

- Connect to a backend API for real members, programs and meal records (`src/services/api.js` is ready; set `VITE_API_URL`)
- Replace the demo accounts with real authentication on the backend (sign-in is only checked in the browser today)
- Save meal scans on the backend instead of on each device
