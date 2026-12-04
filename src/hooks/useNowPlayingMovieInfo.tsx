import { useFetch } from "./useFetch";
import type { TMovie } from "../types/movies";

const API_URL = "https://movie-booking-mock-api.onrender.com/api";

export function useNowPlayingMovieInfo() {
  const { data, loading, error } = useFetch<TMovie[]>(
    `${API_URL}/movies/now-playing`,
  );

  const movies = data?.data ?? [];

  return [movies, loading, error] as const;
}
