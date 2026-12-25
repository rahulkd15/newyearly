import type { CSSProperties, ReactNode } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './cactus-club.css';

function Flower({ x, y, s = 1, c = '#f58fa8' }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="cc-flower">
        {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-6" rx="4.400" ry="6.500" fill={c} transform={`rotate(${r})`} />)}
        <circle r="3.600" fill="#ffcf4a" />
      </g>
    </g>
  );
}

const PLANTS: { pot: string; band: string; w: number; art: ReactNode }[] = [
  { pot: '#d9754a', band: '#f6d9b8', w: 21, art: <><path d="M40 82V26M28 60H20q-7 0-7-8V42M52 50h9q7 0 7-8V32" stroke="#4f9a6b" strokeWidth="15" strokeLinecap="round" fill="none" /><path d="M40 82V26" stroke="#4f9a6b" strokeWidth="27" strokeLinecap="round" /><path d="M32 34v8M48 34v8M40 68v8M32 72v6M48 72v6" stroke="#fff" strokeOpacity=".55" strokeWidth="2.500" strokeLinecap="round" /><Face x={40} y={50} s={0.6} gap={11} ink="#1f3d2b" /><Flower x={40} y={11} /></> },
  { pot: '#3b8f93', band: '#ffcf4a', w: 19, art: <><circle cx="40" cy="58" r="27" fill="#6fb06a" /><path d="M40 31v54M26 35q-9 23 0 47M54 35q9 23 0 47" stroke="#4f8f50" strokeWidth="2.500" fill="none" /><Face x={40} y={59} s={0.74} gap={13} mouth="open" ink="#1f3d2b" delay={1} /><Flower x={40} y={29} s={1.150} c="#ffb04a" /></> },
  { pot: '#e8a03a', band: '#fff3d6', w: 22, art: <><ellipse cx="24" cy="30" rx="14" ry="19" fill="#5aa777" transform="rotate(-16 24 30)" /><ellipse cx="57" cy="28" rx="14" ry="19" fill="#5aa777" transform="rotate(14 57 28)" /><ellipse cx="40" cy="60" rx="23" ry="26" fill="#6cb886" /><path d="M20 26h.1M27 34h.1M56 22h.1M61 32h.1M28 50h.1M53 50h.1M30 74h.1M51 74h.1" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" /><Face x={40} y={59} s={0.7} gap={12} mouth="cat" ink="#1f3d2b" delay={2} /><Flower x={24} y={11} s={0.8} /></> },
  { pot: '#c25b78', band: '#ffd9e1', w: 16, art: <><path d="M40 80V22" stroke="#3f8a63" strokeWidth="30" strokeLinecap="round" /><path d="M31 18v62M40 12v70M49 18v62" stroke="#2f6f4d" strokeWidth="2" /><rect x="26" y="36" width="28" height="22" rx="9" fill="#3f8a63" /><Face x={40} y={44} s={0.6} gap={10} mouth="tiny" ink="#12301f" delay={3} /><Flower x={52} y={12} s={0.8} c="#ff8a5c" /></> },
  { pot: '#6a7fc9', band: '#fff', w: 20, art: <><path d="M40 84Q12 70 6 34q22 12 30 40Q26 40 32 12q14 22 10 60Q50 34 68 22q4 34-22 60z" fill="#78b98a" /><path d="M40 82Q24 66 14 46M40 80Q36 48 34 28M43 80Q54 58 63 38" stroke="#5a9a6c" strokeWidth="2" fill="none" /></> },
];

/** A shelf of dancing plants in the sun. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="cc" data-hop={index % 2}>
      <div className="cc-sun"><i /></div>
      <div className="cc-shelf" />
      <div className="cc-row">
        {PLANTS.map((p, i) => (
          <div key={i} className="kit-hop" style={{ width: `${p.w}%`, '--hop': `${i * 0.07}s` } as CSSProperties}>
            <svg viewBox="0 0 80 128">
              <g className="cc-dance" style={{ animationDelay: `${-i * 0.37}s` }}>{p.art}</g>
              <path d="M13 92h54l-6 34q-21 4-42 0z" fill={p.pot} /><path d="M9 82h62v13H9z" fill={p.pot} /><path d="M9 82h62v13H9z" fill="#fff" opacity=".18" />
              <path d="M16 104q6-6 12 0t12 0 12 0 12 0" fill="none" stroke={p.band} strokeWidth="3.500" />
              {i === 4 && <Face x={40} y={108} s={0.5} gap={13} ink="#23306b" blush="#ffc0cb" delay={0.6} />}
            </svg>
          </div>
        ))}
      </div>
    </div>
  ),
};

export default skin;
