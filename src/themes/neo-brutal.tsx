import type { Skin } from './types';
import './neo-brutal.css';

const PAPER = ['#ffd43b', '#ff9ec7', '#8fccff', '#a4e59f', '#ff8d59'];

/** A star with `n` points, drawn around 0,0. */
function star(n: number, outer: number, inner: number) {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (i * Math.PI) / n - Math.PI / 2;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  });
  return pts.join(' ');
}
const BURST = star(14, 50, 39);
const SPARK = star(4, 50, 15);

/** Flat colour per page, thick outlines, hard shadows and a ticker. */
const skin: Skin = {
  Scene: ({ index, year, customBg }) => (
    <div className="nb" data-look={index % 2} style={{ backgroundColor: customBg ? 'transparent' : PAPER[index % PAPER.length] }}>
      <i className="nb-dots" />
      <svg className="nb-burst" viewBox="-54 -54 108 108">
        <polygon points={BURST} fill="#fff" stroke="#0d0d0d" strokeWidth="3.5" strokeLinejoin="round" />
        <text textAnchor="middle" y="8" fontFamily="var(--gs-font-h)" fontSize="23" letterSpacing="-1" fill="#0d0d0d">
          {year}
        </text>
      </svg>
      <svg className="nb-spark" viewBox="-54 -54 108 108">
        <polygon points={SPARK} fill="var(--gs-accent)" stroke="#0d0d0d" strokeWidth="6" strokeLinejoin="round" />
      </svg>
      <svg className="nb-zig" viewBox="0 0 120 40">
        <path d="M4 32 24 8l20 24L64 8l20 24L104 8" fill="none" stroke="#0d0d0d" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </div>
  ),
  Chrome: ({ title, year }) => (
    <div className="nb-tick">
      <div>
        {[0, 1].map((k) => (
          <span key={k}>{`${title || 'Happy New Year'} ✳ ${year} ✳ `.repeat(6)}</span>
        ))}
      </div>
    </div>
  ),
};

export default skin;
