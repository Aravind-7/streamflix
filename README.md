# StreamFlix 🎬

A Netflix-style movie & TV discovery app built with **React 18 + TypeScript + Vite**, styled with **Tailwind CSS**, and powered by the free **TMDB API**. Data fetching, caching and loading states are handled with **TanStack React Query**.

## Features
- Hero banner that rotates through trending titles
- Horizontally-scrolling category rows (Trending, Top Rated, Popular TV, Action, Comedy) with lazy-loaded posters
- Debounced live search across movies and shows
- Detail modal with embedded YouTube trailer, cast, genres and match score
- Loading skeletons + error states everywhere
- Fully responsive, mobile-first layout

## Tech stack
React 18 · TypeScript · Vite · Tailwind CSS · React Query · React Router

## Getting started

```bash
# 1. install dependencies
npm install

# 2. add your TMDB key
cp .env.example .env
# then open .env and paste your key from
# https://www.themoviedb.org/settings/api

# 3. run the dev server
npm run dev
```

Open http://localhost:5173.

## Build for production
```bash
npm run build
npm run preview
```

## Live Demo
[streamflix-watch.vercel.app](https://streamflix-watch.vercel.app)

## Notes
- The TMDB API is **free** — create an account, request an API key under Settings → API.
- No backend required; everything runs in the browser.
