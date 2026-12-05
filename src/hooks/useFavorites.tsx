import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

const KEY = 'lh-favorites';

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface FavCtx {
  favorites: string[];
  isFavorite: (ref: string) => boolean;
  toggle: (ref: string) => void;
}

const Ctx = createContext<FavCtx | null>(null);

/** Favoris enregistrés sur l'appareil (aucun compte nécessaire). */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(read);

  const toggle = useCallback((ref: string) => {
    setFavorites((prev) => {
      const next = prev.includes(ref) ? prev.filter((r) => r !== ref) : [...prev, ref];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ favorites, isFavorite: (ref: string) => favorites.includes(ref), toggle }),
    [favorites, toggle],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useFavorites() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider');
  return ctx;
}
