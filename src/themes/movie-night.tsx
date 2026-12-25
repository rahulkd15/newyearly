import type { CSSProperties } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './movie-night.css';

const HEADS: [number, number, string][] = [[7, 1, '#5b1b2a'], [22, 0.88, '#4a1420'], [38, 1.05, '#5b1b2a'], [62, 0.92, '#4a1420'], [78, 1.08, '#5b1b2a'], [94, 0.9, '#4a1420']];

function Popcorn() {
  return (
    <svg className="mn-popcorn" viewBox="0 0 90 120">
      {[[22, 34], [36, 24], [52, 22], [66, 32], [30, 42], [46, 36], [60, 44], [74, 44], [16, 46]].map(([x, y], i) => <path key={i} className="mn-pop" d={`M${x} ${y}m-9 0a7 7 0 0 1 6-9 7 7 0 0 1 11 2 7 7 0 0 1 1 11 8 8 0 0 1-18-4z`} fill={i % 2 ? '#fff6d8' : '#ffe59a'} style={{ animationDelay: `${i * 0.37}s` }} />)}
      <path d="M10 44h70l-9 74H19z" fill="#fff" /><path d="M10 44h14l4 74h-9zM38 44h14l-2 74h-10zM66 44h14l-9 74h-9z" fill="#d8323c" /><circle cx="45" cy="82" r="20" fill="#fff" /><Face x={45} y={79} s={0.72} gap={12} mouth="open" ink="#4a1420" />
    </svg>
  );
}

/** The curtain opens once, when the greeting starts. Then every page is a title card. */
const skin: Skin = {
  kit: true,
  Scene: () => <div className="mn"><i className="mn-light" /></div>,
  Chrome: ({ index }) => (
    <>
      <div className="mn-curtain mn-left"><i /></div>
      <div className="mn-curtain mn-right"><i /></div>
      <svg className="mn-valance" viewBox="0 0 400 66" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${i * 80} 0)`}><path d="M0 0h80v30Q40 84 0 30z" fill="#a31a26" /><path d="M10 0q4 36 14 48M28 0q2 40 8 56M52 0q-2 40-8 56M70 0q-4 36-14 48" stroke="#7d121d" strokeWidth="3.500" fill="none" /><path d="M0 30Q40 84 80 30" fill="none" stroke="#e9b44c" strokeWidth="6" strokeDasharray="3 2" /></g>
        ))}
      </svg>
      <div className="mn-seats" data-hop={index % 2}>
        {HEADS.map(([x, s, c], i) => <i key={i} style={{ left: `${x}%`, '--w': `${s * 4.6}rem`, background: c, animationDelay: `${i * 0.13}s` } as CSSProperties} />)}
        <Popcorn />
      </div>
    </>
  ),
  Frame: ({ children }) => <div className="mn-screen"><div className="mn-card">{children}</div></div>,
};

export default skin;
