# DJ Kach deployment (Vercel)

Make two Vercel projects from this repository.

## 1. Backend

Root directory: `backend`. Environment variables:

- `DB_HOST`, `DB_PORT` (if not 3306), `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `CORS_ORIGINS`: the website's Vercel address, for example `https://your-site.vercel.app`
- `ADMIN_TOKEN` (optional): needed to read saved messages and bookings, sent in the `x-admin-token` header

The database must accept connections from the internet. Check `/api/health` after deploying.

## 2. Website

Root directory: `.` (`vercel.json` sets it up).

Put the backend's address in `.env.production` as `VITE_API_URL`, then deploy.

## 3. Test

Open the website and send one booking. Confirm it appears in the `bookings` table.
