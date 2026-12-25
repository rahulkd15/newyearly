import type { CSSProperties } from 'react';
import { garland } from './parts';
import type { Skin } from './types';
import './rangoli.css';

const petal = (len: number, w: number) => `M0 0C${w} ${-len * 0.35} ${w} ${-len * 0.78} 0 ${-len}C${-w} ${-len * 0.78} ${-w} ${-len * 0.35} 0 0Z`;
/** petals per ring, start radius, length, width, colours, turn */
const RINGS: { n: number; r: number; len: number; w: number; c: string[]; turn: number }[] = [
  { n: 8, r: 8, len: 34, w: 14, c: ['#c81e5b'], turn: 0 },
  { n: 8, r: 26, len: 34, w: 13, c: ['#ff9f1c'], turn: 22.5 },
  { n: 16, r: 58, len: 26, w: 11, c: ['#2a9d5c', '#3a6ea5'], turn: 11.25 },
  { n: 16, r: 84, len: 26, w: 15, c: ['#ffd23f', '#ff7aa5'], turn: 0 },
  { n: 32, r: 114, len: 13, w: 6, c: ['#c81e5b', '#ff9f1c'], turn: 0 },
];

function Pattern({ className, turn }: { className: string; turn: number }) {
  return (
    <div className={`rg-art ${className}`} style={{ transform: `rotate(${turn}deg)` }}>
      <svg className="rg-spin" viewBox="-134 -134 268 268">
        <circle r="54" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" /><circle r="80" fill="none" stroke="#c81e5b" strokeOpacity=".5" strokeWidth="2.500" /><circle r="109" fill="none" stroke="#3a6ea5" strokeWidth="4" strokeDasharray=".1 10.700" strokeLinecap="round" />
        {RINGS.map((g, k) => Array.from({ length: g.n }, (_, i) => (
          <g key={`${k}-${i}`} transform={`rotate(${g.turn + (i * 360) / g.n}) translate(0 ${-g.r})`}>
            <path className="rg-petal" d={petal(g.len, g.w)} fill={g.c[i % g.c.length]} stroke="#fffaf0" strokeWidth="1.600" style={{ animationDelay: `${0.25 + k * 0.32 + i * 0.03}s` }} />
          </g>
        )))}
        <circle r="11" fill="#ffd23f" /><circle r="5" fill="#c81e5b" />
      </svg>
    </div>
  );
}

function Diya({ className, delay }: { className: string; delay: number }) {
  return (
    <svg className={`rg-diya ${className}`} viewBox="0 0 90 92">
      <circle cx="45" cy="34" r="30" fill="#ffd86b" opacity=".4" className="rg-glow" style={{ animationDelay: `${delay}s` }} />
      <path className="rg-flame" d="M45 6c14 18 14 36 0 44-14-8-14-26 0-44z" fill="#ff9f1c" style={{ animationDelay: `${delay}s` }} /><path className="rg-flame" d="M45 22c7 10 7 20 0 26-7-6-7-16 0-26z" fill="#fff3b0" style={{ animationDelay: `${delay + 0.1}s` }} />
      <path d="M5 50q40 16 80 0-4 34-40 36T5 50z" fill="#b5492b" /><path d="M5 50q40 16 80 0-3 8-8 12-32 10-64 0-6-6-8-12z" fill="#d96a3f" /><path d="M20 68h.1M32 73h.1M45 75h.1M58 73h.1M70 68h.1" stroke="#ffd23f" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** Rangolis bloom ring by ring, a marigold toran hangs over the page, diyas flicker below. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="rg">
      <Pattern className="rg-a" turn={index * 22.5} />
      <Pattern className="rg-b" turn={index * -22.5} />
      <Diya className="rg-d1" delay={0} /><Diya className="rg-d2" delay={-0.7} /><Diya className="rg-d3" delay={-1.3} />
      <svg className="rg-toran" viewBox="0 0 400 74" preserveAspectRatio="xMidYMin meet">
        {garland(24, 1520, 0).map(({ x }, i) => <path key={i} className="rg-leaf" d={`M${x - 560} 4q-9 22 0 42 9-20 0-42z`} fill={i % 2 ? '#3f9a56' : '#2f8248'} style={{ animationDelay: `${-i * 0.4}s` } as CSSProperties} />)}
        {garland(96, 1520, 30, 12).map(({ x, y }, i) => (
          <g key={i} transform={`translate(${x - 560} ${y + 6})`}><circle r="8" fill={i % 2 ? '#ff9f1c' : '#ffc02e'} /><circle r="4.600" fill={i % 2 ? '#ffb84a' : '#ffd86b'} /><circle r="1.800" fill="#e07b00" /></g>
        ))}
      </svg>
    </div>
  ),
};

export default skin;
