# DJ Kach website

Website for DJ Kach, gospel DJ and music minister: https://dj-kach.netlify.app/

## Stack

- Frontend: Vite, React, TypeScript, Tailwind CSS, React Router (one page)
- Backend (`backend/`): Node.js, Express, MySQL. It saves booking requests.

## Run it locally

Needs Node.js 20.19 or newer and MySQL.

```sh
npm install
npm run dev              # http://localhost:3000

cd backend
npm install
node setup-db.js         # creates the tables, first time only
npm run dev              # http://localhost:5000
```

## Settings

- Frontend: `VITE_API_URL`, the backend address.
- Backend (`backend/.env`, saved as UTF-8): `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`.
- Optional: `CORS_ORIGINS` for extra website addresses, `ADMIN_TOKEN` to read saved requests.

## Where to edit content

Events, services, gallery and videos: `src/data/djKach.ts`. Media: `public/dj-kach/`.

Booking requests are saved in the `bookings` table. No email is sent, so check the table for new ones.

See `DEPLOYMENT.md` for hosting on Vercel.
