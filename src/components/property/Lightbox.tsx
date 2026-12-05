import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n';
import { Photo } from '../media/Photo';

/** Visionneuse plein écran (chargée à la demande). */
export default function Lightbox({ photos, alt, start, onClose }: { photos: string[]; alt: string; start: number | null; onClose: () => void }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const open = start !== null;

  useEffect(() => {
    if (start !== null) setI(start);
  }, [start]);

  const go = useCallback((d: number) => setI((v) => (v + d + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, go, onClose]);

  // Glisser du doigt
  const touchX = useRef<number | null>(null);

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[80] flex flex-col bg-lagune-950/95 text-white backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between p-4">
            <span className="text-sm font-semibold text-white/80" aria-live="polite">
              {i + 1} / {photos.length}
            </span>
            <button type="button" onClick={onClose} className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label={t.nav.close} autoFocus>
              <X className="size-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-2 pb-8 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={photos[i]}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="max-h-full w-full max-w-5xl"
              >
                <Photo name={photos[i]} alt={`${alt} — ${t.property.photoOf(i + 1, photos.length)}`} priority sizes="(min-width: 1024px) 960px, 100vw" className="mx-auto h-auto max-h-[78vh] w-auto max-w-full rounded-2xl bg-transparent object-contain" />
              </m.div>
            </AnimatePresence>
            {photos.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid" aria-label={t.property.prev}>
                  <ChevronLeft className="size-6" />
                </button>
                <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid" aria-label={t.property.next}>
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>
    </MotionConfig>
    </LazyMotion>
  );
}
