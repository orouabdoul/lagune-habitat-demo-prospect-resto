import { Heart, Menu, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useFavorites } from '../../hooks/useFavorites';
import { useLang } from '../../i18n';
import { cx } from '../../lib/format';
import { waLink } from '../../lib/whatsapp';
import { Logo } from '../brand/Logo';
import { btn } from '../ui/button';
import { LazySheet as Sheet } from '../ui/LazySheet';

export function Header() {
  const { t, lang, toggle } = useLang();
  const { favorites } = useFavorites();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const overHero = pathname === '/';
  const transparent = overHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const links = [
    { to: '/biens', label: t.nav.properties },
    { to: '/quartiers', label: t.nav.neighborhoods },
    { to: '/proprietaires', label: t.nav.owners },
  ];

  return (
    <header
      className={cx(
        'sticky top-0 z-40 transition-[background-color,box-shadow,color] duration-300',
        transparent
          ? 'bg-transparent text-white'
          : 'bg-sable-50/90 text-encre shadow-[0_1px_0_rgba(29,27,24,0.08)] backdrop-blur-xl',
      )}
    >
      <button type="button" onClick={() => document.getElementById('contenu')?.focus()} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-encre">
        {t.skip}
      </button>
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Link to="/" aria-label={`${t.nav.home} — Lagune Habitat`} className="shrink-0">
          <Logo light={transparent} />
        </Link>

        <nav aria-label="Principale" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cx(
                  'relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors',
                  transparent ? 'hover:bg-white/10' : 'hover:bg-sable-200/70',
                  isActive && (transparent ? 'bg-white/15' : 'bg-sable-200/80'),
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/#contact"
            className={cx('rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors', transparent ? 'hover:bg-white/10' : 'hover:bg-sable-200/70')}
          >
            {t.nav.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            className={cx(
              'grid h-10 min-w-10 place-items-center rounded-full px-2 text-[0.78rem] font-bold tracking-wider transition-colors',
              transparent ? 'hover:bg-white/10' : 'hover:bg-sable-200/70',
            )}
            aria-label={`${t.switchTo}`}
            lang={lang === 'fr' ? 'en' : 'fr'}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <Link
            to="/biens?fav=1"
            className={cx(
              'relative grid size-10 place-items-center rounded-full transition-colors',
              transparent ? 'hover:bg-white/10' : 'hover:bg-sable-200/70',
            )}
            aria-label={`${t.nav.favorites} (${favorites.length})`}
          >
            <Heart className="size-[1.15rem]" />
            {favorites.length > 0 && (
              <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-terre-700 text-[0.62rem] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>
          <a
            href={waLink(t.home.contactMessage, t)}
            target="_blank"
            rel="noopener"
            className={cx(btn('whatsapp', 'sm'), 'ml-1 max-sm:hidden')}
          >
            <MessageCircle className="size-4" />
            {t.nav.whatsapp}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={cx(
              'grid size-10 place-items-center rounded-full transition-colors lg:hidden',
              transparent ? 'hover:bg-white/10' : 'hover:bg-sable-200/70',
            )}
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} title={t.nav.menu}>
        <nav aria-label="Mobile" className="flex flex-col text-encre">
          {[{ to: '/', label: t.nav.home }, ...links].map((l) => (
            <Link key={l.to} to={l.to} className="border-b border-sable-200 py-4 font-serif text-[1.9rem] leading-none transition-colors hover:text-terre-700">
              {l.label}
            </Link>
          ))}
          <Link to="/#contact" onClick={() => setMenuOpen(false)} className="border-b border-sable-200 py-4 font-serif text-[1.9rem] leading-none hover:text-terre-700">
            {t.nav.contact}
          </Link>
          <a href={waLink(t.home.contactMessage, t)} target="_blank" rel="noopener" className={cx(btn('whatsapp', 'lg'), 'mt-6')}>
            <MessageCircle className="size-5" />
            {t.home.writeUs}
          </a>
        </nav>
      </Sheet>
    </header>
  );
}
