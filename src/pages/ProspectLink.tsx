import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { btn } from '../components/ui/button';
import { site } from '../config/site';
import { useMeta } from '../hooks/useMeta';
import { formatPhone, normalizeWhatsapp } from '../lib/prospect';
import { pageUrl } from '../lib/whatsapp';

/**
 * OUTIL INTERNE (pour Amadou) — /lien-prospect
 * Génère le lien d'une démo personnalisée et le message de prospection à envoyer.
 * La page n'est liée nulle part sur le site.
 */
const landings = [
  { path: '/', label: 'Accueil (hero animé)' },
  { path: '/biens/LH-L-201', label: 'Un appartement en location (budget d\'entrée + visite)' },
  { path: '/biens?tx=meuble', label: 'Les meublés (résidences meublées)' },
  { path: '/proprietaires', label: 'Page Propriétaires' },
];

export default function ProspectLink() {
  useMeta('Lien prospect');
  const [name, setName] = useState('');
  const [wa, setWa] = useState('');
  const [landing, setLanding] = useState('/');
  const [copied, setCopied] = useState<'link' | 'msg' | null>(null);

  const number = normalizeWhatsapp(wa);
  const link = useMemo(() => {
    if (!name.trim()) return '';
    const sp = new URLSearchParams({ pour: name.trim() });
    if (number) sp.set('wa', number);
    const sep = landing.includes('?') ? '&' : '?';
    return `${pageUrl(landing)}${sep}${sp.toString()}`;
  }, [name, number, landing]);

  const message = link
    ? `Bonjour ${name.trim()},\n\nJe suis ${site.demo.author}, développeur web et mobile à Cotonou. J'ai préparé une maquette de site pour votre agence : recherche de biens par quartier et budget, fiches détaillées en FCFA, et demandes de visite qui arrivent directement sur votre WhatsApp.\n\nTestez-la ici (demandez une visite, vous recevrez le message) :\n${link}\n\nJe reste disponible pour en parler.`
    : '';

  async function copy(text: string, what: 'link' | 'msg') {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <p className="eyebrow">Outil interne · non affiché sur le site</p>
      <h1 className="mt-4 text-[clamp(2.4rem,5vw,3.6rem)] leading-none">Lien de démo personnalisé</h1>
      <p className="mt-3 max-w-xl text-gris">
        Le prospect voit « Maquette préparée pour <em>son nom</em> » et, si vous indiquez son WhatsApp, chaque demande de visite qu'il teste arrive sur son propre téléphone.
      </p>

      <div className="mt-10 grid gap-5 rounded-[1.5rem] bg-white p-6 ring-1 ring-sable-200 sm:p-8">
        <div>
          <label htmlFor="pl-name" className="label">Nom de l'agence ou du propriétaire *</label>
          <input id="pl-name" className="field" placeholder="Ex. Immo Plus Cotonou" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
        </div>
        <div>
          <label htmlFor="pl-wa" className="label">Son numéro WhatsApp (facultatif)</label>
          <input id="pl-wa" className="field" inputMode="tel" placeholder="Ex. 01 97 00 00 00" value={wa} onChange={(e) => setWa(e.target.value)} />
          <p className="mt-1.5 text-[0.8rem] text-gris">
            {wa && !number
              ? 'Numéro non reconnu : indiquez 10 chiffres (01…) ou le format international.'
              : number
                ? `Les demandes iront vers ${formatPhone(number)}.`
                : 'Vide : les demandes arrivent sur votre WhatsApp.'}
          </p>
        </div>
        <div>
          <label htmlFor="pl-landing" className="label">Page d'arrivée</label>
          <select id="pl-landing" className="field" value={landing} onChange={(e) => setLanding(e.target.value)}>
            {landings.map((l) => (
              <option key={l.path} value={l.path}>{l.label}</option>
            ))}
          </select>
        </div>
      </div>

      {link && (
        <div className="mt-6 space-y-5">
          <div className="rounded-[1.5rem] bg-lagune-50 p-6 ring-1 ring-lagune-100">
            <p className="label">Lien à envoyer</p>
            <p className="break-all font-mono text-[0.85rem] text-lagune-900">{link}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => copy(link, 'link')} className={btn('primary', 'sm')}>
                {copied === 'link' ? <Check className="size-4" /> : <Copy className="size-4" />} Copier le lien
              </button>
              <a href={link} target="_blank" rel="noopener" className={btn('outline', 'sm')}>
                <ExternalLink className="size-4" /> Voir l'aperçu
              </a>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-white p-6 ring-1 ring-sable-200">
            <p className="label">Message de prospection</p>
            <p className="whitespace-pre-line text-[0.92rem] leading-relaxed">{message}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => copy(message, 'msg')} className={btn('outline', 'sm')}>
                {copied === 'msg' ? <Check className="size-4" /> : <Copy className="size-4" />} Copier le message
              </button>
              {number && (
                <a href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" className={btn('whatsapp', 'sm')}>
                  <MessageCircle className="size-4" /> Envoyer sur son WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
