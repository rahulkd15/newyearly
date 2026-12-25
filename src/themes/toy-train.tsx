import { useId, type CSSProperties } from 'react';
import { Cloud, Face } from './parts';
import type { Skin } from './types';
import './toy-train.css';

function Wheel({ x }: { x: number }) {
  return (
    <g className="tt-wheel">
      <circle cx={x} cy="78" r="9.500" fill="#2b3038" />
      <circle cx={x} cy="78" r="5" fill="#e4cf9b" />
      <path d={`M${x - 9} 78h18M${x} 69v18`} stroke="#e4cf9b" strokeWidth="1.700" />
    </g>
  );
}

const PEOPLE = [
  { skin: '#d99a6c', hair: '#2b2320' },
  { skin: '#b9774b', hair: '#1d1a1a' },
  { skin: '#e8b48a', hair: '#5a3324' },
];

function Coach({ x, color, first }: { x: number; color: string; first: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M88 68h12" stroke="#2b3038" strokeWidth="4" />
      <path d="M2 28q2-9 12-9h64q10 0 12 9z" fill="#fff3d6" />
      <rect x="4" y="28" width="84" height="44" rx="4" fill={color} />
      <path d="M4 58h84v5H4z" fill="#ffd34d" />
      {[12, 37.5, 63].map((wx, i) => {
        const who = PEOPLE[(first + i) % 3];
        return (
          <g key={wx}>
            <rect x={wx} y="34" width="17" height="18" rx="3" fill="#e2f5f7" />
            <path d={`M${wx + 2.500} 52a6 6.500 0 0 1 12 0z`} fill={who.skin} />
            <path d={`M${wx + 2.200} 47.500a6.300 6.300 0 0 1 12.600 0q-6-3-12.600 0z`} fill={who.hair} />
          </g>
        );
      })}
      <Wheel x={20} />
      <Wheel x={72} />
    </g>
  );
}

const HILLS = [
  { fill: '#b7dcb4', h: 48, dx: 1, d: 'M0 96C50 30 96 34 150 84S262 116 316 58 392 40 420 70V300H0Z' },
  { fill: '#8fc39a', h: 38, dx: 2.500, d: 'M0 60C46 96 104 100 158 60S256 18 312 62 392 92 420 66V300H0Z' },
];

/** A hill railway. The train stops a bit further along the bridge on every page. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const arch = useId();
    return (
      <div className="tt" style={{ '--p': total > 1 ? index / (total - 1) : 0 } as CSSProperties}>
        <i className="tt-sun" />
        <Cloud className="tt-cloud tt-cloud-a" />
        <Cloud className="tt-cloud tt-cloud-b" />
        {HILLS.map((l) => (
          <svg key={l.fill} className="tt-hill" viewBox="0 0 400 300" preserveAspectRatio="none" style={{ height: `${l.h}cqh`, transform: `translateX(${-index * l.dx}%)` }}>
            <path d={l.d} fill={l.fill} />
          </svg>
        ))}
        <svg className="tt-bridge" width="100%">
          <defs>
            <pattern id={arch} width="76" height="96" patternUnits="userSpaceOnUse">
              <path d="M0 0h76v96H62V44a24 24 0 0 0-48 0v52H0z" fill="#c98f66" />
              <path d="M0 0h76v9H0z" fill="#a96f4c" />
              <path d="M10 44a28 28 0 0 1 56 0h-4a24 24 0 0 0-48 0z" fill="#e2b088" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${arch})`} />
        </svg>
        <svg className="tt-train" viewBox="0 0 402 88">
          <Coach x={0} color="#2f7d6b" first={0} />
          <Coach x={98} color="#e08a2e" first={1} />
          <Coach x={196} color="#3b78b8" first={2} />
          <g transform="translate(294 0)">
            {[0, 1, 2].map((i) => (
              <circle key={i} className="tt-puff" cx="84" cy="10" r="8" fill="#fff" style={{ animationDelay: `${i * 0.7}s` }} />
            ))}
            <path d="M2 18q2-7 10-7h22q8 0 9 7z" fill="#8f2219" />
            <rect x="5" y="18" width="36" height="54" rx="4" fill="#cf3a2b" />
            <rect x="12" y="26" width="22" height="19" rx="3" fill="#e2f5f7" />
            <path d="M15 45a8 8.500 0 0 1 16 0z" fill="#d99a6c" />
            <path d="M14 37h18v-4q-9-6-18 0z" fill="#21508a" />
            <path d="M76 34V20h-4v-6h20v6h-4v14z" fill="#2b3038" />
            <path d="M54 36q0-10 9-10t9 10z" fill="#ffd34d" />
            <rect x="38" y="34" width="60" height="38" rx="14" fill="#cf3a2b" />
            <Face x={78} y={48} s={0.62} gap={13} mouth="smile" ink="#3b1512" blush="#ff9a86" />
            <path d="M92 72h12l-6-10h-6z" fill="#ffd34d" />
            <Wheel x={18} />
            <Wheel x={52} />
            <Wheel x={82} />
          </g>
        </svg>
        <svg className="tt-front" viewBox="0 0 400 100" preserveAspectRatio="none">
          <path d="M0 26C70 2 140 4 210 18S340 34 400 12V100H0Z" fill="#3f7f5c" />
          <path d="M0 52C80 34 150 40 220 50s130 10 180-6v56H0Z" fill="#2f6a4c" />
        </svg>
      </div>
    );
  },
};

export default skin;
