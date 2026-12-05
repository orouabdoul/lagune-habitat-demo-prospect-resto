import { ArrowUpRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '../../config/site';
import { useLang } from '../../i18n';
import { contactDisplay } from '../../lib/prospect';
import { waLink } from '../../lib/whatsapp';
import { LogoMark } from '../brand/Logo';

export function Footer() {
  const { t, l } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="grain bg-lagune-950 text-sable-200">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.2fr] md:py-20">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-10" />
            <span className="font-serif text-[1.7rem] text-white">
              Lagune <span className="italic text-terre-200">Habitat</span>
            </span>
          </div>
          <p className="mt-5 max-w-sm text-[0.92rem] leading-relaxed text-sable-200/80">{t.footer.about}</p>
          {site.demo.enabled && (
            <p className="mt-5 max-w-sm rounded-2xl border border-white/10 bg-white/5 p-4 text-[0.8rem] leading-relaxed text-sable-200/80">
              {t.demo.fictive} {t.demo.illustrative}
            </p>
          )}
        </div>

        <div>
          <h2 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-terre-200">{t.footer.explore}</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            <li><Link className="hover:text-white" to="/biens?tx=vente">{l({ fr: 'Acheter', en: 'Buy' })}</Link></li>
            <li><Link className="hover:text-white" to="/biens?tx=location">{l({ fr: 'Louer', en: 'Rent' })}</Link></li>
            <li><Link className="hover:text-white" to="/biens?tx=meuble">{l({ fr: 'Meublés', en: 'Furnished' })}</Link></li>
            <li><Link className="hover:text-white" to="/quartiers">{t.nav.neighborhoods}</Link></li>
            <li><Link className="hover:text-white" to="/proprietaires">{t.nav.owners}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-terre-200">{t.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-[0.92rem]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-terre-200" />
              {l(site.contact.address)}
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-terre-200" />
              <span>
                {site.contact.hours.map((h) => (
                  <span key={h.days.fr} className="block">
                    {l(h.days)} : {h.time ?? t.home.closed}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <a
                href={waLink(t.home.contactMessage, t)}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-whatsapp"
              >
                <MessageCircle className="size-4 text-whatsapp" />
                {contactDisplay()}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.78rem] text-sable-200/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · {t.footer.rights}{' '}
            <a href={`${import.meta.env.BASE_URL}credits.txt`} className="underline decoration-white/20 underline-offset-2 hover:text-white">
              {t.footer.credits}
            </a>
          </p>
          {site.demo.enabled && (
            <p>
              {t.footer.made} :{' '}
              <a href={site.demo.portfolio} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold text-white hover:text-terre-200">
                {site.demo.author}, {l(site.demo.authorRole)}
                <ArrowUpRight className="size-3.5" />
              </a>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
