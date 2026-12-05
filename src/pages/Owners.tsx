import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Photo } from '../components/media/Photo';
import { btn } from '../components/ui/button';
import { Reveal } from '../components/ui/Reveal';
import { kindLabels } from '../config/amenities';
import { useMeta } from '../hooks/useMeta';
import { useLang } from '../i18n';
import { openWhatsApp, waLink } from '../lib/whatsapp';
import type { PropertyKind } from '../types';

type Role = 'proprietaire' | 'agence' | 'residence';
type Tx = 'vente' | 'location' | 'meuble';

export default function Owners() {
  const { t, l } = useLang();
  useMeta(t.meta.owners, t.owners.lead);

  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('proprietaire');
  const [tx, setTx] = useState<Tx>('location');
  const [kind, setKind] = useState<PropertyKind>('appartement');
  const [place, setPlace] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !place.trim()) {
      setError(true);
      document.getElementById(!name.trim() ? 'o-name' : 'o-place')?.focus();
      return;
    }
    setError(false);
    let text = t.owners.message(name.trim(), t.owners.roles[role], t.owners.txOptions[tx], l(kindLabels[kind]), place.trim());
    if (details.trim()) text += `\n📝 ${details.trim()}`;
    const href = waLink(text, t);
    setSent(href);
    openWhatsApp(href);
  }

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden bg-lagune-950 text-white">
        <Photo name="ext-villa-cube" alt="" sizes="100vw" widths={[480, 960]} className="absolute inset-0 size-full opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-lagune-950 via-lagune-950/85 to-lagune-950/40" />
        <div className="container-x relative py-16 md:py-24">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-terre-200">{t.owners.eyebrow}</p>
            <h1 className="mt-4 text-[clamp(2.5rem,6vw,4.6rem)] leading-[0.98]">{t.owners.title}</h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/80">{t.owners.lead}</p>
          </Reveal>
        </div>
      </section>

      <div className="container-x mt-14 grid gap-12 lg:grid-cols-[1fr_480px] lg:gap-16">
        <div>
          <ol className="space-y-10">
            {t.owners.offer.map((o, i) => (
              <li key={o.title} className="grid grid-cols-[auto_1fr] gap-6 border-t border-encre/10 pt-8">
                <Reveal delay={i * 0.08}>
                  <span className="font-serif text-[3.2rem] italic leading-none text-terre-600">0{i + 1}</span>
                </Reveal>
                <Reveal delay={i * 0.08 + 0.05}>
                  <h2 className="text-[1.9rem] leading-none">{o.title}</h2>
                  <p className="mt-3 max-w-md leading-relaxed text-gris">{o.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:-mt-32">
          <div className="relative rounded-[1.75rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(4,28,27,0.55)] ring-1 ring-sable-200 sm:p-8">
            {sent ? (
              <div className="py-8 text-center" role="status">
                <CheckCircle2 className="mx-auto size-12 text-lagune-700" />
                <p className="mt-4 font-serif text-[1.7rem] leading-tight">{t.visit.sent}</p>
                <p className="mx-auto mt-2 max-w-xs text-[0.92rem] text-gris">{t.visit.sentText}</p>
                <a href={sent} target="_blank" rel="noopener" className={btn('whatsapp', 'md', 'mt-6')}>
                  <MessageCircle className="size-4" /> {t.visit.reopen}
                </a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div>
                  <h2 className="text-[2rem] leading-none">{t.owners.formTitle}</h2>
                  <p className="mt-2 text-[0.9rem] text-gris">{t.owners.formLead}</p>
                </div>
                <div>
                  <label htmlFor="o-name" className="label">{t.owners.name} *</label>
                  <input id="o-name" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error && !name.trim() ? true : undefined} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="o-role" className="label">{t.owners.role}</label>
                    <select id="o-role" className="field" value={role} onChange={(e) => setRole(e.target.value as Role)}>
                      {(Object.keys(t.owners.roles) as Role[]).map((r) => (
                        <option key={r} value={r}>{t.owners.roles[r]}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="o-tx" className="label">{t.owners.transaction}</label>
                    <select id="o-tx" className="field" value={tx} onChange={(e) => setTx(e.target.value as Tx)}>
                      {(Object.keys(t.owners.txOptions) as Tx[]).map((x) => (
                        <option key={x} value={x}>{t.owners.txOptions[x]}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="o-kind" className="label">{t.owners.kind}</label>
                    <select id="o-kind" className="field" value={kind} onChange={(e) => setKind(e.target.value as PropertyKind)}>
                      {(Object.keys(kindLabels) as PropertyKind[]).map((k) => (
                        <option key={k} value={k}>{l(kindLabels[k])}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="o-place" className="label">{t.owners.neighborhood} *</label>
                    <input id="o-place" className="field" placeholder={t.owners.neighborhoodPlaceholder} value={place} onChange={(e) => setPlace(e.target.value)} aria-invalid={error && !place.trim() ? true : undefined} />
                  </div>
                </div>
                <div>
                  <label htmlFor="o-details" className="label">{t.owners.details}</label>
                  <textarea id="o-details" rows={3} className="field resize-none" placeholder={t.owners.detailsPlaceholder} value={details} onChange={(e) => setDetails(e.target.value)} />
                </div>
                {error && <p className="text-[0.85rem] font-medium text-terre-700" role="alert">{t.owners.required}</p>}
                <button type="submit" className={btn('whatsapp', 'lg', 'w-full')}>
                  <MessageCircle className="size-5" /> {t.owners.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
