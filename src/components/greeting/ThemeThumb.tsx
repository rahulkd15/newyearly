import { memo, useMemo } from 'react';
import { resolveTheme, getTheme } from '@/data/themes';
import { defaultDesignSettings } from '@/data/defaults';
import { cn } from '@/utils/cn';

/** Themes whose buttons are sharp-cornered rather than pill-shaped. */
const SQUARE_BUTTON = new Set(['luxury-black', 'midnight-gold', 'emerald-prestige', 'crimson-velvet', 'saffron-royale', 'champagne-toast', 'neon-cyber']);

/**
 * A crisp miniature of a theme's welcome page. Rendered with real theme tokens
 * (colours, fonts, frames) so what you see is what the greeting will look like.
 */
function ThemeThumb({
  themeId,
  name,
  className,
}: {
  themeId: string;
  name?: string;
  className?: string;
}) {
  const { theme, vars } = useMemo(() => resolveTheme(themeId, defaultDesignSettings(themeId)), [themeId]);
  const t = getTheme(themeId);
  const dots = [0.18, 0.72, 0.4, 0.86, 0.1, 0.58];
  return (
    <div
      className={cn('gs-root relative aspect-[4/3] !h-auto overflow-hidden', className)}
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
            borderRadius: SQUARE_BUTTON.has(theme.id) ? '0.3cqw' : theme.id === 'retro-synthwave' ? '1.4cqw' : '99cqw',
            border: theme.id === 'friendship-forever' ? '0.5cqw solid #1f1b3a' : 'none',
          }}
        >
          Open Your Surprise
        </span>
      </div>
    </div>
  );
}

export default memo(ThemeThumb);
