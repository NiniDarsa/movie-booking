import { useFetch } from "./useFetch";
import type { TMovieDetails } from "../types/movieDetails";

const API_URL = "https://movie-booking-mock-api.onrender.com/api";

export function useDetailedMovieInfo(title: string | null) {
  const url = title ? `${API_URL}/movies/${title}` : null;

  const { data } = useFetch<TMovieDetails>(url);

  return data?.data ?? null;
}
