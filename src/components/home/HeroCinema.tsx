import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { HERO_SHOT_MS, heroShots } from '../../config/hero';
import { neighborhoodById } from '../../config/neighborhoods';
import { propertyByRef } from '../../config/properties';
import { useLang } from '../../i18n';
import { cx, formatPrice } from '../../lib/format';
import { photoSrc } from '../media/Photo';

const FADE_MS = 1600;

/** Connexion lente ou mode économie de données : on garde une seule image. */
function slowConnection() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType ?? ''));
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Fond du hero « comme une vidéo » : plans successifs en fondu enchaîné avec un lent
 * mouvement de caméra (Ken Burns), barre de progression type « stories »,
 * légende cliquable vers le bien. Sans fichier vidéo : quelques photos WebP,
 * chargées après la page, et rien de plus sur connexion lente.
 */
export function HeroCinema() {
  const { t, l, lang } = useLang();
  const n = heroShots.length;
  const [reduced] = useState(prefersReducedMotion);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [extra, setExtra] = useState(false);
  const [loaded, setLoaded] = useState<boolean[]>(() => heroShots.map(() => false));
  const [visible, setVisible] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [run, setRun] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const paused = userPaused || !visible || hidden;
  const playing = !reduced && extra && !paused;

  // Les plans suivants ne se chargent qu'une fois la page affichée.
  useEffect(() => {
    if (slowConnection()) return;
    let timer = 0;
    const go = () => (timer = window.setTimeout(() => setExtra(true), 1200));
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', go);
    };
  }, []);

  // Pause hors écran ou onglet masqué (batterie et données).
  useEffect(() => {
    const el = rootRef.current;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    if (el) io.observe(el);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const goTo = (i: number) => {
    if (i === index) return;
    setPrev(index);
    setIndex(i);
  };

  // Avance automatique, seulement si le plan suivant est chargé.
  useEffect(() => {
    if (!playing) return;
    setRun((r) => r + 1);
    const next = (index + 1) % n;
    const id = window.setTimeout(() => {
      if (loaded[next]) goTo(next);
    }, HERO_SHOT_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, playing, loaded]);

  const shot = heroShots[index];
  const p = shot.ref ? propertyByRef(shot.ref) : undefined;
  const hood = p ? neighborhoodById[p.neighborhood] : shot.hood ? neighborhoodById[shot.hood] : undefined;
  const href = p ? `/biens/${p.ref}` : `/biens?q=${shot.hood}`;

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden" aria-roledescription="carousel" aria-label={t.home.heroReel}>
      {heroShots.map((s, i) => {
        if (i > 0 && !extra) return null;
        const active = i === index;
        const behind = i === prev;
        return (
          <div
            key={s.photo}
            aria-hidden={!active}
            className={cx(
              'absolute inset-0 transition-opacity ease-out',
              active ? 'z-[2] opacity-100' : behind ? 'z-[1] opacity-100' : 'z-0 opacity-0',
            )}
            style={{ transitionDuration: `${FADE_MS}ms` }}
          >
            <img
              src={photoSrc(s.photo, 960)}
              srcSet={`${photoSrc(s.photo, 480)} 480w, ${photoSrc(s.photo, 960)} 960w, ${photoSrc(s.photo, 1440)} 1440w`}
              sizes="100vw"
              alt=""
              width={1440}
              height={960}
              decoding="async"
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
              onLoad={() => setLoaded((arr) => (arr[i] ? arr : arr.map((v, j) => (j === i ? true : v))))}
              className={cx(
                'size-full bg-lagune-900 object-cover will-change-transform',
                !reduced && (active || behind) && `kb kb-${s.move}`,
              )}
              style={{ objectPosition: s.focus, animationPlayState: paused ? 'paused' : 'running' }}
            />
          </div>
        );
      })}

      {/* Étalonnage cinéma : dégradés, vignette, grain */}
      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-b from-lagune-950/75 via-lagune-950/20 to-lagune-950/90" />
      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-lagune-950/65 via-lagune-950/10 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(4,28,27,0.55))]" />
      <div className="grain pointer-events-none absolute inset-0 z-[3]" />

      {/* Progression + pause (contenu animé : contrôle requis pour l'accessibilité) */}
      {extra && !reduced && (
        <div className="container-x absolute inset-x-0 top-[calc(68px+14px)] z-[5] flex items-center gap-3">
          <div className="flex flex-1 gap-1.5">
            {heroShots.map((s, i) => (
              <button
                key={s.photo}
                type="button"
                onClick={() => goTo(i)}
                className="group relative h-6 flex-1"
                aria-label={`${t.home.shot} ${i + 1} / ${n} — ${l(s.label)}`}
                aria-current={i === index}
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition group-hover:bg-white/40">
                  <span
                    key={i === index ? `${index}-${run}` : 'idle'}
                    className={cx('absolute inset-y-0 left-0 rounded-full bg-white', i < index && 'w-full', i > index && 'w-0', i === index && 'hero-progress')}
                    style={i === index ? { animationDuration: `${HERO_SHOT_MS}ms`, animationPlayState: paused ? 'paused' : 'running' } : undefined}
                  />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            className="grid size-8 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
            aria-label={userPaused ? t.home.play : t.home.pause}
          >
            {userPaused ? <Play className="size-3.5 fill-current" /> : <Pause className="size-3.5 fill-current" />}
          </button>
        </div>
      )}

      {/* Légende du plan, cliquable (ordinateur) */}
      <Link
        key={shot.photo}
        to={href}
        className="hero-caption group absolute top-[calc(68px+4.25rem)] right-[max(2rem,calc((100vw_-_1240px)/2_+_2rem))] z-[5] hidden w-72 rounded-2xl border border-white/15 bg-lagune-950/45 p-4 text-white backdrop-blur-md transition hover:bg-lagune-950/60 xl:block"
      >
        <span className="flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-terre-200">
          {t.home.onShow}
          <span className="tabular-nums text-white/60">
            {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </span>
        <span className="mt-2 block font-serif text-[1.35rem] leading-tight">{l(shot.label)}</span>
        <span className="mt-1.5 flex items-center justify-between gap-3 text-[0.82rem] text-white/75">
          <span className="truncate">
            {hood?.name}
            {p && <> · <strong className="font-semibold text-white">{formatPrice(p, lang, t)}</strong></>}
          </span>
          <ArrowUpRight className="size-4 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}
