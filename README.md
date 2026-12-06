# TaskFlow — Deployment Classroom Demo

A deliberately tiny full-stack app: a React frontend and an Express backend
that talk to each other over a REST API. It exists to be deployed, not to be
impressive. Use it to practice taking a two-part app from your laptop to a
live URL.

```
taskflow-demo/
├── backend/     Express API (in-memory task list)
└── frontend/    React app (Vite)
```

## Run it locally first

Open two terminals.

**Terminal 1 — backend**
```
cd backend
npm install
npm start
```
Runs on http://localhost:4000

**Terminal 2 — frontend**
```
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173 and talks to the backend automatically —
no configuration needed for local dev.

Open http://localhost:5173, add a task, refresh the page, watch it persist
(until the backend restarts — it's an in-memory list, on purpose).

## Deploying it

See the accompanying guide, "Software Deployment: From Code to Live URL,"
for full step-by-step instructions. Short version:

1. Push this folder to a GitHub repo.
2. Deploy `backend/` to Render as a Web Service. Copy its live URL.
3. Deploy `frontend/` to Vercel, setting `VITE_API_URL` to the Render URL.
4. Set `FRONTEND_URL` on Render to your Vercel URL, so CORS allows it.
5. Visit your Vercel URL. It's live.

## Why it's built this way

- **No database.** One less account to create in a 90-minute class. Data
  resets on restart — that's a feature for a demo, not a bug.
- **One environment variable per side.** `VITE_API_URL` (frontend) and
  `FRONTEND_URL` (backend) are the only settings students need to touch,
  which keeps the focus on the deploy mechanics rather than config sprawl.
- **No build step on the backend.** Plain Node + Express, so "start command"
  stays a one-liner (`node server.js`) when configuring Render.
