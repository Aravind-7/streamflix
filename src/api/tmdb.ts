import type { Movie, MovieDetail } from "../types";

const KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const BASE = "https://api.themoviedb.org/3";

export const IMG = (path: string | null, size: "w500" | "original" = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : "";

async function get<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  if (!KEY) throw new Error("Missing VITE_TMDB_API_KEY. Copy .env.example to .env and add your key.");
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB request failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export const tmdb = {
  trending: () => get<{ results: Movie[] }>("/trending/all/week").then((r) => r.results),
  topRated: () => get<{ results: Movie[] }>("/movie/top_rated").then((r) => r.results),
  popularTv: () => get<{ results: Movie[] }>("/tv/popular").then((r) => r.results),
  action: () =>
    get<{ results: Movie[] }>("/discover/movie", { with_genres: "28" }).then((r) => r.results),
  comedy: () =>
    get<{ results: Movie[] }>("/discover/movie", { with_genres: "35" }).then((r) => r.results),
  search: (query: string) =>
    get<{ results: Movie[] }>("/search/multi", { query }).then((r) =>
      r.results.filter((m) => m.poster_path)
    ),
  detail: (id: number) =>
    get<MovieDetail>(`/movie/${id}`, { append_to_response: "credits,videos" }),
};
