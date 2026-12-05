import { Images } from 'lucide-react';
import { lazy, Suspense, useRef, useState } from 'react';
import { useLang } from '../../i18n';
import { cx } from '../../lib/format';
import { Photo } from '../media/Photo';

const Lightbox = lazy(() => import('./Lightbox'));

interface GalleryProps {
  photos: string[];
  alt: string;
}

/** Galerie : carrousel à glisser sur mobile, mosaïque sur ordinateur, visionneuse plein écran. */
export function Gallery({ photos, alt }: GalleryProps) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const opened = useRef(false);
  if (viewer !== null) opened.current = true;

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const label = (i: number) => `${alt} — ${t.property.photoOf(i + 1, photos.length)}`;

  return (
    <>
      {/* Mobile : carrousel */}
      <div className="relative -mx-5 sm:mx-0 md:hidden">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto sm:rounded-3xl"
          aria-roledescription="carousel"
        >
          {photos.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setViewer(i)}
              className="aspect-[4/3] w-full shrink-0 snap-center"
              aria-label={label(i)}
            >
              <Photo name={p} alt="" priority={i === 0} sizes="100vw" className="size-full" />
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <>
            <span className="absolute bottom-3 right-8 rounded-full bg-black/55 px-3 py-1 text-[0.75rem] font-semibold text-white backdrop-blur sm:right-3" aria-live="polite">
              {index + 1} / {photos.length}
            </span>
            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5" aria-hidden>
              {photos.map((p, i) => (
                <span key={p} className={cx('h-1.5 rounded-full bg-white transition-all', i === index ? 'w-5' : 'w-1.5 opacity-60')} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Ordinateur : mosaïque */}
      <div
        className={cx(
          'relative hidden h-[min(560px,62vh)] gap-2 overflow-hidden rounded-[1.75rem] md:grid',
          photos.length >= 3 ? 'grid-cols-4 grid-rows-2' : photos.length === 2 ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        {photos.slice(0, 5).map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => setViewer(i)}
            className={cx(
              'group relative overflow-hidden bg-sable-200',
              photos.length >= 3 && i === 0 && 'col-span-2 row-span-2',
              photos.length === 3 && i > 0 && 'col-span-2',
              photos.length === 4 && i === 3 && 'col-span-2',
            )}
            aria-label={label(i)}
          >
            <Photo
              name={p}
              alt=""
              priority={i === 0}
              sizes={i === 0 ? '(min-width: 768px) 50vw, 100vw' : '25vw'}
              className="size-full transition duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
          </button>
        ))}
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => setViewer(0)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-[0.85rem] font-semibold shadow-lg backdrop-blur transition hover:bg-white"
          >
            <Images className="size-4" />
            {t.property.photos(photos.length)}
          </button>
        )}
      </div>

      {(viewer !== null || opened.current) && (
        <Suspense fallback={null}>
          <Lightbox photos={photos} alt={alt} start={viewer} onClose={() => setViewer(null)} />
        </Suspense>
      )}
    </>
  );
}
