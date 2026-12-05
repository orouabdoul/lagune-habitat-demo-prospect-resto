import { useEffect } from 'react';
import { site } from '../config/site';
import { useLang } from '../i18n';

/** Met à jour le titre et la description de la page (SEO + partage). */
export function useMeta(title?: string, description?: string) {
  const { l } = useLang();
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : l(site.seo.title);
    const desc = description ?? l(site.seo.description);
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
  }, [title, description, l]);
}
