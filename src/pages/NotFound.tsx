import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { btn } from '../components/ui/button';
import { useMeta } from '../hooks/useMeta';
import { useLang } from '../i18n';

export default function NotFound({ title }: { title?: 'property' }) {
  const { t } = useLang();
  const heading = title === 'property' ? t.property.notFoundTitle : t.notFound.title;
  useMeta(heading);
  return (
    <section className="container-x grid min-h-[65vh] place-items-center py-20 text-center">
      <div className="max-w-xl">
        <p className="font-serif text-[7rem] italic leading-none text-terre-600">404</p>
        <h1 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] leading-tight">{heading}</h1>
        <p className="mt-3 text-gris">{t.notFound.text}</p>
        <Link to="/biens" className={btn('primary', 'lg', 'mt-8')}>
          {t.nav.properties} <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
