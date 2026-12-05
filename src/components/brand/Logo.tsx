import { site } from '../../config/site';
import { cx } from '../../lib/format';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="16" fill="#0e4f4c" />
      <path d="M16 33 32 19l16 14" fill="none" stroke="#fbf8f2" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 44c4.5-3.5 8.5-3.5 13 0s8.5 3.5 13 0 6.5-2.4 8-1" fill="none" stroke="#d9774f" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="size-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={cx('font-serif text-[1.45rem] tracking-[-0.01em]', light ? 'text-white' : 'text-encre')}>
          {site.shortName}
          <span className={cx('italic', light ? 'text-terre-200' : 'text-terre-700')}> Habitat</span>
        </span>
      </span>
    </span>
  );
}
