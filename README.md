# Tracker Meals

A client-side React and Tailwind CSS meal management interface with member, admin, and scanner workspaces.

## Features

- Role-based demo sign-in
- Member meal-plan overview
- QR pass verification workspace
- Admin member overview and search
- Responsive landing page and navigation
- Light and dark workspace themes

## Tech stack

- React 19
- React Router
- Tailwind CSS 4
- Vite 8
- Lucide React

## Requirements

- Node.js 20.19+ or 22.12+

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Member | michel@example.com | password |
| Admin | admin@trackers.com | admin123 |
| Scanner | scanner@trackers.com | scanner123 |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |

## Project structure

```text
src/
  App.jsx
  index.css
  main.jsx
  lib/
    Photo/
public/
```

This project runs entirely in the browser. Session state is stored in `localStorage`; no API server or database is required.
