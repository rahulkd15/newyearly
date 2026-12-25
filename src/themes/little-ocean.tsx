import type { CSSProperties } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './little-ocean.css';

function Fish({ a, b, className, style }: { a: string; b: string; className: string; style?: CSSProperties }) {
  return (
    <svg className={`lo-fish ${className}`} viewBox="0 0 70 44" style={style}>
      <path className="lo-tail" d="M18 22 2 8q-3 14 0 28z" fill={b} />
      <path d="M28 8q9-11 21-1zM32 37q7 8 15 1z" fill={b} />
      <ellipse cx="39" cy="22" rx="27" ry="17" fill={a} />
      <path d="M31 7q9 15 0 30M41 6q8 16 0 32" fill="none" stroke="#fff" strokeWidth="4.500" strokeOpacity=".75" />
      <circle cx="54" cy="18" r="4.600" fill="#fff" />
      <circle cx="55" cy="18" r="2.600" fill="#0f3b48" />
      <ellipse cx="51" cy="27" rx="4" ry="2.500" fill="#ff7f8f" opacity=".7" />
      <path d="M64 24q-4 4-8 1" fill="none" stroke="#0f3b48" strokeWidth="1.800" strokeLinecap="round" />
    </svg>
  );
}

const BUBBLES = [[8, 1.500, 0, 11], [20, 0.800, 3, 9], [34, 1.100, 6, 12], [52, 0.700, 1.500, 8], [66, 1.400, 4.500, 13], [80, 0.900, 2.500, 10], [92, 1.200, 7, 12], [73, 0.600, 9, 9]];

function Weed({ x, h, color, delay }: { x: number; h: number; color: string; delay: number }) {
  return (
    <g transform={`translate(${x} 118) scale(1 ${h})`}>
      <path className="lo-weed" d="M0 0C-12-18 12-32 0-52S12-84 2-104" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" style={{ animationDelay: `${delay}s` }} />
    </g>
  );
}

/** Bright shallow water with a whale, a school of fish and a sandy floor. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="lo" data-side={index % 2}>
      <div className="lo-rays" />
      <Fish className="lo-swim-a" a="#ff8a5c" b="#f0623a" />
      <Fish className="lo-swim-b" a="#ffd166" b="#f0a020" />
      <Fish className="lo-swim-c" a="#b48be0" b="#8a5fc4" />
      <Fish className="lo-swim-d" a="#ff9dbb" b="#e8668f" />
      <div className="lo-whale">
        <svg viewBox="0 0 200 116">
          <path d="M18 64C14 32 48 12 92 14c36 2 56 20 64 36 8-4 15-15 17-28 8 5 15 5 21 0-1 20-11 38-31 45-9 22-38 37-73 37-40 0-68-14-72-40z" fill="#4c93d9" />
          <path d="M20 72c22 13 74 17 116 5-12 17-29 27-47 27-38 0-62-12-69-32z" fill="#e4f3fc" />
          <path d="M34 85h84M48 94h56" stroke="#b9dbf0" strokeWidth="2.500" strokeLinecap="round" />
          <path d="M96 78q8 24 30 26 2-18-10-30z" fill="#3b7cc0" />
          <Face x={56} y={54} s={0.95} gap={18} ink="#12304a" blush="#ff9db3" />
        </svg>
      </div>
      <svg className="lo-floor" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax meet">
        <Weed x={72} h={1} color="#2f9e78" delay={0} />
        <Weed x={88} h={0.700} color="#4bb58d" delay={-1.200} />
        <Weed x={330} h={0.950} color="#2f9e78" delay={-0.600} />
        {[-190, 590].map((x) => <g key={x}><Weed x={x} h={0.9} color="#2f9e78" delay={-0.3} /><Weed x={x + 17} h={0.62} color="#4bb58d" delay={-1.6} /><Weed x={x - 90} h={0.5} color="#4bb58d" delay={-2.2} /></g>)}
        <Weed x={314} h={0.620} color="#4bb58d" delay={-2} />
        <path d="M108 116V92M108 106 95 94V84M108 101l13-11V79" stroke="#ff7f9a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M294 118V98M294 108l-11-10V90M294 105l11-10V86" stroke="#ff9d5c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M-460 104C-300 84-160 110-20 98S90 98 170 104s170 10 270-8 260 14 420-2v60H-460z" fill="#ffe2a8" />
        <path d="M-460 122q200-14 400-4t280 2 300-4 340 2v40H-460z" fill="#f8d08a" />
        <g transform="translate(152 108) rotate(-8)">
          <path d="M0-19 5.500-6.500 19-5.500 8.500 3 12 17 0 9.500-12 17-8.500 3-19-5.500-5.500-6.500z" fill="#ff8a5c" stroke="#ff8a5c" strokeWidth="6" strokeLinejoin="round" />
          <Face x={0} y={-2} s={0.42} gap={11} ink="#7a2a12" blush="#ffc2a8" />
        </g>
        <g className="lo-crab" transform="translate(232 0)">
          <g>
            <path d="M-20 112-29 104M-16 116l-12 5M20 112l9-8M16 116l12 5" stroke="#d8432f" strokeWidth="4" strokeLinecap="round" />
            <circle cx="-31" cy="99" r="6" fill="#e4573d" /><circle cx="31" cy="99" r="6" fill="#e4573d" />
            <ellipse cy="110" rx="20" ry="13" fill="#e4573d" />
            <Face x={0} y={107} s={0.5} gap={13} ink="#54140c" blush="#ffab98" />
          </g>
        </g>
      </svg>
      {BUBBLES.map(([x, s, d, t], i) => (
        <i key={i} className="lo-bubble" style={{ left: `${x}%`, width: `${s}rem`, height: `${s}rem`, animationDelay: `${-d}s`, animationDuration: `${t}s` }} />
      ))}
    </div>
  ),
};

export default skin;
