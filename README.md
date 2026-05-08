# GeoSphere Protocol

GeoSphere Protocol is a futuristic AI-powered geothermal intelligence platform designed as a climate-tech operating system.

It combines:
- Next.js scientific dashboard frontend
- FastAPI analytics backend
- Mock AI geothermal prediction modules
- Dummy datasets for policy, drilling, carbon, and grid intelligence

Visual direction: NASA + Tesla Energy + Climate AI.

## Project Structure

```text
frontend/
  app/
  components/
  dashboard/
  maps/
  charts/
  ai-panels/
  analytics/
  styles/
  assets/
backend/
  api/
  geothermal_ai/
  datasets/
  prediction_models/
  utils/
  simulations/
```

## Key Dashboard Features

- Hero section with animated global geothermal statistics
- Interactive world geothermal heatmap (Leaflet)
- AI drilling prediction panel with confidence gauges
- Carbon reduction calculator UI
- Renewable baseload stability charts (Recharts)
- Workforce transition analytics
- Climate policy and investment intelligence cards
- Country geothermal ranking system
- Responsive layout with sidebar command navigation
- Scientific loading states and glassmorphism cards

## Frontend Setup (Next.js + Tailwind + Recharts + Leaflet)

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open http://localhost:3000

## Backend Setup (FastAPI + Python AI Modules)

1. Create and activate a Python environment.

2. Install backend dependencies:

```bash
cd backend
pip install -r requirements.txt
```

3. Run API server:

```bash
python -m api.run
```

4. API docs:
- Swagger: http://localhost:8000/docs
- Root health: http://localhost:8000/

## Vercel Deployment

Deploy as two separate Vercel projects:

1. Frontend project (Next.js dashboard)
- Import repo into Vercel.
- Set Root Directory to `frontend`.
- Framework Preset: Next.js.
- Add environment variable from `frontend/.env.example`:
  - `NEXT_PUBLIC_API_BASE_URL=https://your-backend-project.vercel.app`
- Deploy.

2. Backend project (FastAPI API)
- Create a second Vercel project from the same repo.
- Set Root Directory to `backend`.
- Vercel uses `backend/vercel.json` and `backend/api/vercel_app.py`.
- Deploy.

3. Connect both
- Copy backend deployment URL.
- Update frontend project env var `NEXT_PUBLIC_API_BASE_URL`.
- Redeploy frontend.

## Sample API Routes

- `GET /api/health`
- `GET /api/datasets/india-sites`
- `GET /api/predictions/drilling`
- `GET /api/analytics/grid-stability`

## Dummy Data Included

Frontend data:
- `frontend/assets/data/globalStats.json`
- `frontend/assets/data/geothermalSites.json`
- `frontend/assets/data/drillingPredictions.json`
- `frontend/assets/data/gridStability.json`
- `frontend/assets/data/workforceTransition.json`
- `frontend/assets/data/investmentPolicy.json`
- `frontend/assets/data/countryRankings.json`

Backend data:
- `backend/datasets/geothermal_india_sites.json`
- `backend/datasets/policy_investment_signals.json`

## Design Notes

- Dark blue and black scientific color system
- Glassmorphism data cards with neon accents
- Climate OS style typography using Orbitron + Rajdhani
- Animated counters, transitions, and chart reveals
- India-focused geothermal scenario integrated in map and AI modules

## Hackathon Demo Flow

1. Start with the Hero metrics and global capacity signal.
2. Move to world heatmap and highlight Indian geothermal corridors.
3. Show AI drilling panel with site-level success probabilities.
4. Demo carbon reduction calculator for scenario planning.
5. Present grid stability and workforce transition charts.
6. End with policy intelligence and country ranking narrative.

## License

Licensed under the repository license in `LICENSE`.
