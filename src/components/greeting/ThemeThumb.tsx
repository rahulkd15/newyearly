import { useThemeFonts } from '@/themes/fonts';
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { resolveTheme, getTheme } from '@/data/themes';
import { defaultDesignSettings } from '@/data/defaults';
import { sampleSite } from '@/data/sample';
import { hasSkin } from '@/themes';
import { GreetingStill } from './GreetingSite';
import { cn } from '@/utils/cn';

interface ThumbProps {
  themeId: string;
  name?: string;
  sender?: string;
  className?: string;
}

/** A crisp miniature of a theme's welcome page, so what you see is what the greeting will look like. */
function ThemeThumb(props: ThumbProps) {
  return hasSkin(props.themeId) ? <PageThumb {...props} /> : <ClassicThumb {...props} />;
}

const PAGE = { w: 560, h: 420 };

/** The real welcome page, laid out at a fixed size and scaled to the width of the card. Drawn once it comes near the screen. */
function PageThumb({ themeId, name, sender, className }: ThumbProps) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [near, setNear] = useState(false);
  const site = useMemo(() => sampleSite(themeId, { recipient: name, sender }), [themeId, name, sender]);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / PAGE.w);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '500px' },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className={cn('relative aspect-[4/3] overflow-hidden [content-visibility:auto]', className)} style={{ background: getTheme(themeId).colors.bg }} aria-hidden>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: PAGE.w, height: PAGE.h, transform: `scale(${scale})` }}>
        {near && <GreetingStill site={site} />}
      </div>
    </div>
  );
}

/** Drawn with the theme's own tokens (colours, fonts, frames). */
const SQUARE_BUTTON = new Set(['luxury-black', 'swiss-editorial', 'ink-paper', 'graphite', 'dev-terminal', 'neo-brutal', 'riso-print', 'blueprint', 'midnight-ink', 'mono-contrast', 'bauhaus', 'digital-rain', 'notebook-lite', 'retro-wave', 'comic-pop']);
const BORDERED_BUTTON = new Set(['friendship-forever', 'neo-brutal', 'riso-print', 'strawberry-milk', 'sunny-doodle', 'blueberry-cream', 'lemon-soda', 'balloon-party', 'bauhaus', 'memphis-pop', 'sunburst-pop', 'comic-pop', 'mono-contrast', 'blueprint']);

function ClassicThumb({ themeId, name, className }: ThumbProps) {
  const { theme, vars } = useMemo(() => resolveTheme(themeId, defaultDesignSettings(themeId)), [themeId]);
  const t = getTheme(themeId);
  useThemeFonts(theme.webfonts);
  const dots = [0.18, 0.72, 0.4, 0.86, 0.1, 0.58];
  return (
    <div
      className={cn('gs-root gs-thumb relative aspect-[4/3] !h-auto overflow-hidden', className)}
      style={vars}
      data-theme={theme.id}
      data-card={theme.card}
      aria-hidden
    >
      {dots.map((x, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            left: `${x * 100}%`,
            top: `${[14, 70, 82, 22, 56, 8][i]}%`,
            color: i % 2 ? 'var(--gs-accent)' : 'var(--gs-primary)',
            opacity: 0.5,
            fontSize: `${[5, 4, 6, 3.5, 4.5, 3][i]}cqw`,
            lineHeight: 1,
          }}
        >
          {t.glyph}
        </span>
      ))}
      <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-[8cqw] text-center">
        <span style={{ fontFamily: 'var(--gs-font-b)', fontSize: '2.6cqw', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gs-accent)', marginBottom: '3cqw' }}>
          2027
        </span>
        <span
          className="gs-foil"
          style={{
            fontFamily: 'var(--gs-font-h)',
            fontWeight: 'var(--gs-h-weight)' as unknown as number,
            textTransform: 'var(--gs-h-transform)' as 'none',
            letterSpacing: 'var(--gs-h-spacing)',
            fontStyle: 'var(--gs-h-style)',
            fontSize: '9cqw',
            lineHeight: 1.05,
            color: 'var(--gs-text)',
          }}
        >
          Happy New Year
        </span>
        <span style={{ fontFamily: 'var(--gs-font-s)', color: 'var(--gs-primary)', fontSize: '11cqw', lineHeight: 1.1, marginTop: '1.5cqw' }}>
          {name?.trim() || 'Rahul'}
        </span>
        <span
          style={{
            marginTop: '4.5cqw',
            background: 'var(--gs-primary)',
            color: 'var(--gs-on-primary)',
            fontFamily: 'var(--gs-font-b)',
            fontWeight: 600,
            fontSize: '2.8cqw',
            padding: '1.8cqw 5cqw',
            borderRadius: SQUARE_BUTTON.has(theme.id) || theme.id === 'midnight-gold' ? '0.3cqw' : '99cqw',
            border: BORDERED_BUTTON.has(theme.id) ? '0.5cqw solid var(--gs-text)' : 'none',
          }}
        >
          Open Your Surprise
        </span>
      </div>
    </div>
  );
}

export default memo(ThemeThumb);
