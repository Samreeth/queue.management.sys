# Queue Management System (Token System)

A full-stack queue/token system built with React, Node.js (Express), and SQLite.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: SQLite

## Project Structure

- `server/`
  - `index.js`
  - `db.js`
  - `routes/tokens.js`
  - `schema.sql`
- `client/`
  - React app source in `src/`

## API Endpoints

- `POST /token`
  - Creates a new sequential token.
  - If no token is currently serving, the new token starts as `serving`.
  - Otherwise it starts as `waiting`.
- `GET /current`
  - Returns currently serving token or `null`.
- `POST /next`
  - Marks current `serving` token as `completed`.
  - Promotes next `waiting` token to `serving`.
- `GET /queue`
  - Returns all `waiting` tokens in ascending order.

## SQL Schema

The schema is available in `server/schema.sql`.

```sql
CREATE TABLE IF NOT EXISTS tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token_number INTEGER NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK(status IN ('waiting', 'serving', 'completed')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Run Instructions

### 1) Install Dependencies

Backend:

```bash
cd server
npm install
```

Frontend:

```bash
cd client
npm install
```

### 2) Start Backend

```bash
cd server
npm run dev
```

Backend runs on: `http://localhost:5000`

### 3) Start Frontend

In a new terminal:

```bash
cd client
npm run dev
```

Frontend runs on: `http://localhost:5173`

## App Features

- Generate token (sequential numbering)
- View currently serving token
- Move to next token with admin control
- View waiting queue
- Auto-refresh of current token and queue
- Loading states and empty-queue messaging
- "Next Token" button disabled when no tokens exist

## Push to GitHub

Run these commands from the project root:

```bash
git init
git add .
git commit -m "Initial queue management app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deployment (Recommended)

Use Render for backend and Vercel for frontend.

### 1) Deploy Backend (Render)

1. Open Render dashboard and click **New +** -> **Web Service**.
2. Connect your GitHub repo.
3. Select the repo and configure:
  - Root Directory: `server`
  - Build Command: `npm install`
  - Start Command: `npm start`
4. Add environment variable:
  - `PORT=5000`
5. Deploy the service.

After deployment, copy backend URL (example: `https://queue-api.onrender.com`).

### 2) Deploy Frontend (Vercel)

1. Open Vercel dashboard and click **Add New** -> **Project**.
2. Import the same GitHub repo.
3. Configure project:
  - Root Directory: `client`
  - Framework Preset: `Vite`
4. Add environment variable:
  - `VITE_API_BASE_URL=<your-render-backend-url>`
5. Deploy.

Vercel provides your live frontend URL.

## Important Deployment Note

This project uses SQLite (`server/queue.db`). On many cloud free tiers, local disk can reset on redeploy/restart, so data may not persist permanently. For production-grade persistence, migrate to a managed DB (for example PostgreSQL).
