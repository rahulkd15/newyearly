import { useId } from 'react';
import type { Skin } from './types';
import './front-page.css';

/** "Friday, 1 January 2027" - the real weekday for whatever year the website is about. */
function newYearsDay(year: string) {
  const d = new Date(Date.UTC(Number(year) || 2027, 0, 1));
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Sunrise over hills, shaded with lines like an old newspaper engraving. */
function Engraving() {
  const id = useId();
  const rays = Array.from({ length: 27 }, (_, i) => Math.PI + (i * Math.PI) / 26);
  return (
    <svg className="fp-art" viewBox="0 0 600 210" preserveAspectRatio="xMidYMax slice" role="presentation">
      <defs>
        <pattern id={`${id}s`} width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.500h6" stroke="currentColor" strokeWidth=".8" /></pattern>
        <pattern id={`${id}h`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 2.500h5" stroke="currentColor" strokeWidth="1.300" /></pattern>
        <pattern id={`${id}x`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 2h4" stroke="currentColor" strokeWidth="2.100" /></pattern>
        <clipPath id={`${id}c`}><path d="M0 0h600v210H0z" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <path d="M0 0h600v210H0z" fill={`url(#${id}s)`} opacity=".55" />
        {rays.map((a, i) => {
          const far = i % 2 ? 250 : 340;
          const w = i % 2 ? 0.012 : 0.026;
          const p = (r: number, d: number) => `${(300 + Math.cos(a + d) * r).toFixed(1)} ${(158 + Math.sin(a + d) * r).toFixed(1)}`;
          return <path key={i} d={`M${p(84, 0)}L${p(far, -w)}L${p(far, w)}Z`} fill="currentColor" />;
        })}
        <circle cx="300" cy="158" r="76" fill="var(--gs-bg)" />
        <circle cx="300" cy="158" r="66" fill="var(--gs-bg)" stroke="currentColor" strokeWidth="3.500" />
        <path d="M0 150c60-34 120-30 176-4s96 26 150 4 104-44 158-28 80 26 116 20v68H0z" fill="var(--gs-bg)" />
        <path d="M0 150c60-34 120-30 176-4s96 26 150 4 104-44 158-28 80 26 116 20v68H0z" fill={`url(#${id}h)`} stroke="currentColor" strokeWidth="2.500" />
        <path d="M0 184c70-22 150-20 222-4s150 12 214-8 118-18 164-4v42H0z" fill="var(--gs-bg)" />
        <path d="M0 184c70-22 150-20 222-4s150 12 214-8 118-18 164-4v42H0z" fill={`url(#${id}x)`} stroke="currentColor" strokeWidth="2.500" />
        <path d="M96 44q9-10 18 0 9-10 18 0M150 66q7-8 14 0 7-8 14 0M456 52q8-9 16 0 8-9 16 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M0 0h600v210H0z" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

/** A morning paper. The first page carries the full masthead, the others a running head. */
const skin: Skin = {
  Scene: () => <div className="fp-paper" />,
  Frame: ({ index, year, children }) => (
    <div className="fp-sheet" data-front={index === 0 || undefined}>
      {index === 0 ? (
        <div className="fp-mast" aria-hidden>
          <p>The New Year Times</p>
          <div>
            <span>{newYearsDay(year)}</span>
            <span>Price: one smile</span>
          </div>
        </div>
      ) : (
        <div className="fp-run" aria-hidden>
          <b>A{index + 1}</b>
          <span>The New Year Times</span>
          <span>{year}</span>
        </div>
      )}
      {children}
      {index > 0 && (
        <p className="fp-box" aria-hidden>
          <b>Weather</b> Bright spells all year, with a strong chance of good news.
        </p>
      )}
    </div>
  ),
  Ornament: ({ type }) => (type === 'welcome' ? <Engraving /> : <span className="fp-rule" aria-hidden />),
};

export default skin;
