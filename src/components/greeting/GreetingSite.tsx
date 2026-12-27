import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { DesignSettings, SiteData, SitePage } from '@/types';
import { brightness, resolveTheme } from '@/data/themes';
import { fillTokens } from '@/data/defaults';
import { useSkin } from '@/themes';
import { useThemeFonts } from '@/themes/fonts';
import type { Skin, SkinProps } from '@/themes/types';
import { cn } from '@/utils/cn';
import Effects from './Effects';

export interface GreetingSiteProps {
  site: SiteData;
  pageIndex?: number;
  onPageChange?: (i: number) => void;
  /** editor mode: elements become selectable, typing animation is skipped */
  editable?: boolean;
  selectedField?: string | null;
  onSelectField?: (f: string | null) => void;
  className?: string;
  /** What the button on the page does, instead of turning to the next page. */
  onButton?: () => void;
  /** Show a public call-to-action on the last page of published greetings. */
  showCreateCta?: boolean;
  /** Embedded demos (landing page): let a scroll that reaches the end of the phone screen continue on the page behind it. */
  chainScroll?: boolean;
  /** Shown inside another page that has its own h1, so the greeting's heading is not one. */
  embedded?: boolean;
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

/** Hindi and other scripts with marks above and below the letters need taller lines and no letter-spacing. */
const tall = (text: string) => /[\u0600-\u0E7F]/.test(text) && 'gs-tall';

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

/**
 * Describes a background the owner chose themselves, so a theme can keep its text readable on it:
 * "page-…" for one page, "site-…" for the whole website, ending in "dark" or "light". Undefined = the theme's own look.
 */
function ownBackground(page: SitePage, design: DesignSettings): string | undefined {
  const d = page.design;
  if (d.background === 'image') return d.overlay >= 0.2 ? 'page-dark' : 'page-light'; // the overlay darkens the photo
  if (d.background === 'solid') return brightness(d.color) > 0.55 ? 'page-light' : 'page-dark';
  if (d.background === 'gradient') return (brightness(d.color) + brightness(d.color2)) / 2 > 0.55 ? 'page-light' : 'page-dark';
  if (design.colors.background) return brightness(design.colors.background) > 0.55 ? 'site-light' : 'site-dark';
  return undefined;
}

function skinProps(site: SiteData, index: number, motionOn: boolean): SkinProps {
  const page = site.pages[index];
  return {
    index,
    total: site.pages.length,
    type: page.type,
    year: site.designSettings.year,
    recipient: site.recipientName,
    sender: site.senderName,
    title: site.websiteTitle,
    motion: motionOn,
    customBg: page.design.background !== 'theme' || !!site.designSettings.colors.background,
  };
}

/** The welcome page as a still picture: no navigation, effects or animation. Used for theme thumbnails. */
export function GreetingStill({ site, className }: { site: SiteData; className?: string }) {
  const { theme, vars } = useMemo(() => resolveTheme(site.themeId, site.designSettings), [site]);
  useThemeFonts(theme.webfonts);
  const skin = useSkin(theme.id);
  const props = skinProps(site, 0, false);
  if (skin === undefined) return <div className={cn('gs-root', className)} style={vars} />;
  return (
    <div className={cn('gs-root gs-skin gs-still', skin?.kit && 'gs-kit', className)} style={vars} data-theme={theme.id} data-card={theme.card} data-page={props.type} aria-hidden inert>
      {skin?.Scene && <div className="gs-scene"><skin.Scene {...props} /></div>}
      <div className="absolute inset-0 z-[2]">
        <PageBody page={site.pages[0]} ctx={{ recipient: site.recipientName, sender: site.senderName, year: props.year }} site={site} glyph={theme.glyph} skin={skin} skinProps={props} chainScroll={false} animOn={false} typing={false} editable={false} still selectedField={null} onAction={() => undefined} />
      </div>
      {skin?.Chrome && <div className="gs-chrome"><skin.Chrome {...props} /></div>}
    </div>
  );
}

export default function GreetingSite({ site, pageIndex, onPageChange, editable = false, selectedField, onSelectField, onButton, className, showCreateCta = false, chainScroll = false, embedded = false }: GreetingSiteProps) {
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
      if (!controlled) setInternal(t);
      onPageChange?.(t);
    },
    [controlled, index, last, onPageChange],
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

  useThemeFonts(theme.webfonts);
  const skin = useSkin(theme.id);
  const art = skinProps(site, index, anim.enabled);
  if (skin === undefined) return <div className={cn('gs-root', className)} style={vars} aria-busy />;

  return (
    <div
      className={cn('gs-root', skin && 'gs-skin', skin?.kit && 'gs-kit', editable && 'gs-editable', className)}
      style={vars}
      data-theme={theme.id}
      data-card={theme.card}
      data-page={page.type}
      data-motion={anim.enabled ? undefined : 'off'}
      data-bg={ownBackground(page, design)}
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
      {skin?.Scene && (
        <div className="gs-scene" data-off={page.design.background !== 'theme' || undefined} aria-hidden>
          <skin.Scene {...art} />
        </div>
      )}

      {/* page backdrop (cross-fades) */}
      <AnimatePresence initial={false}>
        <motion.div key={`bg-${page.id}`} className="absolute inset-0 z-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: anim.enabled ? 0.5 : 0 }}>
          <Backdrop page={page} index={index} glyph={theme.glyph} floats={anim.enabled} plain={!!skin} />
        </motion.div>
      </AnimatePresence>

      <Effects
        fireworks={anim.enabled && anim.fireworks}
        particles={anim.enabled && anim.particles}
        stars={anim.enabled && anim.stars}
        glyph={theme.glyph}
        shape={theme.particle}
        colors={theme.particleColors}
        starColor={colors.accent}
        burst={burst}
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
            skin={skin}
            skinProps={art}
            chainScroll={chainScroll}
            embedded={embedded}
            animOn={anim.enabled}
            typing={anim.enabled && anim.typing && !editable}
            editable={editable}
            selectedField={selectedField ?? null}
            onSelect={onSelectField}
            onAction={() => {
              if (onButton) onButton();
              else if (page.type === 'final') {
                if (anim.enabled) setBurst((b) => b + 1);
              } else if (index < last) go(index + 1);
              else go(0);
            }}
          />
        </motion.div>
      </AnimatePresence>

      {skin?.Chrome && <div className="gs-chrome" aria-hidden><skin.Chrome {...art} /></div>}

      {/* navigation */}
      <div className="gs-nav pointer-events-none absolute inset-x-0 bottom-0 z-[5] px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
        <div className="gs-nav-inner pointer-events-auto mx-auto flex max-w-2xl flex-col items-center gap-3">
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
          <div className="gs-nav-row flex w-full items-center justify-between gap-3">
          <button className="gs-nav-btn" disabled={index === 0} onClick={() => go(index - 1)} aria-label={prevLabel}>
            <ChevronLeft size={16} />
            <span className="max-w-[6.5rem] truncate">{prevLabel}</span>
          </button>
          {design.nav.showProgress && pages.length > 1 && (
            <div className="gs-dots flex min-w-0 items-center justify-center gap-1.5" role="tablist" aria-label="Page progress">
              {pages.length <= 8 ? (
                pages.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to page ${i + 1}`}
                    onClick={() => go(i)}
                    className="gs-dot"
                    data-active={i === index || undefined}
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

    </div>
  );
}

/* ------------------------------------------------------------------ backdrop */
function Backdrop({ page, index, glyph, floats, plain }: { page: SitePage; index: number; glyph: string; floats: boolean; plain: boolean }) {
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
      {!plain && d.background === 'theme' && (
        <div className="absolute inset-0" style={{ background: `radial-gradient(60% 45% at ${hx}% ${hy}%, color-mix(in srgb, var(--gs-primary) 17%, transparent), transparent 72%)` }} />
      )}
      {!plain && floats &&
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
  page, ctx, site, glyph, skin, skinProps: art, chainScroll, animOn, typing, editable, still = false, embedded = false, selectedField, onSelect, onAction,
}: {
  page: SitePage;
  ctx: { recipient: string; sender: string; year: string };
  site: SiteData;
  glyph: string;
  skin: Skin | null;
  skinProps: SkinProps;
  chainScroll: boolean;
  animOn: boolean;
  typing: boolean;
  editable: boolean;
  /** thumbnails sit inside links and buttons, so their own button must not be a real one */
  still?: boolean;
  embedded?: boolean;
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
  const long = c.body.length > 200 && 'gs-long'; // enough text for columns

  const buttonSel = sel('button');
  const Action = still ? 'span' : 'button';
  // Styling comes from the .gs-h1 class, so the tag can change without changing the look.
  const Heading = still || embedded ? 'div' : 'h1';

  const Ornament = skin?.Ornament;

  const stack = (
      <div
        className={cn(
          'gs-stack',
          left && 'gs-left',
          !skin && [
            'mx-auto flex min-h-full w-full flex-col justify-center px-6 pt-16 pb-28',
            left ? 'items-start text-left' : 'items-center text-center',
            page.type === 'wishes' || c.images.length > 0 ? 'max-w-3xl' : 'max-w-2xl',
          ],
        )}
      >
        {c.subheading && <p {...bp(0, 'subheading', 'gs-eyebrow')}>{fill(c.subheading)}</p>}

        {c.heading && (
          <Heading {...bp(1, 'heading', cn('gs-h1', big && 'gs-h1--xl', tall(c.heading)))}>
            <Typed text={fill(c.heading)} enabled={typing} />
          </Heading>
        )}

        {page.type === 'welcome' && site.recipientName && <p {...bp(2, 'recipient', cn('gs-script mt-3', tall(site.recipientName)))}>{site.recipientName}</p>}

        {Ornament && <Ornament {...art} />}
        {!skin && (c.heading || page.type === 'welcome') && (
          <div className={cn('gs-orn', animOn && 'gs-rise')} style={{ animationDelay: '300ms' }} aria-hidden>
            <span>{glyph}</span>
          </div>
        )}

        {paras.length > 0 &&
          (page.type === 'message' ? (
            <div className={cn('gs-card mt-2 w-full', animOn && 'gs-rise')} style={{ animationDelay: '380ms' }}>
              <div {...sel('body')} style={fieldStyle('body')} className={cn('gs-quote', long)}>
                {paras.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
              {signature && (
                <p {...sel('signature')} className={cn('gs-sign mt-5', tall(signature))} style={fieldStyle('signature')}>
                  {signature}
                </p>
              )}
            </div>
          ) : (
            <div {...bp(3, 'body', cn('gs-body mt-1 w-full', long))}>
              {paras.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          ))}

        {c.items.length > 0 && (
          <ul {...bp(4, 'items', 'gs-list mt-6 grid w-full gap-3 text-left @lg:grid-cols-2')}>
            {c.items.map((t, i) => (
              <li key={i} className={cn('gs-card gs-item', animOn && 'gs-rise')} style={{ animationDelay: `${450 + i * 120}ms` }}>
                <span className="gs-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="gs-item-text">
                  {fill(t)}
                </span>
              </li>
            ))}
          </ul>
        )}

        {c.images.length > 0 && (
          <div {...bp(5, 'images', 'gs-photos mt-7 grid w-full grid-cols-2 gap-3.5 @lg:grid-cols-3')}>
            {c.images.map((im, i) => (
              <figure key={i} className="gs-photo" style={skin ? undefined : { transform: `rotate(${[-2, 1.5, -1, 2.2, -1.6, 1][i % 6]}deg)` }}>
                <img src={im.url} alt={im.caption || 'Shared memory'} loading="lazy" decoding="async" />
                {im.caption && <figcaption>{im.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {signature && page.type !== 'message' && <p {...bp(6, 'signature', cn('gs-sign mt-8', tall(signature)))}>{signature}</p>}

        {c.buttonText && (
          <Action {...bp(7, 'button', 'gs-btn')} onClick={editable ? buttonSel.onClick : onAction}>
            <span>{fill(c.buttonText)}</span>
            <ArrowRight size={18} />
          </Action>
        )}
      </div>
  );

  return (
    <div className={cn('gs-scroll h-full overflow-y-auto', chainScroll ? 'overscroll-auto touch-pan-y' : 'overscroll-contain')} data-bg={ownBackground(page, site.designSettings)}>
      {skin?.Frame ? <skin.Frame {...art}>{stack}</skin.Frame> : stack}
    </div>
  );
}
