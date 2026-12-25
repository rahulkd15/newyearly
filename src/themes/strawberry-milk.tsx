import type { CSSProperties } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './strawberry-milk.css';

const DRIP = 'M0 0H400V40C388 40 384 60 372 60S356 40 342 40 326 94 312 94 296 44 280 44 262 68 248 68 232 36 214 36 198 86 182 86 166 42 150 42 134 64 120 64 104 38 88 38 74 100 58 100 42 44 28 44 14 58 0 58Z';
const SEEDS = [[28, 46], [72, 46], [22, 62], [78, 62], [32, 78], [68, 78], [50, 86], [50, 38]];

function Berry({ className, hop, open }: { className: string; hop: number; open?: boolean }) {
  return (
    <svg className={`sm-berry kit-hop ${className}`} viewBox="0 0 100 104" style={{ '--hop': `${hop}s` } as CSSProperties}>
      <path d="M50 100C24 88 7 59 11 39c4-17 21-23 39-15 18-8 35-2 39 15 4 20-13 49-39 61Z" fill="#e63950" />
      <path d="M17 34q6-9 17-9-11 5-13 16z" fill="#ff8c9b" />
      {SEEDS.map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.800" ry="2.700" fill="#ffd98a" />)}
      <path d="M50 30Q36 32 26 20q11-6 18-1-1-11 6-17 7 6 6 17 7-5 18 1-10 12-24 10z" fill="#58b368" />
      <Face x={50} y={57} s={0.98} gap={16} mouth={open ? 'open' : 'smile'} ink="#5c1023" blush="#ffb0bb" delay={hop * 6} />
    </svg>
  );
}

function Carton() {
  return (
    <svg className="sm-carton kit-hop" viewBox="0 0 96 138" style={{ '--hop': '0.12s' } as CSSProperties}>
      <path d="M28 6h40v14H28z" fill="#ffb6c6" /><path d="M28 20h40l16 28H12z" fill="#fffdfb" /><path d="M28 20 12 48h18zM68 20l16 28H66z" fill="#ffe1e8" />
      <rect x="12" y="48" width="72" height="86" rx="5" fill="#fffdfb" /><path d="M12 48h72v17H12z" fill="#ff8fab" /><path d="M74 48h10v81q0 5-5 5h-5z" fill="#f3cbd5" opacity=".6" />
      <path d="M20 62a5 5 0 0 1 10 0M40 62a5 5 0 0 1 10 0M60 62a5 5 0 0 1 10 0" fill="none" stroke="#fff" strokeWidth="3" />
      <Face x={46} y={90} s={1.080} gap={17} mouth="cat" ink="#7a2440" blush="#ff9db3" />
      <path d="M46 128c-9-4-14-9-14-14 0-4 5-6 8-4 2-2 4-3 6-3s4 1 6 3c3-2 8 0 8 4 0 5-5 10-14 14z" fill="#e63950" transform="translate(23 57) scale(.5)" />
    </svg>
  );
}

/** Milk runs down from the top edge; two berries and a milk carton wait on the picnic cloth. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="sm" data-hop={index % 2}>
      <svg className="sm-drip" viewBox="0 0 400 110" preserveAspectRatio="none">
        <path d={DRIP} fill="#f79bb2" opacity=".45" transform="translate(0 7)" />
        <path d={DRIP} fill="#fffdfb" />
      </svg>
      {[14.5, 45.5, 78].map((x, i) => <i key={x} className="sm-drop" style={{ left: `${x}%`, animationDelay: `${i * 1.7}s` }} />)}
      <div className="sm-cloth" />
      <div className="sm-row">
        <Berry className="sm-berry-a" hop={0} open />
        <Carton />
        <Berry className="sm-berry-b" hop={0.24} />
      </div>
    </div>
  ),
};

export default skin;
