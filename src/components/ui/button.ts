import { cx } from '../../lib/format';

type Variant = 'primary' | 'accent' | 'whatsapp' | 'outline' | 'ghost' | 'light' | 'glass';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,border-color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.82rem]',
  md: 'h-11 px-5 text-[0.9rem]',
  lg: 'h-13 px-7 text-[0.95rem]',
};

const variants: Record<Variant, string> = {
  primary: 'bg-lagune-800 text-sable-50 hover:bg-lagune-900 shadow-[0_10px_24px_-12px_rgba(14,79,76,0.7)]',
  accent: 'bg-terre-700 text-white hover:bg-terre-800 shadow-[0_10px_24px_-12px_rgba(164,74,42,0.7)]',
  whatsapp: 'bg-whatsapp text-lagune-950 hover:bg-[#3ee07a] shadow-[0_10px_24px_-12px_rgba(37,211,102,0.8)]',
  outline: 'border border-encre/15 bg-white/70 text-encre hover:border-encre/35 hover:bg-white',
  ghost: 'text-encre hover:bg-sable-200/70',
  light: 'bg-sable-50 text-encre hover:bg-white',
  glass: 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20',
};

export function btn(variant: Variant = 'primary', size: Size = 'md', extra?: string) {
  return cx(base, sizes[size], variants[variant], extra);
}
