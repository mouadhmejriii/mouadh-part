import { getFilms } from '../services/filmService.js';
import { useAsyncData } from './useAsyncData.js';

export function useFilms() {
  const { data, loading, error, reload } = useAsyncData(getFilms);
  return { films: data ?? [], loading, error, reload };
}
