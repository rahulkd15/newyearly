import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './doodle-notebook.css';

/** Pen strokes in a 60 × 60 box. */
const DOODLES = {
  star: 'M30 6 37 24 56 25 41 37 46 55 30 45 14 55 19 37 4 25 23 24Z',
  heart: 'M30 52C8 38 4 22 12 13 20 6 28 12 30 20 32 12 40 6 48 13 56 22 52 38 30 52Z',
  smiley: 'M30 6a24 24 0 1 0 .1 0M21 24v5M39 24v5M19 37q11 11 22 0',
  rocket: 'M30 4C42 14 42 32 38 42H22C18 32 18 14 30 4ZM22 34 12 46l10-2M38 34l10 12-10-2M26 44l-3 10 7-5 7 5-3-10M30 18a5 5 0 1 0 .1 0',
  cake: 'M8 54V34q0-4 4-4h36q4 0 4 4v20ZM8 42q6 6 11 0 6 6 11 0 6 6 11 0 6 6 11 0M30 30V18M30 14q-5-5 0-10 5 5 0 10',
  crown: 'M6 48 4 18l14 12L30 10l12 20 14-12-2 30ZM6 54h48',
  cloud: 'M16 42a11 11 0 0 1 1-22 15 15 0 0 1 28-2 12 12 0 0 1 0 24ZM20 48l-3 7M32 48l-3 7M44 48l-3 7',
  loop: 'M4 20C18 4 36 12 30 26s-20 6-12-4 28 2 36 22M54 44l1-12M54 44 42 42',
  bolt: 'M34 4 14 34h14l-4 22 22-32H31Z',
  flower: 'M30 24c-4-14 4-18 6-10 8-8 14 2 4 8 12 2 8 12-2 8 2 12-10 12-10 0-10 4-12-8-2-8-10-6-2-14 4 2ZM32 32v26M32 48q10-8 14-2-6 8-14 2',
  balloon: 'M30 40C14 34 12 6 30 6s16 28 0 34ZM30 40l-4 5h8ZM30 45q-8 8 0 14',
  cat: 'M10 50C4 26 10 22 12 8l12 8h12l12-8c2 14 8 18 2 42ZM22 30v4M38 30v4M27 40q3 3 6 0M4 36l10 2M56 36l-10 2',
};
type D = keyof typeof DOODLES;
const BLUE = '#2b52b8', RED = '#e0454f', GREEN = '#2f9e63';
/** what is drawn on each page: doodle, side and distance from the edge, height on the page, size, pen, tilt */
const PAGES: [D, 'left' | 'right', number, string, number, string, number][][] = [
  [['star', 'right', 1, '1.6rem', 4, RED, 12], ['smiley', 'left', 3.4, '2rem', 3.6, BLUE, -8], ['loop', 'right', 0.8, 'calc(100% - 13rem)', 4.6, GREEN, 6], ['cat', 'left', 3.2, 'calc(100% - 12.6rem)', 4.4, BLUE, -4]],
  [['heart', 'left', 3.4, '1.6rem', 3.8, RED, -10], ['bolt', 'right', 1.4, '1.8rem', 3.6, BLUE, 8], ['flower', 'left', 3, 'calc(100% - 12.6rem)', 4.4, GREEN, -6], ['heart', 'right', 1.2, 'calc(100% - 12rem)', 3, RED, 14]],
  [['cloud', 'right', 0.8, '1.6rem', 4.6, BLUE, 4], ['balloon', 'left', 3.4, '1.6rem', 4, RED, -8], ['smiley', 'right', 1, 'calc(100% - 12.4rem)', 4, GREEN, 8], ['star', 'left', 3.2, 'calc(100% - 12rem)', 3.4, BLUE, -14]],
  [['rocket', 'right', 1.2, '1.4rem', 4.4, RED, 28], ['star', 'left', 3.4, '1.8rem', 3.4, BLUE, -10], ['crown', 'left', 3, 'calc(100% - 12rem)', 4, GREEN, -8], ['bolt', 'right', 1, 'calc(100% - 12rem)', 3.4, RED, 10]],
  [['cake', 'right', 0.9, '1.4rem', 4.6, RED, 5], ['crown', 'left', 3.2, '1.7rem', 4, BLUE, -10], ['balloon', 'right', 1, 'calc(100% - 13rem)', 4.4, GREEN, 10], ['heart', 'left', 3.2, 'calc(100% - 12.4rem)', 3.8, RED, -12]],
];

/** Ruled paper; the drawings appear stroke by stroke. */
const skin: Skin = {
  kit: true,
  Frame: ({ index, children }) => (
    <div className="dn-page">
      {PAGES[index % PAGES.length].map(([d, side, x, y, s, c, r], i) => (
        <svg key={i} className="dn-doodle" viewBox="0 0 60 60" aria-hidden style={{ [side]: `${x}rem`, top: y, width: `${s}rem`, color: c, rotate: `${r}deg`, '--d': `${0.3 + i * 0.7}s` } as CSSProperties}>
          <path d={DOODLES[d]} pathLength={1} />
        </svg>
      ))}
      {children}
    </div>
  ),
};

export default skin;
