import type { CSSProperties, ReactNode } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './tiny-planets.css';

type P = { at: number; size: number; art: ReactNode };
const ball = (fill: string, extra: ReactNode, blush = '#ff9db3') => (
  <>
    <circle cx="50" cy="50" r="38" fill={fill} />
    {extra}
    <Face x={50} y={47} s={0.95} gap={15} ink="#2a2c57" blush={blush} />
  </>
);
const EARTH = ball('#6cb8ea', <path d="M24 30q12-10 22-4 2 10-8 12-12 4-14-8zM62 62q14-6 20 4-8 14-20 16-6-10 0-20zM66 22q10 4 14 14-10 2-14-14z" fill="#7fcf8c" />);
const MARS = ball('#f2795a', <><circle cx="30" cy="32" r="5" fill="#d95f42" /><circle cx="70" cy="70" r="7" fill="#d95f42" /><circle cx="36" cy="74" r="4" fill="#d95f42" /></>, '#ffd0c0');
const MINT = ball('#7fd3bd', <path d="M13 42q37-14 74 0M14 62q36 14 72 0" stroke="#5fb8a0" strokeWidth="6" fill="none" />);
const MOON = ball('#fff', <><circle cx="68" cy="30" r="6" fill="#dfe5f2" /><circle cx="30" cy="70" r="5" fill="#dfe5f2" /><circle cx="70" cy="68" r="4" fill="#dfe5f2" /></>);
const SATURN = (
  <>
    <path d="M6 60C-6 44 30 34 60 34s52 6 40 20" fill="none" stroke="#e0a83a" strokeWidth="7" strokeLinecap="round" />
    <circle cx="50" cy="48" r="32" fill="#ffd27a" />
    <path d="M20 40q30-8 60 0" stroke="#f0b850" strokeWidth="6" fill="none" />
    <path d="M6 60c8 14 88 8 94-6" fill="none" stroke="#e0a83a" strokeWidth="7" strokeLinecap="round" />
    <Face x={50} y={44} s={0.86} gap={14} ink="#2a2c57" blush="#ff9d7a" />
  </>
);

/** radius (% of the shorter side), seconds per turn, planets on it (degrees, size) */
const ORBITS: { r: number; t: number; planets: P[] }[] = [
  { r: 38, t: 46, planets: [{ at: -30, size: 11, art: MOON }, { at: 150, size: 10, art: MARS }] },
  { r: 60, t: 74, planets: [{ at: 28, size: 16, art: EARTH }, { at: 148, size: 14, art: MINT }, { at: 270, size: 13, art: MARS }] },
  { r: 84, t: 110, planets: [{ at: -26, size: 19, art: SATURN }, { at: 66, size: 12, art: MOON }, { at: 200, size: 17, art: SATURN }] },
];

/** The sun sleeps at the bottom edge, everything else goes round it. Turning a page gives the orbits a push. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="tp" style={{ '--i': index } as CSSProperties}>
      <i className="tp-stars" />
      <div className="tp-system">
        {ORBITS.map((o, k) => (
          <div key={k} className="tp-push" style={{ transform: `rotate(${index * (k % 2 ? -34 : 42)}deg)` }}>
            <div className="tp-orbit" style={{ '--r': `min(${o.r}cqmin, ${o.r * 0.68}cqh)`, animationDuration: `${o.t}s` } as CSSProperties}>
              {o.planets.map((pl, i) => (
                <div key={i} className="tp-spot" style={{ transform: `rotate(${pl.at}deg)` }}>
                  <div className="tp-planet" style={{ width: `${pl.size}cqmin`, rotate: `${-pl.at - index * (k % 2 ? -34 : 42)}deg` }}>
                    <svg viewBox="0 0 100 100" style={{ animationDuration: `${o.t}s` }}>{pl.art}</svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <svg className="tp-sun tp-rays" viewBox="0 0 200 200">{Array.from({ length: 16 }, (_, i) => <path key={i} d="M100 2l7 22h-14z" fill="#ffb52e" transform={`rotate(${i * 22.5} 100 100)`} />)}</svg>
        <svg className="tp-sun" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="72" fill="#ffc845" /><circle cx="100" cy="100" r="60" fill="#ffd66e" />
          <path d="M66 82q8 8 16 0M118 82q8 8 16 0M92 96q8 8 16 0" stroke="#8a4b10" strokeWidth="4.500" fill="none" strokeLinecap="round" /><ellipse cx="62" cy="98" rx="9" ry="5.500" fill="#ff9d5c" opacity=".8" /><ellipse cx="138" cy="98" rx="9" ry="5.500" fill="#ff9d5c" opacity=".8" />
        </svg>
      </div>
      <svg className="tp-corner tp-corner-a" viewBox="0 0 100 100">{EARTH}</svg>
      <svg className="tp-corner tp-corner-b" viewBox="-8 0 116 100">{SATURN}</svg>
    </div>
  ),
  Chrome: ({ index, motion }) =>
    motion ? (
      <svg key={index} className="tp-rocket" viewBox="0 0 60 100">
        <path className="tp-flame" d="M22 74q8 26 8 26t8-26z" fill="#ffb52e" /><path d="M30 2C48 18 48 52 42 72H18C12 52 12 18 30 2Z" fill="#fff" /><path d="M30 2c8 7 12 16 14 26H16C18 18 22 9 30 2Z" fill="#e0563f" />
        <circle cx="30" cy="42" r="8" fill="#6cb8ea" stroke="#3f58c9" strokeWidth="3" /><path d="M16 50 4 72l13-4zM44 50l12 22-13-4z" fill="#3f58c9" />
      </svg>
    ) : null,
};

export default skin;
