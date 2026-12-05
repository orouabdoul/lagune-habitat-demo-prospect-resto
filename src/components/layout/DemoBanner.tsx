import { ArrowUpRight } from 'lucide-react';
import { site } from '../../config/site';
import { useLang } from '../../i18n';
import { prospect } from '../../lib/prospect';

/** Bannière « Démo · site créé par Amadou », ou « Maquette préparée pour X » (démo personnalisée). */
export function DemoBanner() {
  const { t, lang } = useLang();
  if (!site.demo.enabled) return null;

  const pitch = prospect
    ? t.demo.prospectPitch(prospect.name)
    : lang === 'fr'
      ? `Bonjour Amadou, j'ai vu la démo ${site.name} et j'aimerais un site pour mon activité immobilière.`
      : `Hello Amadou, I saw the ${site.name} demo and I'd like a website for my real estate business.`;
  const href = `https://wa.me/${site.demo.authorWhatsapp}?text=${encodeURIComponent(pitch)}`;

  return (
    <div className="relative z-50 bg-encre text-[0.78rem] text-sable-100">
      <div className="container-x flex min-h-9 items-center justify-between gap-3 py-1.5">
        <p className="flex min-w-0 items-center gap-2">
          <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-terre-500" aria-hidden />
          {prospect ? (
            <span className="truncate">
              {t.demo.prospectFor} <strong className="font-semibold text-white">{prospect.name}</strong>
              <span className="hidden sm:inline"> · {t.demo.prospectFictive} · {t.demo.by} {site.demo.author}</span>
            </span>
          ) : (
            <span className="truncate">
              <strong className="font-semibold text-white">{t.demo.banner}</strong>
              <span className="hidden sm:inline">
                {' '}
                · {t.demo.by}{' '}
                <a href={site.demo.portfolio} target="_blank" rel="noopener" className="underline decoration-white/30 underline-offset-2 hover:decoration-white">
                  {site.demo.author}
                </a>
              </span>
              <span className="sm:hidden"> · Amadou</span>
            </span>
          )}
        </p>
        <a href={href} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-1 font-semibold text-terre-200 hover:text-white">
          {prospect ? t.demo.prospectTalk : t.demo.contact}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
