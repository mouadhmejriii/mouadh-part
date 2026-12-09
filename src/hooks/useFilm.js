import { useCallback } from 'react';
import { getFilmById } from '../services/filmService.js';
import { useAsyncData } from './useAsyncData.js';

export function useFilm(id) {
  const load = useCallback(() => getFilmById(id), [id]);
  const { data, loading, error, reload } = useAsyncData(load);
  return { film: data, loading, error, reload };
}
