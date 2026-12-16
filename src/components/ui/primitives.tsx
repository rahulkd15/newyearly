import { forwardRef, useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

/* ------------------------------------------------------------------ Logo */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="#4338ca" />
      <path d="M16 5l2.4 8.6L27 16l-8.6 2.4L16 27l-2.4-8.6L5 16l8.6-2.4z" fill="#f6d98a" />
      <circle cx="24.5" cy="7.5" r="1.6" fill="#f6d98a" opacity=".85" />
    </svg>
  );
}

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className={cn('text-[15px] font-extrabold tracking-[0.14em]', light ? 'text-white' : 'text-ink')}>NEWYEARLY</span>
    </span>
  );
}

/* ---------------------------------------------------------------- Button */
type Variant = 'primary' | 'dark' | 'secondary' | 'ghost' | 'danger' | 'soft';
type Size = 'sm' | 'md' | 'lg';

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    size === 'sm' && 'h-9 px-3.5 text-[13px]',
    size === 'md' && 'h-11 px-5 text-sm',
    size === 'lg' && 'h-13 px-7 text-[15px]',
    variant === 'primary' && 'bg-indigo-600 text-white shadow-[0_8px_20px_-8px_rgba(67,56,202,0.7)] hover:bg-indigo-700',
    variant === 'dark' && 'bg-ink text-white hover:bg-zinc-800',
    variant === 'secondary' && 'border border-line bg-white text-ink shadow-sm hover:border-zinc-300 hover:bg-zinc-50',
    variant === 'soft' && 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100',
    variant === 'ghost' && 'text-zinc-600 hover:bg-zinc-100 hover:text-ink',
    variant === 'danger' && 'bg-rose-600 text-white hover:bg-rose-700',
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading, className, children, disabled, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} disabled={disabled || loading} className={buttonClass(variant, size, className)} {...rest}>
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
});

/* ----------------------------------------------------------------- Forms */
export function Field({
  label,
  hint,
  error,
  children,
  className,
  right,
}: {
  label?: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
  className?: string;
  right?: ReactNode;
}) {
  return (
    <label className={cn('block', className)}>
      {(label || right) && (
        <span className="mb-1.5 flex items-center justify-between gap-2 text-[13px] font-semibold text-zinc-700">
          <span>{label}</span>
          {right}
        </span>
      )}
      {children}
      {error ? <span className="mt-1.5 block text-xs font-medium text-rose-600">{error}</span> : hint ? <span className="mt-1.5 block text-xs text-zinc-500">{hint}</span> : null}
    </label>
  );
}

const inputBase =
  'w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-zinc-400 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:bg-zinc-50 disabled:text-zinc-500';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(function Input(
  { className, invalid, ...rest },
  ref,
) {
  return <input ref={ref} className={cn(inputBase, 'h-11', invalid && 'border-rose-300 focus:border-rose-400 focus:ring-rose-100', className)} {...rest} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...rest }, ref) {
  return <textarea ref={ref} className={cn(inputBase, 'min-h-24 resize-y py-2.5 leading-relaxed', className)} {...rest} />;
});

export function Switch({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-40',
        checked ? 'bg-indigo-600' : 'bg-zinc-300',
      )}
    >
      <span className={cn('absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform', checked && 'translate-x-5')} />
    </button>
  );
}

export function SwitchRow({ label, hint, checked, onChange, disabled }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <div className={cn('flex items-center justify-between gap-4 py-2.5', disabled && 'opacity-50')}>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-zinc-500">{hint}</p>}
      </div>
      <Switch checked={checked} onChange={onChange} label={label} disabled={disabled} />
    </div>
  );
}

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  className,
}: {
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (v: T) => void;
  className?: string;
}) {
  const pillId = useId();
  return (
    <div className={cn('inline-flex w-full rounded-xl bg-zinc-100 p-1', className)} role="tablist">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn('relative flex-1 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200 active:scale-[0.97]', active ? 'text-ink' : 'text-zinc-500 hover:text-ink')}
          >
            {active && <motion.span layoutId={`seg-${pillId}`} className="absolute inset-0 rounded-lg bg-white shadow-sm" transition={{ type: 'spring', stiffness: 460, damping: 38 }} />}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------- Misc bits */
export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn('animate-spin text-indigo-600', className)} />;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-shimmer rounded-xl bg-zinc-200/70', className)} />;
}

export function Badge({ tone = 'neutral', children, className }: { tone?: 'neutral' | 'green' | 'amber' | 'indigo'; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase',
        tone === 'neutral' && 'bg-zinc-100 text-zinc-600',
        tone === 'green' && 'bg-emerald-50 text-emerald-700',
        tone === 'amber' && 'bg-amber-50 text-amber-700',
        tone === 'indigo' && 'bg-indigo-50 text-indigo-700',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Avatar({ name, src, size = 36, className }: { name: string; src?: string; size?: number; className?: string }) {
  const initial = (name.trim()[0] ?? '?').toUpperCase();
  return src ? (
    <img src={src} alt="" referrerPolicy="no-referrer" width={size} height={size} className={cn('shrink-0 rounded-full object-cover', className)} style={{ width: size, height: size }} />
  ) : (
    <span className={cn('inline-flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700', className)} style={{ width: size, height: size, fontSize: size * 0.4 }}>
      {initial}
    </span>
  );
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-300 bg-white/60 px-6 py-14 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">{icon}</div>
      <h3 className="font-display text-3xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function FullScreenLoader({ label }: { label?: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper">
      <LogoMark size={44} className="animate-pulse" />
      <p className="text-sm text-zinc-500">{label ?? 'Loading…'}</p>
    </div>
  );
}
