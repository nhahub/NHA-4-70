# OutfitOracle

A full-stack wardrobe & AI outfit-assistant app — **everything runs locally on your laptop**, including the database. No MongoDB, no cloud database, no Cloudinary account needed.

## What changed vs. the original team spec

The original task division assumed MongoDB Atlas + Cloudinary. Since you wanted this fully local:

| Original spec | This build |
|---|---|
| MongoDB (cloud/Atlas) via Mongoose | **SQLite** — a single local file (`backend/db/outfitoracle.db`), zero setup, no server to run |
| Cloudinary for image uploads | **Local disk storage** via Multer — images saved to `backend/uploads/` and served statically |
| Everything else (Gemini AI, OpenWeather, JWT auth, outfit logic, React UI) | Built as specified |

Everything else — the 5 feature areas from the PDF (UI/pages, wardrobe CRUD, auth/outfit-generator/AI, backend API, integration/polish) — is implemented in full.

## Stack

- **Backend:** Node.js, Express, `better-sqlite3`, JWT auth (bcrypt + jsonwebtoken), Multer for image uploads, native `fetch` for Gemini & OpenWeather calls.
- **Frontend:** React 19 + Vite, React Router, Tailwind CSS v4, Axios, lucide-react icons.

## Project structure

```
outfit-oracle/
  backend/
    server.js            # Express entry point
    db/index.js           # SQLite connection + schema (auto-creates tables)
    routes/                # auth, wardrobe, favorites, outfit, chat, weather
    middleware/auth.js     # JWT verification
    services/geminiService.js
    utils/outfitLogic.js   # pure-function outfit assembly logic
    uploads/               # uploaded wardrobe item photos (created at runtime)
    .env.example
  frontend/
    src/
      pages/                # Home, Login, Register, Dashboard, Wardrobe, Favorites
      components/           # Navbar, ChatPanel, WardrobeCard, ItemForm, FilterBar, EmptyState
      context/               # AuthContext, ThemeContext (dark mode)
      api/axios.js           # axios instance with JWT interceptor
```

## 1. Prerequisites

- **Node.js 18+** (you have this if `node -v` works in a terminal — Node 18+ is needed for native `fetch`)
- Nothing else. No database software to install.

## 2. Backend setup

```bash
cd outfit-oracle/backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

```
PORT=5000
JWT_SECRET=replace_with_any_long_random_string
GEMINI_API_KEY=your_actual_gemini_key
OPENWEATHER_API_KEY=your_actual_openweather_key
```

Since you already have both keys, just paste them in. `JWT_SECRET` can be any random string — e.g. run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` to generate one.

Start it:

```bash
npm run dev
```

You should see:
```
OutfitOracle backend running on http://localhost:5000
Local SQLite DB file: db/outfitoracle.db
```

The database file and its tables are created automatically on first run — nothing to configure.

## 3. Frontend setup

In a **second terminal**:

```bash
cd outfit-oracle/frontend
npm install
npm run dev
```

Open **http://localhost:5173**. The dev server proxies `/api` and `/uploads` requests to the backend on port 5000 automatically (see `vite.config.js`), so both just need to be running.

## 4. Using the app

1. Register an account (stored in your local SQLite file).
2. Go to **Wardrobe** → add a few items (name, type, color, season, occasion, optional photo).
3. Go to **Dashboard** → enter a city → **Generate outfit**. This calls OpenWeather (server-side, key stays in `.env`) then Gemini for a short description of the outfit.
4. Save outfits you like to **Favorites**.
5. Use the chat bubble (bottom-right) to ask things like *"What should I wear today?"* — it's fed your real wardrobe as context.
6. Toggle dark mode from the navbar (sun/moon icon) — preference is remembered.

## Notes & design decisions

- **Occasion field:** the original Add Item form didn't include an occasion tag, but the outfit generator's occasion filter needs one — I added an `occasion` (casual/formal/neutral) field to items so that filter actually works end-to-end.
- **Image uploads** go straight to `backend/uploads/` on your disk (via Multer) and are served at `/uploads/<filename>`. No third-party image host involved.
- **Gemini calls** use the REST endpoint directly with native `fetch`, exactly as the original spec described, reading `GEMINI_API_KEY` from `.env`.
- **Weather calls** are made server-side (`GET /api/weather?city=...`) rather than directly from the browser, so your OpenWeather key never ends up in client-side JS.
- If Gemini or OpenWeather calls fail (bad key, no internet, rate limit), the app degrades gracefully — outfit generation still returns a rule-based outfit with a generic fallback description instead of crashing.

## Resetting your data

Delete `backend/db/outfitoracle.db` (and the `-wal`/`-shm` files next to it if present) while the server is stopped, then restart the backend — a fresh empty database will be created.
