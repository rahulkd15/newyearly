import { useId } from 'react';
import type { Skin } from './types';
import './block-print.css';

const KAIRI = 'M20 50C8 50 2 40 4 29 6 16 18 14 22 4c1-3 7-3 10 1 4 6 0 12-2 17-1 4 6 8 6 16C36 45 29 50 20 50Z';

function Paisley({ x, flip, i }: { x: number; flip?: boolean; i: number }) {
  return (
    <g transform={`translate(${x} 0) ${flip ? 'translate(40 0) scale(-1 1)' : ''}`}>
      <g className="jb-stamp" style={{ animationDelay: `${0.2 + i * 0.11}s` }}>
        <path d={KAIRI} fill="#22406b" /><path d={KAIRI} fill="#f7efdf" transform="translate(6.500 12) scale(.660)" /><path d={KAIRI} fill="#a8322a" transform="translate(10.500 21) scale(.420)" />
        {[[-1, 26], [2, 16], [10, 9], [39, 30], [40, 40], [34, 50]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="1.700" fill="#a8322a" />)}
      </g>
    </g>
  );
}

function Border({ className }: { className: string }) {
  const n = 26;
  return (
    <svg className={className} viewBox={`0 0 ${n * 52} 74`} preserveAspectRatio="xMidYMin slice">
      <path d={`M0 5h${n * 52}`} stroke="#22406b" strokeWidth="5" /><path d={`M0 68h${n * 52}`} stroke="#22406b" strokeWidth="3" /><path d={`M4 73h${n * 52}`} stroke="#a8322a" strokeWidth="5" strokeDasharray=".1 13" strokeLinecap="round" />
      <g transform="translate(6 12)">{Array.from({ length: n }, (_, i) => <Paisley key={i} x={i * 52} flip={i % 2 === 1} i={Math.abs(i - n / 2)} />)}</g>
    </svg>
  );
}

/** Hand-stamped cotton. The borders are printed motif by motif when the page opens. */
const skin: Skin = {
  kit: true,
  Scene: () => {
    const booti = useId();
    return (
      <div className="jb">
        <svg width="100%" height="100%"><defs><pattern id={booti} width="72" height="84" patternUnits="userSpaceOnUse">{[[18, 20], [54, 62]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M0 16V2M0 12q-9-1-11-9 9 0 11 9zM0 12q9-1 11-9-9 0-11 9z" stroke="#22406b" strokeWidth="1.600" fill="#22406b" /><path d="M0 3C-7-1-7-9 0-13 7-9 7-1 0 3Z" fill="#a8322a" /><circle cy="-16" r="1.600" fill="#22406b" /></g>)}</pattern></defs><rect width="100%" height="100%" fill={`url(#${booti})`} opacity=".34" /></svg>
        <Border className="jb-border jb-top" /><Border className="jb-border jb-bottom" />
      </div>
    );
  },
  Frame: ({ children }) => (
    <div className="jb-wrap">
      <div className="jb-niche">
        <svg className="jb-arch" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden>
          <path d="M1.500 114V84C22 82 34 70 42 58 60 58 72 48 80 36 100 38 116 30 126 18 150 24 180 16 200 2 220 16 250 24 274 18 284 30 300 38 320 36 328 48 340 58 358 58 366 70 378 82 398.500 84V114" fill="#fdf9ef" stroke="#22406b" strokeWidth="3" vectorEffect="non-scaling-stroke" /><path d="M12 114V93C31 90 42 80 49 68 66 67 78 57 86 46 105 47 120 40 131 28 154 33 182 27 200 13 218 27 246 33 269 28 280 40 295 47 314 46 322 57 334 67 351 68 358 80 369 90 388 93V114" fill="none" stroke="#a8322a" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="jb-panel">{children}</div>
      </div>
    </div>
  ),
  Ornament: ({ type }) => type === 'welcome' ? <svg className="jb-flower" viewBox="0 0 120 26" aria-hidden><path d="M2 13h38M80 13h38" stroke="#22406b" strokeWidth="1.800" /><circle cx="46" cy="13" r="2.500" fill="#a8322a" /><circle cx="74" cy="13" r="2.500" fill="#a8322a" />{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} d="M0 0C-3-4-3-9 0-12 3-9 3-4 0 0Z" transform={`translate(60 13) rotate(${r})`} fill={r % 90 ? '#a8322a' : '#22406b'} />)}</svg> : null,
};

export default skin;
