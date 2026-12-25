import { Reveal } from '@/components/ui/motion';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Eye, X } from 'lucide-react';
import ThemeThumb from '@/components/greeting/ThemeThumb';
import GreetingSite from '@/components/greeting/GreetingSite';
import PhoneFrame from '@/components/ui/PhoneFrame';
import { Button } from '@/components/ui/primitives';
import { THEMES, THEME_KINDS, getTheme, type ThemeKind } from '@/data/themes';
import { sampleSite } from '@/data/sample';
import type { Relationship } from '@/types';
import { cn } from '@/utils/cn';

export interface PreviewOpts {
  recipient?: string;
  sender?: string;
  relationship?: Relationship;
  description?: string;
  pages?: number;
}

const KIND_COUNTS = THEME_KINDS.map((k) => ({ ...k, count: THEMES.filter((t) => t.kind === k.id).length }));

/** Category chips. `first` is an extra choice in front of the categories (e.g. "All"). */
export function ThemeFilter<F extends string>({ value, onChange, first }: { value: F | ThemeKind; onChange: (v: F | ThemeKind) => void; first: { id: F; label: string; count: number }[] }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter themes by type">
      {[...first, ...KIND_COUNTS].map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          aria-pressed={value === o.id}
          className={cn('shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 active:scale-95', value === o.id ? 'border-ink bg-ink text-white' : 'border-line bg-white text-zinc-600 hover:border-zinc-400 hover:text-ink')}
        >
          {o.label} <span className={cn('ml-1 text-xs font-medium', value === o.id ? 'text-white/65' : 'text-zinc-400')}>{o.count}</span>
        </button>
      ))}
    </div>
  );
}

export function ThemeGallery({
  selectedId,
  onSelect,
  onPreview,
  recipient,
  selectLabel = 'Select theme',
}: {
  selectedId?: string;
  onSelect: (id: string) => void;
  onPreview: (id: string) => void;
  recipient?: string;
  selectLabel?: string;
}) {
  const [kind, setKind] = useState<'all' | ThemeKind>('all');
  return (
    <>
    <div className="mb-6">
      <ThemeFilter value={kind} onChange={setKind} first={[{ id: 'all', label: 'All', count: THEMES.length }]} />
    </div>
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {THEMES.filter((t) => kind === 'all' || t.kind === kind).map((t, i) => {
        const selected = t.id === selectedId;
        return (
          <Reveal key={t.id} y={36} delay={(i % 3) * 0.08} className="h-full">
          <article className={cn('flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition', selected ? 'border-indigo-500 ring-4 ring-indigo-100' : 'border-line hover:shadow-[0_20px_40px_-24px_rgba(28,26,36,0.35)]')}>
            <button type="button" onClick={() => onPreview(t.id)} className="relative block text-left" aria-label={`Preview ${t.name}`}>
              <ThemeThumb themeId={t.id} name={recipient} />
              {selected && (
                <span className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg">
                  <Check size={16} strokeWidth={3} />
                </span>
              )}
            </button>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-bold text-ink">{t.name}</h3>
              <p className="text-xs font-semibold text-indigo-600">{t.tagline}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500">{t.description}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1" onClick={() => onPreview(t.id)}>
                  <Eye size={14} /> Preview
                </Button>
                <Button variant={selected ? 'soft' : 'primary'} size="sm" className="flex-1" onClick={() => onSelect(t.id)}>
                  {selected ? (<><Check size={14} /> Selected</>) : selectLabel}
                </Button>
              </div>
            </div>
          </article>
          </Reveal>
        );
      })}
    </div>
    </>
  );
}

export function ThemePreviewModal({
  themeId,
  opts,
  onClose,
  onSelect,
  selectLabel = 'Select this theme',
}: {
  themeId: string | null;
  opts?: PreviewOpts;
  onClose: () => void;
  onSelect: (id: string) => void;
  selectLabel?: string;
}) {
  const site = useMemo(() => (themeId ? sampleSite(themeId, opts) : null), [themeId, opts]);
  const theme = themeId ? getTheme(themeId) : null;
  return (
    <AnimatePresence>
      {themeId && site && theme && (
        <motion.div className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/85" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button onClick={onClose} className="absolute top-4 right-4 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25" aria-label="Close preview">
            <X size={20} />
          </button>
          <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-4 lg:flex-row lg:gap-14">
            <div className="hidden max-w-xs text-white lg:block">
              <p className="text-xs font-bold tracking-widest text-indigo-200 uppercase">Theme preview</p>
              <h2 className="mt-2 font-display text-5xl font-semibold">{theme.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{theme.description}</p>
              <Button className="mt-6" onClick={() => onSelect(theme.id)}>{selectLabel}</Button>
            </div>
            <PhoneFrame className="h-[min(78dvh,720px)] w-[min(86vw,340px)] shrink-0">
              <GreetingSite key={themeId} site={site} />
            </PhoneFrame>
            <Button className="lg:hidden" onClick={() => onSelect(theme.id)}>{selectLabel}: {theme.name}</Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
