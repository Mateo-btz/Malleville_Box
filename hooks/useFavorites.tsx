import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'malleville-box:favorites';

type FavoritesContextValue = {
  favoriteIds: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

// Garde la liste des favoris et la sauvegarde sur le téléphone,
// pour la retrouver au prochain lancement.
export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(raw => {
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
          setFavoriteIds(parsed.filter((id): id is number => typeof id === 'number'));
        }
      })
      .catch(err => console.warn('Impossible de lire les favoris', err))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return; // ne pas écraser la sauvegarde avant de l'avoir lue
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds))
      .catch(err => console.warn('Impossible de sauvegarder les favoris', err));
  }, [favoriteIds, loaded]);

  const toggleFavorite = useCallback((id: number) => {
    setFavoriteIds(ids => (ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]));
  }, []);

  const value = useMemo<FavoritesContextValue>(() => ({
    favoriteIds,
    isFavorite: (id: number) => favoriteIds.includes(id),
    toggleFavorite,
  }), [favoriteIds, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites doit être utilisé dans un FavoritesProvider');
  }
  return ctx;
}
