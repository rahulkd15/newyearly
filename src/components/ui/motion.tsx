import { useId, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

/** One easing curve used everywhere so the whole site feels the same: fast start, soft landing. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Smoothly opens / closes its content (height + fade) instead of popping in. */
export function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="collapse"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ height: { duration: 0.32, ease: EASE }, opacity: { duration: 0.24 } }}
          style={{ overflow: 'hidden' }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** FAQ-style list: tapping a question slides the answer open and rotates the arrow. */
export function Accordion({ items, initialOpen = 0, className }: { items: { q: string; a: string }[]; initialOpen?: number | null; className?: string }) {
  const [open, setOpen] = useState<number | null>(initialOpen);
  const base = useId();
  return (
    <div className={cn('divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white', className)}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              id={`${base}-b${i}`}
              aria-controls={`${base}-p${i}`}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-zinc-50/80 active:bg-zinc-100/70"
            >
              <span className="font-semibold text-ink">{f.q}</span>
              <ChevronDown size={18} className={cn('shrink-0 text-zinc-400 transition-transform duration-300 ease-out', isOpen && 'rotate-180 text-indigo-500')} />
            </button>
            {/* always rendered (not <Collapse>), so search engines can read closed answers */}
            <motion.div
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ height: { duration: 0.32, ease: EASE }, opacity: { duration: 0.24 } }}
              style={{ overflow: 'hidden' }}
              inert={!isOpen}
            >
              <p id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} className="px-6 pb-5 text-sm leading-relaxed text-zinc-600">
                {f.a}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/** Fades + lifts its content into view the first time it scrolls on screen. */
export function Reveal({ children, delay = 0, y = 18, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Entrance for list items (cards): they rise in one after another. */
export function Rise({ children, index = 0, className }: { children: ReactNode; index?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.05, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Whole-page fade used for full-screen routes (landing, login, editor ...). Opacity only, so fixed layouts are never affected. */
export function Fade({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}

/** Page content inside the dashboard shell: fades and slides up slightly on every navigation. */
export function PageEnter({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}>
      {children}
    </motion.div>
  );
}
