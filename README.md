# Navin Portfolio

A clean MERN portfolio application with a React/Vite frontend and an Express/MongoDB backend.

## Features

- React frontend powered by Vite
- Express backend serving portfolio data and guestbook messages
- MongoDB data storage for projects, skills, and messages
- Frontend proxy configured for `/api` requests to `http://localhost:5000`

## Prerequisites

- Node.js 18+ (or compatible)
- MongoDB running locally or available via connection string

## Setup

1. Install dependencies for the root project:
   `npm install`

2. Install backend and frontend dependencies:
   `npm run install-all`

3. Copy `.env.example` to `.env` in the repository root and set your values:
   - `MONGODB_URI` — MongoDB connection string
   - `PORT` — backend port (default: `5000`)

   You may also use `server/.env` instead of root `.env` if you prefer keeping backend config inside `server/`.

## Run Locally

Start both backend and frontend together from the repo root:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

### Run only backend

```bash
cd server
npm run dev
```

### Run only frontend

```bash
cd client
npm run dev
```

## Seed sample data

From the repo root:

```bash
npm run seed
```

This runs `server/seed.js` and populates MongoDB with sample portfolio data.

## Build

Build the frontend for production:

```bash
npm run build
```

## Notes

- Keep `.env` local and do not commit it.
- `.env.example` is a template for required environment variables.
- The project does not include any AI Studio or Gemini integration in the current clean version.
