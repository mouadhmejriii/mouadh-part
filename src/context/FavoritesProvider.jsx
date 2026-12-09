import { useCallback, useEffect, useMemo, useState } from 'react';
import { FavoritesContext } from './favoritesContext.js';

const STORAGE_KEY = 'cinetech:favoris';

function lireFavoris() {
  try {
    const valeur = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(valeur) ? valeur.map(String) : [];
  } catch {
    return [];
  }
}

function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(lireFavoris);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      return;
    }
  }, [favoriteIds]);

  const isFavorite = useCallback((id) => favoriteIds.includes(String(id)), [favoriteIds]);

  const toggleFavorite = useCallback((id) => {
    const cle = String(id);
    setFavoriteIds((ids) => (ids.includes(cle) ? ids.filter((x) => x !== cle) : [...ids, cle]));
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavoriteIds((ids) => ids.filter((x) => x !== String(id)));
  }, []);

  const keepOnlyExisting = useCallback((existingIds) => {
    const existants = new Set(existingIds.map(String));
    setFavoriteIds((ids) => {
      const restants = ids.filter((id) => existants.has(id));
      return restants.length === ids.length ? ids : restants;
    });
  }, []);

  const value = useMemo(
    () => ({
      favoriteIds,
      count: favoriteIds.length,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      keepOnlyExisting,
    }),
    [favoriteIds, isFavorite, toggleFavorite, removeFavorite, keepOnlyExisting],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export default FavoritesProvider;
