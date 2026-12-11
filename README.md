# Wavely

A Spotify-inspired full-stack music streaming web app.

**Stack:** React 18 (Vite) · Node.js · Express · MongoDB + Mongoose · JWT + bcrypt · HTML5 Audio API

## Features
- Register / login / logout with JWT, bcrypt hashing, protected routes and persistent sessions
- Persistent bottom player: play/pause, next/previous, seek, volume/mute, shuffle, repeat, auto-next, queue
- Search across songs, artists, albums and playlists, with search history
- Playlist CRUD with ownership checks, add/remove/reorder songs, save playlists
- Liked songs, recently played, saved albums, followed artists (stored per user in MongoDB)
- Home with trending banner, genre browsing (Bollywood, English, Punjabi, Lo-fi...), Top 10 chart and personalised recommendations
- Full-screen Now Playing view (spinning vinyl, up next, sleep timer), toasts, equaliser bars, hover play buttons, skeleton loaders
- One-click demo account on the login page
- Keyboard shortcuts (Space, Shift+Arrows) and media-key / lock-screen controls
- Artist and album pages, responsive layout (desktop, tablet, mobile)

## Prerequisites
Node.js 18+, and MongoDB (local `mongod` or a free MongoDB Atlas connection string).

## Run locally
```bash
# Terminal 1: backend
cd backend
npm install
cp .env.example .env        # then set MONGO_URI and a long random JWT_SECRET
npm run seed                # 10 artists, 10 albums, 30 songs, 6 playlists
npm run dev                 # http://localhost:5000

# Terminal 2: frontend
cd frontend
npm install
npm run dev                 # http://localhost:5173
```
Open http://localhost:5173, create an account and start listening.

## Tests
`cd backend && npm test` runs API smoke tests (no database needed).

## Project structure
```
backend/   config, models, controllers, routes, middleware, seed
frontend/  src/components, pages, context, services, hooks, utils
```
API reference: [backend/README.md](backend/README.md)

## Architecture notes
- MVC backend with a central error handler and consistent `{ success, data }` JSON responses.
- Global state uses React Context only (`AuthContext`, `LibraryContext`, `PlayerContext`). The `Audio` object lives in `PlayerContext`, so music keeps playing while you navigate.
- Demo audio comes from SoundHelix royalty-free samples and artwork from picsum.photos. Replace the URLs in `backend/seed/seed.js` with your own licensed content for production.

## Deploy
See [DEPLOY.md](DEPLOY.md) for a free public link (Atlas + Render + Vercel).

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Wavely full-stack music app"
git branch -M main
git remote add origin https://github.com/<your-username>/wavely.git
git push -u origin main
```
Never commit `backend/.env` (it is already in `.gitignore`).

## License
MIT

## Standalone demo
`standalone/index.html` is a single-file version of Wavely (no backend, music synthesized in the browser, data stored in the browser). Open it directly or host it on any static host (GitHub Pages, Netlify, Vercel).
