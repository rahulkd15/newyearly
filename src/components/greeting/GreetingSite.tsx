import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SiteData, SitePage } from '@/types';
import { resolveTheme } from '@/data/themes';
import { fillTokens } from '@/data/defaults';
import { cn } from '@/utils/cn';
import Effects from './Effects';
import MusicControl from './MusicControl';
import { sfx } from '@/lib/sfx';

export interface GreetingSiteProps {
  site: SiteData;
  pageIndex?: number;
  onPageChange?: (i: number) => void;
  /** editor mode: elements become selectable, typing animation is skipped */
  editable?: boolean;
  selectedField?: string | null;
  onSelectField?: (f: string | null) => void;
  className?: string;
  /** Show a public call-to-action on the last page of published greetings. */
  showCreateCta?: boolean;
  /** Embedded demos (landing page): let a scroll that reaches the end of the phone screen continue on the page behind it. */
  chainScroll?: boolean;
}

const FLOATS = [
  { l: 6, t: 12, s: 3.2, d: 0 },
  { l: 84, t: 20, s: 2.4, d: 1.4 },
  { l: 12, t: 74, s: 2.8, d: 2.2 },
  { l: 78, t: 70, s: 4, d: 0.8 },
  { l: 48, t: 4, s: 1.8, d: 3 },
];
const HILITES: [number, number][] = [[50, 8], [15, 90], [85, 15], [30, 80], [65, 50]];

const variants: Record<string, Variants> = {
  slide: {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 70 : -70 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -70 : 70 }),
  },
  fade: { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } },
  zoom: { enter: { opacity: 0, scale: 0.94 }, center: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.06 } },
  none: { enter: { opacity: 1 }, center: { opacity: 1 }, exit: { opacity: 1 } },
};

export function splitParas(text: string): string[] {
  return text.split(/\n+/).map((t) => t.trim()).filter(Boolean);
}

function Typed({ text, enabled }: { text: string; enabled: boolean }) {
  const [n, setN] = useState(enabled ? 0 : text.length);
  useEffect(() => {
    if (!enabled) {
      setN(text.length);
      return;
    }
    setN(0);
    let i = 0;
    let id = 0;
    const start = window.setTimeout(() => {
      const step = Math.max(24, Math.min(70, 1500 / Math.max(1, text.length)));
      id = window.setInterval(() => {
        i++;
        setN(i);
        if (i >= text.length) window.clearInterval(id);
      }, step);
    }, 350);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [text, enabled]);
  if (!enabled) return <>{text}</>;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{text.slice(0, n)}</span>
      <span aria-hidden style={{ visibility: 'hidden' }}>
        {text.slice(n)}
      </span>
    </>
  );
}

export default function GreetingSite({ site, pageIndex, onPageChange, editable = false, selectedField, onSelectField, className, showCreateCta = false, chainScroll = false }: GreetingSiteProps) {
  const { designSettings: design, pages } = site;
  const reduceMotion = useReducedMotion();
  const { theme, colors, vars } = useMemo(() => resolveTheme(site.themeId, design), [site.themeId, design]);

  const anim = useMemo(() => {
    const a = { ...design.animations };
    if (reduceMotion && !editable) a.enabled = false;
    return a;
  }, [design.animations, reduceMotion, editable]);

  const [internal, setInternal] = useState(0);
  const [createCtaDismissed, setCreateCtaDismissed] = useState(false);
  const [createCtaVisible, setCreateCtaVisible] = useState(false);
  const controlled = pageIndex !== undefined;
  const last = pages.length - 1;
  const index = Math.min(Math.max(controlled ? pageIndex : internal, 0), last);
  const page = pages[index];

  // Show the public CTA only after the final-page entrance animations have had time to finish.
  useEffect(() => {
    setCreateCtaVisible(false);
    if (!showCreateCta || editable || index !== last || createCtaDismissed) return;
    const timer = window.setTimeout(() => setCreateCtaVisible(true), 3600);
    return () => window.clearTimeout(timer);
  }, [showCreateCta, editable, index, last, createCtaDismissed]);

  const dirRef = useRef(1);
  const prevIndex = useRef(index);
  if (prevIndex.current !== index) {
    dirRef.current = index > prevIndex.current ? 1 : -1;
    prevIndex.current = index;
  }

  const go = useCallback(
    (i: number) => {
      const t = Math.min(Math.max(i, 0), last);
      if (t === index) return;
      if (design.music.sfx) sfx.pageTurn(t > index ? 1 : -1);
      if (!controlled) setInternal(t);
      onPageChange?.(t);
    },
    [controlled, index, last, onPageChange, design.music.sfx],
  );

  // confetti
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    if (!anim.enabled || !anim.confetti || page.type !== 'final') return;
    const t = window.setTimeout(() => setBurst((b) => b + 1), 500);
    return () => window.clearTimeout(t);
  }, [page.id, page.type, anim.enabled, anim.confetti]);

  // keyboard + swipe
  useEffect(() => {
    if (editable) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editable, go, index]);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const ctx = { recipient: site.recipientName, sender: site.senderName, year: design.year };
  const nextLabel = page.content.nextLabel || design.nav.next;
  const prevLabel = page.content.prevLabel || design.nav.prev;
  const mode = anim.enabled ? design.animations.transition : 'none';

  return (
    <div
      className={cn('gs-root', editable && 'gs-editable', className)}
      style={vars}
      data-theme={theme.id}
      data-card={theme.card}
      onClick={editable ? () => onSelectField?.(null) : undefined}
      onTouchStart={(e) => {
        if (!editable) touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t || editable) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {/* page backdrop (cross-fades) */}
      <AnimatePresence initial={false}>
        <motion.div key={`bg-${page.id}`} className="absolute inset-0 z-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: anim.enabled ? 0.5 : 0 }}>
          <Backdrop page={page} index={index} glyph={theme.glyph} floats={anim.enabled} />
        </motion.div>
      </AnimatePresence>

      <Effects
        fireworks={anim.enabled && anim.fireworks}
        particles={anim.enabled && anim.particles}
        stars={anim.enabled && anim.stars}
        glyph={theme.glyph}
        colors={theme.particleColors}
        starColor={colors.accent}
        burst={burst}
        sound={design.music.sfx}
      />

      {/* page content */}
      <AnimatePresence mode="wait" custom={dirRef.current} initial={false}>
        <motion.div
          key={page.id}
          custom={dirRef.current}
          variants={variants[mode] ?? variants.fade}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: mode === 'none' ? 0 : 0.34, ease: 'easeOut' }}
          className="absolute inset-0 z-[2]"
        >
          <PageBody
            page={page}
            ctx={ctx}
            site={site}
            glyph={theme.glyph}
            chainScroll={chainScroll}
            animOn={anim.enabled}
            typing={anim.enabled && anim.typing && !editable}
            editable={editable}
            selectedField={selectedField ?? null}
            onSelect={onSelectField}
            onAction={() => {
              if (page.type === 'final') {
                if (anim.enabled) setBurst((b) => b + 1);
              } else if (index < last) go(index + 1);
              else go(0);
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* navigation */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
        <div className="pointer-events-auto mx-auto flex max-w-2xl flex-col items-center gap-3">
          {showCreateCta && !editable && index === last && (
            <>
              <Link
                to="/"
                aria-label="Create your own greeting"
                className="pointer-events-auto fixed right-4 top-4 z-30 inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--gs-surface)',
                  color: 'var(--gs-text)',
                  borderColor: 'var(--gs-border)',
                }}
              >
                Create <ArrowRight size={14} />
              </Link>
              <AnimatePresence>
                {!createCtaDismissed && createCtaVisible && (
                  <motion.div
                    key="create-greeting-cta"
                    initial={{ opacity: 0, y: 22, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="relative w-full max-w-md rounded-2xl border p-4 pt-5 text-center shadow-lg backdrop-blur-md"
                    style={{
                      backgroundColor: 'var(--gs-surface)',
                      borderColor: 'var(--gs-border)',
                      color: 'var(--gs-text)',
                      boxShadow: '0 12px 36px rgba(0,0,0,0.14)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setCreateCtaDismissed(true)}
                      aria-label="Close create greeting message"
                      className="absolute right-3 top-2 inline-flex h-7 w-7 items-center justify-center border-0 bg-transparent p-0 transition-opacity hover:opacity-60"
                      style={{ color: 'var(--gs-muted)' }}
                    >
                      <X size={18} strokeWidth={2} />
                    </button>
                    <p className="text-sm font-semibold tracking-wide" style={{ color: 'var(--gs-text)' }}>
                      Create a greeting of your own
                    </p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--gs-muted)' }}>
                      Make a thoughtful greeting website for someone special.
                    </p>
                    <Link
                      to="/"
                      className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: 'var(--gs-primary)',
                        color: 'var(--gs-on-primary)',
                        outlineColor: 'var(--gs-primary)',
                      }}
                    >
                      Create Your Own Greeting <ArrowRight size={17} />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
          <div className="flex w-full items-center justify-between gap-3">
          <button className="gs-nav-btn" disabled={index === 0} onClick={() => go(index - 1)} aria-label={prevLabel}>
            <ChevronLeft size={16} />
            <span className="max-w-[6.5rem] truncate">{prevLabel}</span>
          </button>
          {design.nav.showProgress && pages.length > 1 && (
            <div className="flex min-w-0 items-center justify-center gap-1.5" role="tablist" aria-label="Page progress">
              {pages.length <= 8 ? (
                pages.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to page ${i + 1}`}
                    onClick={() => go(i)}
                    className="h-2 rounded-full border-0 p-0 transition-all duration-300"
                    style={{ width: i === index ? 26 : 8, background: i === index ? 'var(--gs-primary)' : 'var(--gs-border)', cursor: 'pointer' }}
                  />
                ))
              ) : (
                <span style={{ fontSize: '0.8rem', color: 'var(--gs-muted)' }}>
                  {index + 1} / {pages.length}
                </span>
              )}
            </div>
          )}
          <button className="gs-nav-btn gs-nav-btn--primary" disabled={index === last} onClick={() => go(index + 1)} aria-label={nextLabel}>
            <span className="max-w-[6.5rem] truncate">{nextLabel}</span>
            <ChevronRight size={16} />
          </button>
          </div>
        </div>
      </div>

      {(design.music.enabled || design.music.sfx) && <MusicControl track={design.music.track} withMusic={design.music.enabled} />}
    </div>
  );
}

/* ------------------------------------------------------------------ backdrop */
function Backdrop({ page, index, glyph, floats }: { page: SitePage; index: number; glyph: string; floats: boolean }) {
  const d = page.design;
  const style: CSSProperties = {};
  if (d.background === 'solid') style.background = d.color;
  if (d.background === 'gradient') style.background = `linear-gradient(160deg, ${d.color}, ${d.color2})`;
  if (d.background === 'image' && d.imageUrl) {
    style.backgroundImage = `url("${d.imageUrl}")`;
    style.backgroundSize = 'cover';
    style.backgroundPosition = 'center';
  }
  const [hx, hy] = HILITES[index % HILITES.length];
  return (
    <div className="absolute inset-0" style={style}>
      {d.background === 'image' && <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${d.overlay})` }} />}
      {d.background === 'theme' && (
        <div className="absolute inset-0" style={{ background: `radial-gradient(60% 45% at ${hx}% ${hy}%, color-mix(in srgb, var(--gs-primary) 17%, transparent), transparent 72%)` }} />
      )}
      {floats &&
        FLOATS.map((f, i) => (
          <span key={i} className="gs-float" style={{ left: `${(f.l + index * 9) % 92}%`, top: `${f.t}%`, fontSize: `${f.s}rem`, animationDelay: `${f.d}s`, animationDuration: `${8 + i}s` }} aria-hidden>
            {glyph}
          </span>
        ))}
    </div>
  );
}

/* ---------------------------------------------------------------- page body */
interface SelProps {
  'data-field'?: string;
  'data-selected'?: string;
  onClick?: (e: MouseEvent) => void;
}

function PageBody({
  page, ctx, site, glyph, chainScroll, animOn, typing, editable, selectedField, onSelect, onAction,
}: {
  page: SitePage;
  ctx: { recipient: string; sender: string; year: string };
  site: SiteData;
  glyph: string;
  chainScroll: boolean;
  animOn: boolean;
  typing: boolean;
  editable: boolean;
  selectedField: string | null;
  onSelect?: (f: string | null) => void;
  onAction: () => void;
}) {
  const c = page.content;
  const d = page.design;
  const fill = (s: string) => fillTokens(s, ctx);
  const left = d.align === 'left';
  const big = page.type === 'welcome' || page.type === 'final';

  const sel = (field: string): SelProps =>
    editable
      ? {
          'data-field': field,
          'data-selected': selectedField === field ? 'true' : undefined,
          onClick: (e) => {
            e.stopPropagation();
            onSelect?.(field);
          },
        }
      : {};

  const fieldStyle = (f: string): CSSProperties => {
    const s = d.fieldStyles[f];
    const o: Record<string, string | number> = {};
    if (s?.size) o['--s'] = s.size;
    if (s?.color) o.color = s.color;
    return o as CSSProperties;
  };
  const bp = (i: number, field: string, cls: string) => ({
    className: cn(cls, animOn && 'gs-rise'),
    style: { ...fieldStyle(field), animationDelay: `${i * 110}ms` } as CSSProperties,
    ...sel(field),
  });

  const paras = splitParas(fill(c.body));
  const signature = c.signature ? fill(c.signature) : '';

  const buttonSel = sel('button');

  return (
    <div className={cn('h-full overflow-y-auto', chainScroll ? 'overscroll-auto touch-pan-y' : 'overscroll-contain')}>
      <div
        className={cn(
          'mx-auto flex min-h-full w-full flex-col justify-center px-6 pt-16 pb-28',
          left ? 'gs-left items-start text-left' : 'items-center text-center',
          page.type === 'wishes' || c.images.length > 0 ? 'max-w-3xl' : 'max-w-2xl',
        )}
      >
        {c.subheading && <p {...bp(0, 'subheading', 'gs-eyebrow')}>{fill(c.subheading)}</p>}

        {c.heading && (
          <h1 {...bp(1, 'heading', cn('gs-h1', big && 'gs-h1--xl'))}>
            <Typed text={fill(c.heading)} enabled={typing} />
          </h1>
        )}

        {page.type === 'welcome' && site.recipientName && <p {...bp(2, 'recipient', 'gs-script mt-3')}>{site.recipientName}</p>}

        {(c.heading || page.type === 'welcome') && (
          <div className={cn('gs-orn', animOn && 'gs-rise')} style={{ animationDelay: '300ms' }} aria-hidden>
            <span>{glyph}</span>
          </div>
        )}

        {paras.length > 0 &&
          (page.type === 'message' ? (
            <div className={cn('gs-card mt-2 w-full', animOn && 'gs-rise')} style={{ animationDelay: '380ms' }}>
              <div {...sel('body')} style={fieldStyle('body')} className="gs-quote">
                {paras.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
              {signature && (
                <p {...sel('signature')} className="gs-sign mt-5" style={fieldStyle('signature')}>
                  {signature}
                </p>
              )}
            </div>
          ) : (
            <div {...bp(3, 'body', 'gs-body mt-1 w-full')}>
              {paras.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          ))}

        {c.items.length > 0 && (
          <ul {...bp(4, 'items', 'mt-6 grid w-full gap-3 text-left @lg:grid-cols-2')}>
            {c.items.map((t, i) => (
              <li key={i} className={cn('gs-card flex items-start gap-3 !p-4', animOn && 'gs-rise')} style={{ animationDelay: `${450 + i * 120}ms` }}>
                <span className="mt-0.5 text-sm font-bold tabular-nums" style={{ color: 'var(--gs-primary)', fontFamily: 'var(--gs-font-h)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="gs-body !opacity-100" style={{ fontSize: '1rem' }}>
                  {fill(t)}
                </span>
              </li>
            ))}
          </ul>
        )}

        {c.images.length > 0 && (
          <div {...bp(5, 'images', 'mt-7 grid w-full grid-cols-2 gap-3.5 @lg:grid-cols-3')}>
            {c.images.map((im, i) => (
              <figure key={i} className="gs-photo" style={{ transform: `rotate(${[-2, 1.5, -1, 2.2, -1.6, 1][i % 6]}deg)` }}>
                <img src={im.url} alt={im.caption || 'Shared memory'} loading="lazy" decoding="async" />
                {im.caption && <figcaption>{im.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {signature && page.type !== 'message' && <p {...bp(6, 'signature', 'gs-sign mt-8')}>{signature}</p>}

        {c.buttonText && (
          <button {...bp(7, 'button', 'gs-btn')} onClick={editable ? buttonSel.onClick : onAction}>
            {fill(c.buttonText)}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
