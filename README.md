# Kamuta Meal Tracker

A web app for **Kamuta Ltd (Delish Kamuta Catering Services)** that tracks who gets served meals at catering programs and events.

Admins register members in bulk from an Excel file and give each one a **meal package** (breakfast only, lunch only, breakfast and lunch, or all three meals) for a set number of days. Each member gets a **QR meal pass**. When staff scan it, the app works out the meal from the time of day, checks that the member may have it, and records the attendance with the exact time. Admins follow attendance and download Excel reports; members see their pass, access period and meal history.

**Live demo:** https://eventmanage-green.vercel.app

> **Note:** this is the front end. Until the backend exists, members, scans and settings are saved in the browser (`localStorage`), starting from sample members with a week of sample meals. Login emails are not sent yet. See [Connecting the backend](#connecting-the-backend).

## What it does

### For admins and staff
| Page | Route | What it's for |
|---|---|---|
| Dashboard | `/admin` | Today's activity across all meal programs, with charts and key numbers |
| Dashboard | `/admin` | Registered, active and expired members, today's meals against expected, last 7 days, packages and rejected scans |
| Meal scanner | `/scanner` | Scan a QR meal pass (or type the member ID). The meal comes from the time of day; the scan is approved only if the account is active, the access period is running, the package includes the meal and the member has not had it today. Otherwise the reason is shown |
| Meal activity | `/activity` | Every approved and rejected scan, filtered by dates, meal and result; export to Excel |
| Members | `/members` | Search by name, member ID or registration number; change package, access dates and account status; extend access; resend the login email |
| Import members | `/imports` | Choose a package, start date and number of days, then upload an `.xlsx` file. Columns can be in any order and have different names ("Email", "E-mail"…). Empty rows are skipped; invalid and duplicate rows are rejected while valid rows become accounts |
| Meal times | `/meal-settings` | Set when breakfast, lunch and dinner are served |
| Reports | `/reports` | Attendance for a day or date range: the time each meal was received, who did not attend, daily totals, one member's history; download as Excel |
| Programs | `/programs` | Meal allocations per program (sample data) |
| Users, Notifications, Settings | `/users`, `/notifications`, `/settings` | Manage staff accounts, alerts and app settings |

### For scanner staff
Scanner staff work at the serving point. When they sign in they go straight to the **meal scanner** (`/scanner`). There they scan a member's QR meal pass, or type the member ID, to record that the member has eaten. **Today's scans** (`/scanner#todays-scans`) lists every pass scanned on that device today. It shows totals for served, already served and refused scans, and the list can be searched and filtered by result. They can't open any other admin page. Their sidebar links only to the scanner and today's scans, with their name and a **Sign out** button at the bottom.

### For members (customers)
Members sign in to their own area:

| Page | Route | What it's for |
|---|---|---|
| Overview | `/customer` | Personal details, meal package, access dates and status, QR pass, today's meals and recent meals |
| Set password | `/set-password` | Shown at the first sign-in: the member must replace their temporary password |
| My meal pass | `/customer/meal-pass` | QR code to show at the serving point, downloadable as an image, with the member's meal times |
| Meal activity | `/customer/activity` | Every day of the access period: the time each meal was received, or not attended |
| Notifications | `/customer/notifications` | Messages about the member's meal access |
| Settings | `/customer/settings` | Update profile details and profile photo |

## Demo accounts

| Role | Username / email | Password |
|---|---|---|
| Admin | `admin@trackers.com` | `admin123` |
| Scanner staff | `scanner.demo@kamuta.example` | `scanner123` |
| Member | `amara.n@example.org` | `customer123` |
| New member (must set a password) | `eric.h@example.org` | `Welcome123` |

Sign in at `/login`.

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [`qrcode`](https://www.npmjs.com/package/qrcode) to generate meal-pass QR codes
- [`jsqr`](https://www.npmjs.com/package/jsqr) to read QR codes from the camera
- [`read-excel-file`](https://www.npmjs.com/package/read-excel-file) to import member lists, [`write-excel-file`](https://www.npmjs.com/package/write-excel-file) to export reports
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

## Connecting the backend

Pages never touch `localStorage` directly; they call the functions in `src/services/`. To connect the backend, replace these functions with API calls (`src/services/api.js` is ready; set `VITE_API_URL`):

| File | What to move to the backend |
|---|---|
| `members.js` | Member records: `getMembers`, `saveMembers`, `updateMember`, `removeMember` |
| `memberImport.js` | `createAccounts`: create the accounts, store hashed temporary passwords (valid 7 days) and send the login emails |
| `customerAuth.js` | Member sign-in, temporary-password expiry and `setCustomerPassword` (the demo keeps only a salted hash in the browser) |
| `mealScans.js` | `checkMealPass` must run on the server so two scanners cannot approve the same meal; `getScanLog` / `saveScanLog` become the attendance records |
| `mealAccess.js` | `getMealTimes` / `saveMealTimes` |

The rules themselves (`mealAccess.js`, `mealScans.js`, `memberImport.js`, `attendanceReport.js`) are pure functions with tests in `src/services/__tests__/`; they describe what the backend must do.

## Roadmap

- Connect to a backend API for real members, programs and meal records (`src/services/api.js` is ready; set `VITE_API_URL`)
- Replace the demo accounts with real authentication on the backend (sign-in is only checked in the browser today)
- Save meal scans on the backend instead of on each device
