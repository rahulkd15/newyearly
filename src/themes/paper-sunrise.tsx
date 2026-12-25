import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './paper-sunrise.css';

/** Sky from just before dawn to full morning. */
const SKY = ['#f8d3bf', '#fbdcbb', '#fde5b9', '#fdedc6', '#dcefee'];

/** Back to front: colour, height in % of the screen, sideways drift per page, outline. */
const HILLS = [
  { fill: '#f0aa8c', h: 47, dx: 1.2, d: 'M0 96 C40 40 78 30 118 66 C150 94 176 92 214 52 C248 18 286 26 322 62 C356 94 384 82 420 58 V300 H0Z' },
  { fill: '#dd7d62', h: 38, dx: 2.4, d: 'M0 58 C36 82 74 102 120 74 C168 44 196 22 240 48 C284 74 318 112 360 92 C384 80 402 66 420 60 V300 H0Z' },
  { fill: '#3f8a84', h: 29, dx: 3.8, d: 'M0 74 C44 36 92 28 138 62 C182 94 224 104 268 74 C312 44 360 30 420 70 V300 H0Z' },
  { fill: '#24605f', h: 20, dx: 5.4, d: 'M0 44 C52 74 98 92 150 66 C206 38 252 30 304 58 C346 80 384 78 420 60 V300 H0Z' },
  { fill: '#17413f', h: 12.5, dx: 7, d: 'M0 70 C60 34 118 26 176 52 C236 80 296 84 350 56 C378 42 400 40 420 44 V300 H0Z' },
];

function Tree({ x, b, s, c }: { x: number; b: number; s: number; c: string }) {
  return (
    <svg className="ps-tree" viewBox="0 0 40 70" style={{ left: `${x}%`, bottom: `${b}cqh`, width: `${s}cqmin`, color: c }}>
      <path d="M18 58h4v12h-4z" fill="#0f2f2e" />
      <path d="M20 0 32 24H8zM20 13 35 42H5zM20 29 39 60H1z" fill="currentColor" />
    </svg>
  );
}

function Kite({ className, a, b }: { className: string; a: string; b: string }) {
  return (
    <svg className={`ps-kite ${className}`} viewBox="0 0 60 130">
      <path d="M30 62C26 84 42 92 34 128" fill="none" stroke="#1f3638" strokeOpacity=".45" strokeWidth="1.2" />
      <path d="M30 2 54 30 30 62Z" fill={a} />
      <path d="M30 2 6 30 30 62Z" fill={b} />
      <path d="M26 76l12 4-11 5zM40 100l-12 3 10 6z" fill={a} />
    </svg>
  );
}

/** Cut-paper landscape. The sun climbs from page to page and the sky brightens with it. */
const skin: Skin = {
  Scene: ({ index, total, customBg }) => {
    const p = total > 1 ? index / (total - 1) : 0;
    return (
      <div className="ps" style={{ backgroundColor: customBg ? 'transparent' : SKY[Math.round(p * (SKY.length - 1))], '--p': p, '--x': Math.min(1, p * 3) } as CSSProperties}>
        <div className="ps-sun">
          <i />
          <i />
          <i />
        </div>
        <svg className="ps-cloud ps-cloud-a" viewBox="0 0 120 44"><path d="M14 42a14 14 0 0 1 2-28 22 22 0 0 1 41-6 17 17 0 0 1 29 8 13 13 0 0 1 20 26Z" fill="#fff8ec" /></svg>
        <svg className="ps-cloud ps-cloud-b" viewBox="0 0 120 44"><path d="M12 42a12 12 0 0 1 4-24 19 19 0 0 1 36-8 22 22 0 0 1 38 8 12 12 0 0 1 16 24Z" fill="#fff8ec" /></svg>
        <Kite className="ps-kite-a" a="#d9481f" b="#f4c35a" />
        <Kite className="ps-kite-b" a="#2a6b67" b="#9fd0c4" />
        {HILLS.map((l, i) => (
          <svg key={i} className="ps-hill" viewBox="0 0 400 300" preserveAspectRatio="none" style={{ height: `${l.h}cqh`, transform: `translateX(${(-index * l.dx) / 4}%)` }}>
            <path d={l.d} fill={l.fill} />
          </svg>
        ))}
        <Tree x={5} b={9} s={11} c="#0f3533" />
        <Tree x={13} b={8.6} s={8} c="#134240" />
        <Tree x={84} b={8.8} s={9} c="#134240" />
        <Tree x={90} b={9.2} s={12} c="#0f3533" />
      </div>
    );
  },
};

export default skin;
