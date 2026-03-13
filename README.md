# TrackMyMech

Vehicle breakdown assistance web app.

## Features
- Detect vehicle breakdown (simulated)
- Get user location via browser geolocation
- Find nearest available mechanic via backend API
- Display mechanic details and call button
- Responsive UI

## Setup & Run

### Backend
```bash
cd backend
npm install
npm start
```
Server runs on http://localhost:3000

### Frontend
Open `frontend/index.html` in browser (backend must be running).

## How it works
1. Click "Vehicle Breakdown - Get Nearest Mechanic"
2. Allow location access
3. App fetches nearest mechanics from backend
4. Shows details with call button

## Mock Data
Backend uses hardcoded mechanics around Delhi (28.6N,77.2E). Distances calculated with haversine.

## Production
- Replace mock data with real DB (MongoDB/Postgres)
- Add auth, real vehicle telemetry
- Deploy to Vercel/Netlify (frontend), Heroku/Railway (backend)

