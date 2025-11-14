import { Movie, TMDBListResponse } from '../types';

const API_KEY = process.env.TMDB_API_KEY;
if (!API_KEY) {
  console.warn('TMDB_API_KEY is not set. Set it in .env.local or Vercel environment variables.');
}

const BASE = 'https://api.themoviedb.org/3';
export const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

export async function fetchMovies(path: string, queryParams?: Record<string, string | number>) {
  const params = new URLSearchParams({ api_key: API_KEY ?? '', language: 'en-US', ...(queryParams as any) });
  const url = `${BASE}${path}?${params.toString()}`;
  const res = await fetch(url, { next: { revalidate: 60 * 10 } });
  if (!res.ok) throw new Error('TMDB fetch failed: ' + res.statusText);
  return (await res.json()) as TMDBListResponse<Movie>;
}

export async function fetchMovieDetails(id: string) {
  const url = `${BASE}/movie/${id}?api_key=${API_KEY}&language=en-US`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('TMDB movie detail fetch failed');
  return (await res.json()) as Movie;
}

export async function getHomeLists() {
  const [popular, topRated, upcoming] = await Promise.all([
    fetchMovies('/movie/popular'),
    fetchMovies('/movie/top_rated'),
    fetchMovies('/movie/upcoming'),
  ]);
  return {
    popular: popular.results,
    topRated: topRated.results,
    upcoming: upcoming.results,
  };
}
