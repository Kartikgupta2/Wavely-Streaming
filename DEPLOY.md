# Deploy Wavely (get a public link)

Stack: MongoDB Atlas (database) + Render (backend) + Vercel (frontend). All have free tiers.

## 0. Before you start
1. Push the project to GitHub (see README).
2. **Atlas -> Network Access -> Add IP Address -> Allow Access From Anywhere (0.0.0.0/0).** Render uses changing IPs, so without this the backend cannot connect.
3. Run `npm run seed` once locally (already done if you have seeded this Atlas database).

## 1. Backend on Render
1. render.com -> New -> **Web Service** -> connect your GitHub repo.
2. Settings: **Root Directory** `backend`, **Build Command** `npm install`, **Start Command** `npm start`, Instance type **Free**.
3. Environment variables:
   - `MONGO_URI` = your Atlas connection string (with `/wavely` or `/sonicflow` database name)
   - `JWT_SECRET` = a long random string
   - `JWT_EXPIRES_IN` = `7d`
   - `CLIENT_URL` = (set after step 2; your Vercel URL, no trailing slash)
4. Deploy. Open `https://<your-service>.onrender.com/api/health` -> should show `{"success":true,...}`.

## 2. Frontend on Vercel
1. vercel.com -> Add New -> Project -> import the same repo.
2. **Root Directory** `frontend`. Framework preset: Vite.
3. Environment variable: `VITE_API_URL` = your Render URL (e.g. `https://wavely-api.onrender.com`, no trailing slash).
4. Deploy. Your public link will be like `https://wavely-xxxx.vercel.app`.

## 3. Connect them
Go back to Render -> Environment -> set `CLIENT_URL` to your Vercel URL -> save (it redeploys). Now open the Vercel link, sign up, and play.

Notes: Render's free tier sleeps after ~15 min idle, so the first request can take ~30-50 seconds. Never commit `.env`.

## Shortcut
`render.yaml` in the project root lets Render create the backend service for you (New + -> Blueprint). You still enter `MONGO_URI` and `CLIENT_URL` yourself.
