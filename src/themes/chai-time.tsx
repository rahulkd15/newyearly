import type { CSSProperties } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './chai-time.css';

function Steam({ x, y, d = 0 }: { x: number; y: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round">
      {[-13, 0, 13].map((dx, i) => <path key={dx} className="ct-steam" d={`M${dx} 0q-7-9 0-18t0-18`} style={{ animationDelay: `${d + i * 0.5}s` }} />)}
    </g>
  );
}

function Glass({ className, hop, mouth }: { className: string; hop: number; mouth: 'smile' | 'cat' }) {
  return (
    <svg className={`kit-hop ${className}`} viewBox="0 -46 88 152" style={{ '--hop': `${hop}s` } as CSSProperties}>
      <Steam x={44} y={0} d={hop * 3} />
      <path d="M9 6h70l-9 92q-26 7-52 0z" fill="#fff" opacity=".6" /><path d="M12 18h64l-8 78q-24 6-48 0z" fill="#c9834a" /><path d="M12 18h64l-1.500 12q-31 7-61 0z" fill="#e9bd8a" />
      <path d="M25 34l3 62M63 34l-3 62M44 36v63" stroke="#a5632f" strokeOpacity=".45" strokeWidth="2.500" />
      <path d="M9 6h70l-9 92q-26 7-52 0z" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinejoin="round" /><path d="M20 14l4 50" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <Face x={44} y={58} s={0.86} gap={14} mouth={mouth} ink="#3f200c" blush="#ff9f7a" delay={hop * 5} />
    </svg>
  );
}

/** A tapri table: kettle, two cutting chai, a samosa. The message comes on a biscuit. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="ct" data-hop={index % 2}>
      <svg className="ct-awning" viewBox="0 0 400 54" preserveAspectRatio="none">
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 40} 0h40v34a20 18 0 0 1-40 0z`} fill={i % 2 ? '#fff6e6' : '#1f7f74'} />)}
      </svg>
      <div className="ct-table" />
      <div className="ct-row">
        <svg className="ct-samosa kit-hop" viewBox="0 0 116 100" style={{ '--hop': '0.2s' } as CSSProperties}>
          <path d="M58 5 110 82q-52 20-104 0z" fill="#dc963c" /><path d="M58 5 110 82q-22 8-44 9z" fill="#c97f28" opacity=".55" /><path d="M6 82q8-8 14 2 8-7 14 3 8-6 14 3 8-5 14 3 8-6 14 1 8-7 14-1 8-8 14-3" stroke="#f0bb6c" strokeWidth="4.500" fill="none" strokeLinecap="round" />
          <Face x={57} y={56} s={1.020} gap={15} mouth="open" ink="#4a2408" blush="#ff9a6b" />
        </svg>
        <Glass className="ct-glass-a" hop={0} mouth="smile" />
        <Glass className="ct-glass-b" hop={0.12} mouth="cat" />
        <svg className="ct-kettle" viewBox="0 -30 176 160">
          <Steam x={20} y={30} d={0.8} />
          <path d="M66 34q30-50 76 0" fill="none" stroke="#2b3b46" strokeWidth="9" strokeLinecap="round" /><path d="M46 92 14 50l14-10 36 30z" fill="#7d9aa8" />
          <path d="M42 122q-16-70 60-76 76 6 60 76-60 12-120 0z" fill="#9db9c6" /><path d="M124 50q46 14 38 72-20 4-34 5 18-40-4-77z" fill="#7d9aa8" /><path d="M70 50q32-16 64 0-32 10-64 0z" fill="#c9dbe3" /><circle cx="102" cy="36" r="7" fill="#2b3b46" />
          <path d="M58 72q4-10 14-14" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".8" /><Face x={98} y={88} s={1.150} gap={17} ink="#22313a" blush="#ffb0a0" delay={2} />
        </svg>
      </div>
    </div>
  ),
};

export default skin;
