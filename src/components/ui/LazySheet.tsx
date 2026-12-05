import { lazy, Suspense, useState, type ComponentProps } from 'react';
import type { Sheet as SheetType } from './Sheet';

const Sheet = lazy(() => import('./Sheet').then((m) => ({ default: m.Sheet })));

/**
 * Charge la feuille modale (et motion/react) seulement à la première ouverture.
 * Ensuite elle reste montée pour garder l'animation de fermeture.
 */
export function LazySheet(props: ComponentProps<typeof SheetType>) {
  const [wanted, setWanted] = useState(props.open);
  if (props.open && !wanted) setWanted(true);
  if (!wanted) return null;
  return (
    <Suspense fallback={null}>
      <Sheet {...props} />
    </Suspense>
  );
}
