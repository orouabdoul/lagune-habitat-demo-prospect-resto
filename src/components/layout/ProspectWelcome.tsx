import { ArrowRight, X } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router';
import { useLang } from '../../i18n';
import { cx } from '../../lib/format';
import { prospect } from '../../lib/prospect';
import { btn } from '../ui/button';

const KEY = 'lh-welcome-seen';

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** Carte d'accueil d'une démo personnalisée : invite le prospect à tester une demande de visite. */
export function ProspectWelcome() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(() => !!prospect && !seen());
  if (!prospect || !open) return null;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  };
  const onProperty = pathname.startsWith('/biens/');

  return (
    <div
      role="status"
      className={cx(
        'hero-fade fixed inset-x-3 z-40 rounded-2xl bg-sable-50 p-5 text-encre shadow-[0_30px_60px_-20px_rgba(4,28,27,0.55)] ring-1 ring-sable-200 sm:inset-x-auto sm:left-6 sm:max-w-sm',
        onProperty ? 'bottom-24 lg:bottom-6' : 'bottom-24 sm:bottom-6',
      )}
      style={{ '--d': '1.2s' } as CSSProperties}
    >
      <button type="button" onClick={close} className="absolute right-2 top-2 grid size-9 place-items-center rounded-full text-gris hover:bg-sable-200 hover:text-encre" aria-label={t.demo.welcomeClose}>
        <X className="size-4" />
      </button>
      <p className="pr-8 font-serif text-[1.5rem] leading-tight">{t.demo.welcomeTitle(prospect.name)}</p>
      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-encre/75">
        {t.demo.welcomeText} <strong className="font-semibold text-encre">{prospect.whatsapp ? t.demo.welcomeToYou : t.demo.welcomeToAmadou}</strong>
      </p>
      {!onProperty && (
        <Link to="/biens/LH-L-201" onClick={close} className={btn('primary', 'sm', 'mt-4')}>
          {t.demo.welcomeCta} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
