import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { neighborhoodById } from '../../config/neighborhoods';
import { site } from '../../config/site';
import { useLang } from '../../i18n';
import {
  addDays,
  cx,
  formatAmount,
  formatLongDate,
  nightsBetween,
  parseISODate,
  toISODate,
} from '../../lib/format';
import { openWhatsApp, pageUrl, waLink } from '../../lib/whatsapp';
import type { Property } from '../../types';
import { btn } from '../ui/button';

/**
 * Demande de visite (vente / location) ou de réservation (meublé),
 * envoyée sous forme de message WhatsApp prérempli.
 */
export function RequestForm({ p, formId }: { p: Property; formId: string }) {
  const { t, l, lang } = useLang();
  const booking = p.transaction === 'meuble';
  const minNights = p.terms?.minNights ?? 1;
  const today = useMemo(() => new Date(), []);
  const minDate = toISODate(addDays(today, 1));
  const maxDate = toISODate(addDays(today, site.visits.maxDaysAhead));

  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(Math.min(2, p.guests ?? 2));
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentHref, setSentHref] = useState<string | null>(null);

  const clear = (...keys: string[]) =>
    setErrors((e) => {
      if (!keys.some((k) => e[k])) return e;
      const n = { ...e };
      keys.forEach((k) => delete n[k]);
      return n;
    });

  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
  const place = neighborhoodById[p.neighborhood].name;
  const title = l(p.title);

  function validate() {
    const e: Record<string, string> = {};
    if (booking) {
      if (!checkIn) e.checkIn = t.visit.errors.date;
      if (!checkOut) e.checkOut = t.visit.errors.date;
      else if (nights <= 0) e.checkOut = t.visit.errors.checkOut;
      else if (nights < minNights) e.checkOut = t.visit.errors.minNights(minNights);
    } else {
      if (!date) e.date = t.visit.errors.date;
      else if (site.visits.closedWeekdays.includes(parseISODate(date).getDay())) e.date = t.visit.errors.closed;
      if (!slot) e.slot = t.visit.errors.slot;
    }
    if (!name.trim()) e.name = t.visit.errors.name;
    return e;
  }

  function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = document.getElementById(`${formId}-${Object.keys(e)[0]}`);
      first?.focus();
      return;
    }
    let text: string;
    if (booking) {
      text = t.visit.bookMessage(
        p.ref,
        title,
        place,
        formatLongDate(checkIn, lang, false),
        formatLongDate(checkOut, lang, false),
        t.visit.nights(nights),
        guests,
        name.trim(),
      );
    } else {
      const s = site.visits.slots.find((x) => x.id === slot)!;
      text = t.visit.visitMessage(p.ref, title, place, formatLongDate(date, lang), `${l(s.label)} (${s.time})`, name.trim());
    }
    if (note.trim()) text += `\n📝 ${t.visit.noteLabel} : ${note.trim()}`;
    text += `\n🔗 ${pageUrl(`/biens/${p.ref}`)}`;
    const href = waLink(text, t);
    setSentHref(href);
    openWhatsApp(href);
  }

  if (sentHref) {
    return (
      <div className="py-4 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-lagune-700" />
        <p className="mt-4 font-serif text-[1.6rem] leading-tight">{t.visit.sent}</p>
        <p className="mx-auto mt-2 max-w-xs text-[0.92rem] text-gris">{t.visit.sentText}</p>
        <a href={sentHref} target="_blank" rel="noopener" className={btn('whatsapp', 'md', 'mt-6')}>
          <MessageCircle className="size-4" /> {t.visit.reopen}
        </a>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${formId}-${k}-err`} className="mt-1.5 text-[0.8rem] font-medium text-terre-700">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: string) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${formId}-${k}-err` : undefined,
  });

  return (
    <form id={formId} onSubmit={submit} noValidate className="space-y-5">
      {booking ? (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${formId}-checkIn`} className="label">{t.visit.checkIn}</label>
              <input
                id={`${formId}-checkIn`}
                type="date"
                className="field"
                min={minDate}
                max={maxDate}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  clear('checkIn', 'checkOut');
                  if (e.target.value && (!checkOut || nightsBetween(e.target.value, checkOut) < minNights)) {
                    setCheckOut(toISODate(addDays(parseISODate(e.target.value), minNights)));
                  }
                }}
                {...aria('checkIn')}
              />
              {err('checkIn')}
            </div>
            <div>
              <label htmlFor={`${formId}-checkOut`} className="label">{t.visit.checkOut}</label>
              <input
                id={`${formId}-checkOut`}
                type="date"
                className="field"
                min={checkIn ? toISODate(addDays(parseISODate(checkIn), minNights)) : minDate}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  clear('checkOut');
                }}
                {...aria('checkOut')}
              />
              {err('checkOut')}
            </div>
          </div>
          <div>
            <label htmlFor={`${formId}-guests`} className="label">{t.visit.guests}</label>
            <select id={`${formId}-guests`} className="field" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
              {Array.from({ length: p.guests ?? 2 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          {nights > 0 && nights >= minNights && (
            <div className="flex items-center justify-between rounded-2xl bg-lagune-50 px-4 py-3 ring-1 ring-lagune-100">
              <div>
                <p className="text-[0.78rem] font-semibold text-gris">{t.visit.estimate} · {t.visit.nights(nights)}</p>
                <p className="text-[0.72rem] text-gris">{t.visit.estimateNote}</p>
              </div>
              <p className="whitespace-nowrap text-lg font-bold text-lagune-800">{formatAmount(nights * p.price, lang)}</p>
            </div>
          )}
        </>
      ) : (
        <>
          <div>
            <label htmlFor={`${formId}-date`} className="label">{t.visit.date}</label>
            <input
              id={`${formId}-date`}
              type="date"
              className="field"
              min={minDate}
              max={maxDate}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                clear('date');
              }}
              {...aria('date')}
            />
            {date && !errors.date && (
              <p className="mt-1.5 text-[0.8rem] text-gris">{formatLongDate(date, lang)}</p>
            )}
            {err('date')}
          </div>
          <fieldset>
            <legend className="label">{t.visit.slot}</legend>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" id={`${formId}-slot`} tabIndex={-1} {...aria('slot')}>
              {site.visits.slots.map((s) => (
                <label
                  key={s.id}
                  className={cx(
                    'cursor-pointer rounded-2xl border px-2 py-3 text-center transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-terre-600',
                    slot === s.id
                      ? 'border-lagune-800 bg-lagune-800 text-white'
                      : 'border-sable-300 bg-white hover:border-sable-400',
                  )}
                >
                  <input type="radio" name={`${formId}-slot`} value={s.id} checked={slot === s.id} onChange={() => {
                      setSlot(s.id);
                      clear('slot');
                    }} className="sr-only" />
                  <span className="block text-[0.85rem] font-semibold">{l(s.label)}</span>
                  <span className={cx('block text-[0.72rem]', slot === s.id ? 'text-white/75' : 'text-gris')}>{s.time}</span>
                </label>
              ))}
            </div>
            {err('slot')}
          </fieldset>
        </>
      )}

      <div>
        <label htmlFor={`${formId}-name`} className="label">{t.visit.name}</label>
        <input
          id={`${formId}-name`}
          className="field"
          autoComplete="name"
          placeholder={t.visit.namePlaceholder}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clear('name');
          }}
          {...aria('name')}
        />
        {err('name')}
      </div>
      <div>
        <label htmlFor={`${formId}-note`} className="label">{t.visit.note}</label>
        <textarea
          id={`${formId}-note`}
          rows={2}
          className="field resize-none"
          placeholder={t.visit.notePlaceholder}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      <button type="submit" className={btn('whatsapp', 'lg', 'w-full')}>
        <MessageCircle className="size-5" />
        {t.visit.submit}
      </button>
      <p className="text-center text-[0.75rem] text-gris">{t.property.prefilled(p.ref)}</p>
    </form>
  );
}
