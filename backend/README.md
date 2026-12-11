# Wavely – Backend (Express + MongoDB)

REST API, Mongoose models, JWT auth and seed data for Wavely.

## Setup
1. Install Node 18+ and MongoDB (local `mongod` or a free MongoDB Atlas URI).
2. `cd backend && npm install`
3. `cp .env.example .env` and set `MONGO_URI` and a long random `JWT_SECRET`.
4. `npm run seed` (10 artists, 10 albums, 30 songs, 6 playlists), then `npm run dev`.

## API (all responses: `{ success, data }` or `{ success:false, message }`)
| Area | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| Songs | `GET /api/songs`, `/trending`, `/search?q=`, `/:id` |
| Catalog | `GET /api/artists`, `/api/artists/:id`, `/api/albums`, `/api/albums/:id` |
| Playlists* | `POST/GET /api/playlists`, `GET/PUT/DELETE /:id`, `POST/DELETE /:id/save`, `POST/DELETE /:id/songs/:songId` |
| Library* | `GET /api/library/liked-songs`, `POST/DELETE /like/:songId`, `GET /recently-played`, `POST /recently-played/:songId`, `GET /albums`, `POST/DELETE /albums/:id`, `GET /artists`, `POST/DELETE /artists/:id`, `GET/POST/DELETE /search-history` |
| Users* | `GET/PUT /api/users/profile` |

\*Requires `Authorization: Bearer <token>`. Reordering songs: `PUT /api/playlists/:id` with `{ "songs": [ids in new order] }`.

## Decisions
- MVC layout, central error middleware, passwords hashed with bcrypt (cost 12), never returned.
- Playlist ownership enforced in the controller (403 for non-owners; private playlists hidden).
- Search uses escaped case-insensitive regex for partial matching (suggestions); text indexes exist for later upgrade.
- Demo audio from SoundHelix; replace `audioUrl` values with your own licensed files.
