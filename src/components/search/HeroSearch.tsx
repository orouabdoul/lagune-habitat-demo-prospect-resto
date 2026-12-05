import { Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { budgetSteps, transactionVerbs } from '../../config/amenities';
import { neighborhoods } from '../../config/neighborhoods';
import { useLang } from '../../i18n';
import { emptyFilters, serializeFilters } from '../../lib/filters';
import { cx, formatBudget } from '../../lib/format';
import type { NeighborhoodId, Transaction } from '../../types';
import { btn } from '../ui/button';

const TX: Transaction[] = ['location', 'vente', 'meuble'];

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  dark = false,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  dark?: boolean;
}) {
  return (
    <div role="radiogroup" aria-label={label} className={cx('inline-flex rounded-full p-1', dark ? 'bg-white/10' : 'bg-sable-100 ring-1 ring-sable-200')}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cx(
              'relative rounded-full px-4 py-2 text-[0.85rem] font-semibold transition sm:px-5',
              active ? 'bg-lagune-800 text-white shadow' : dark ? 'text-white/80 hover:text-white' : 'text-gris hover:text-encre',
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function HeroSearch() {
  const { t, l, lang } = useLang();
  const navigate = useNavigate();
  const [tx, setTx] = useState<Transaction>('location');
  const [q, setQ] = useState<NeighborhoodId | ''>('');
  const [max, setMax] = useState(0);
  const [beds, setBeds] = useState(0);

  function submit(e: FormEvent) {
    e.preventDefault();
    const sp = serializeFilters({
      ...emptyFilters,
      tx,
      q: q || undefined,
      max: max || undefined,
      beds: beds || undefined,
    });
    navigate(`/biens?${sp.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[1.75rem] bg-sable-50/95 p-3 text-encre shadow-[0_40px_80px_-30px_rgba(4,28,27,0.65)] ring-1 ring-white/40 backdrop-blur-xl sm:p-4"
      aria-label={t.search.title}
    >
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <Segmented
          label={t.search.title}
          value={tx}
          onChange={(v) => {
            setTx(v);
            setMax(0);
          }}
          options={TX.map((v) => ({ value: v, label: l(transactionVerbs[v]) }))}
        />
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_0.9fr_auto]">
        <div>
          <label htmlFor="hs-q" className="sr-only">{t.search.neighborhood}</label>
          <select id="hs-q" className="field h-13" value={q} onChange={(e) => setQ(e.target.value as NeighborhoodId | '')}>
            <option value="">{t.search.anyNeighborhood}</option>
            {neighborhoods.map((n) => (
              <option key={n.id} value={n.id}>{n.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hs-max" className="sr-only">{t.search.budget}</label>
          <select id="hs-max" className="field h-13" value={max} onChange={(e) => setMax(Number(e.target.value))}>
            <option value={0}>{t.search.budget} · {t.search.anyBudget}</option>
            {budgetSteps[tx].map((b) => (
              <option key={b} value={b}>≤ {formatBudget(b, lang)}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hs-beds" className="sr-only">{t.search.bedrooms}</label>
          <select id="hs-beds" className="field h-13" value={beds} onChange={(e) => setBeds(Number(e.target.value))}>
            <option value={0}>{t.search.bedrooms} · {t.search.any}</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n}+ {t.search.bedrooms.toLowerCase()}</option>
            ))}
          </select>
        </div>
        <button type="submit" className={btn('accent', 'lg', 'h-13 w-full sm:col-span-2 lg:col-span-1 lg:w-auto')}>
          <Search className="size-[1.1rem]" />
          {t.search.submit}
        </button>
      </div>
    </form>
  );
}
