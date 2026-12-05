import { MessageCircle } from 'lucide-react';
import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useLang } from '../../i18n';
import { cx } from '../../lib/format';
import { waLink } from '../../lib/whatsapp';
import { DemoBanner } from './DemoBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { ProspectWelcome } from './ProspectWelcome';

/** Remonte en haut à chaque nouvelle page, ou défile vers l'ancre (#contact). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 80);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function WhatsAppFab() {
  const { t } = useLang();
  const { pathname } = useLocation();
  // Les fiches ont leur propre barre d'action.
  if (pathname.startsWith('/biens/')) return null;
  return (
    <a
      href={waLink(t.home.contactMessage, t)}
      target="_blank"
      rel="noopener"
      aria-label={t.home.writeUs}
      className={cx(
        'fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] right-4 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-lagune-950 shadow-[0_14px_30px_-10px_rgba(4,28,27,0.55)] transition hover:scale-105 sm:hidden',
      )}
    >
      <MessageCircle className="size-6" />
    </a>
  );
}

function PageFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center" aria-busy="true">
      <span className="size-8 animate-spin rounded-full border-2 border-lagune-800 border-t-transparent" />
    </div>
  );
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <DemoBanner />
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFab />
      <ProspectWelcome />
    </>
  );
}
