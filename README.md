# Vishal Shakya — Portfolio v2 ("Riso Desk")
React + Vite + Tailwind + Framer Motion + React Router + Lenis. `npm i && npm run dev`, `npm run build`.

## Replace these
- `src/assets/art/art-01..08.jpg` — your sketches (titles/years in `src/data/art.js`)
- `src/assets/profile/profile.jpg` — your photo
- `src/assets/hero/sketch.jpg` — sketch revealed by rubbing the hero
- `src/assets/projects/<id>/screenshot-01.jpg` — real screenshots
- `src/data/site.js` — GitHub / LinkedIn URLs (left empty on purpose)
- `src/data/projects.js` — "EDIT:" case-study placeholders
- `.env` — `VITE_API_BASE_URL`, `VITE_USE_MOCK_API=false` for the real lead API (`src/services/api/leadService.js`)

## Easter eggs
`/` terminal (try `help`, `sudo hire vishal`), Konami code, Studio toolbox (mode, wobble, doodle), tab-title tease, rub the hero, drag the art desk.

## Image panel (password protected)
1. Set `ADMIN_PASSWORD` in `.env` (default `ChangeMe@2026` — change it).
2. `npm run dev` (development) **or** `npm run build && npm start` (production server on port 3000).
3. Open `/admin`, sign in, upload. Each image is written to `src/assets/<slot>.jpg` (so it is in your project and next build) and `uploads/<slot>.jpg` (served live, no rebuild).
Needs the Node server: a purely static host (Netlify/GitHub Pages) cannot save files. Logins are limited to 5 wrong tries per 10 minutes.
