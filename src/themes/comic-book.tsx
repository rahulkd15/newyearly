import type { Skin } from './types';
import './comic-book.css';

const PAPER = ['#ffe14a', '#59c3f2', '#ff8fb8', '#8ddc8a', '#ff9a4a'];
const SOUND = ['POW!', 'AWW!', 'WOW!', 'YAY!', 'BOOM!', 'ZING!'];
const SPIKES = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 62 + ((i * 7) % 5) : 90 + ((i * 13) % 14);
  const a = (i * Math.PI) / 16;
  return `${(Math.cos(a) * r * 1.250).toFixed(0)},${(Math.sin(a) * r * 0.800).toFixed(0)}`;
}).join(' ');

/** Halftone, speed lines and a new sound effect for every page. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, customBg }) => (
    <div className="cm" style={{ backgroundColor: customBg ? 'transparent' : PAPER[index % PAPER.length] }}>
      <i className="cm-rays" />
      <i className="cm-dots cm-dots-a" /><i className="cm-dots cm-dots-b" />
    </div>
  ),
  Chrome: ({ index }) => (
    <svg key={index} className="cm-pow" data-side={index % 2} viewBox="-130 -84 260 168">
      <polygon points={SPIKES} fill="#141414" transform="translate(7 8)" /><polygon points={SPIKES} fill="#e8313a" stroke="#141414" strokeWidth="5" strokeLinejoin="round" /><polygon points={SPIKES} fill="#ffe14a" stroke="#141414" strokeWidth="4" strokeLinejoin="round" transform="scale(.780)" />
      <text textAnchor="middle" y="19" fontFamily="var(--gs-font-h)" fontSize="54" fill="#fff" stroke="#141414" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">{SOUND[index % SOUND.length]}</text>
    </svg>
  ),
};

export default skin;
