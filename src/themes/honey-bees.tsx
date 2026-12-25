import type { CSSProperties } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './honey-bees.css';

const HEX = 'M0-25 21.600-12.500V12.500L0 25-21.600 12.500V-12.500Z';
const TONES = ['#ffc23a', '#f5a623', '#ffd76a', '#e8920f', '#ffb52e'];
/** column, row of the cells of the two combs */
const COMB_A = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [0, 3]];
const COMB_B = [[0, 0], [1, 0], [2, 0], [1, 1], [2, 1], [2, 2]];

function Comb({ cells, className }: { cells: number[][]; className: string }) {
  return (
    <svg className={className} viewBox="0 0 170 130">
      {cells.map(([c, r], i) => (
        <path key={i} d={HEX} transform={`translate(${c * 46 + (r % 2) * 23} ${r * 40 + 6})`} fill={TONES[(c * 2 + r) % TONES.length]} stroke="#fff6d8" strokeWidth="4" />
      ))}
    </svg>
  );
}

function Bee({ className }: { className: string }) {
  return (
    <div className={`hb-bee ${className}`}>
      <svg viewBox="0 0 84 66">
        <ellipse className="hb-wing" cx="30" cy="16" rx="11" ry="17" fill="#fff" opacity=".9" transform="rotate(-22 30 16)" /><ellipse className="hb-wing" cx="46" cy="14" rx="11" ry="17" fill="#eaf7ff" opacity=".95" transform="rotate(16 46 14)" />
        <path d="M13 42 4 44l9 5z" fill="#4d3012" />
        <ellipse cx="42" cy="43" rx="30" ry="20" fill="#ffcf3a" />
        <path d="M25 26.500q-7 16 0 33l8 2.300q-7-19 0-37.500zM40 23q-6 20 0 40l8-.700q-5-19 0-38.600z" fill="#4d3012" />
        <path d="M62 27q2-10 9-11M68 30q6-7 12-6" stroke="#4d3012" strokeWidth="2.500" fill="none" strokeLinecap="round" /><circle cx="72" cy="15" r="3" fill="#4d3012" /><circle cx="81" cy="23" r="3" fill="#4d3012" />
        <Face x={61} y={42} s={0.52} gap={9} ink="#3a2208" blush="#ff9d7a" />
      </svg>
    </div>
  );
}

function Daisy({ x, h, s, petal, face, delay }: { x: number; h: number; s: number; petal: string; face?: boolean; delay: number }) {
  return (
    <g transform={`translate(${x} 150)`}>
      <g className="hb-stem" style={{ animationDelay: `${delay}s` }}>
        <path d={`M0 0Q6 ${-h / 2} 0 ${-h}`} stroke="#5d9a4a" strokeWidth="5" fill="none" /><path d={`M2 ${-h * 0.42}q14-14 24-6-8 14-24 6Z`} fill="#6fb05a" />
        <g transform={`translate(0 ${-h}) scale(${s})`}>
          {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cy="-21" rx="7.500" ry="13" fill={petal} transform={`rotate(${i * 36})`} />)}
          <circle r="14.500" fill="#f5a623" />
          {face && <Face x={0} y={-2} s={0.56} gap={9} ink="#4d2c08" blush="#ff8a5c" />}
        </g>
      </g>
    </g>
  );
}

const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="hb" style={{ '--i': index } as CSSProperties}>
      <Comb cells={COMB_A} className="hb-comb hb-comb-a" />
      <Comb cells={COMB_B} className="hb-comb hb-comb-b" />
      <svg className="hb-drip" viewBox="0 0 120 100"><path d="M0 0h120v10c-8 0-8 20-18 20S92 14 84 14s-8 60-20 60S56 16 48 16s-8 26-17 26S22 12 14 12 6 20 0 20z" fill="#f5a623" /><path d="M58 24v30M28 18v12" stroke="#ffd76a" strokeWidth="4" strokeLinecap="round" /></svg>
      <svg className="hb-trail" viewBox="0 0 400 700" preserveAspectRatio="none"><path d="M-10 150c90-60 150 40 90 60s-60-70 40-66 180 90 300 10M410 420c-80 60-130-20-90-46s80 50 10 74-200 10-340 40" fill="none" stroke="#c98a1f" strokeOpacity=".5" strokeWidth="2.500" strokeDasharray="1 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
      <svg className="hb-meadow" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax meet">
        <path d="M-520 118Q-300 92-60 112t260-4 260 2 460-6v80H-520z" fill="#b6d98a" />
        {[-330, 0, 330].map((shift) => <g key={shift} className={shift ? 'hb-side' : undefined} transform={`translate(${shift} 0)`}><Daisy x={66} h={74} s={0.95} petal="#fff" delay={0} /><Daisy x={104} h={46} s={0.7} petal="#ffd1dc" delay={-1} /><Daisy x={150} h={62} s={1.1} petal="#fff" face delay={-2} /><Daisy x={206} h={38} s={0.66} petal="#fff" delay={-0.5} /><Daisy x={252} h={70} s={0.9} petal="#ffe08a" delay={-1.6} /><Daisy x={298} h={50} s={1.050} petal="#ffd1dc" face delay={-2.4} /><Daisy x={336} h={76} s={0.8} petal="#fff" delay={-0.9} /></g>)}
        <path d="M-520 146q240-20 460-4t280-4 320 4 420-4v40H-520z" fill="#93c56d" />
      </svg>
      <Bee className="hb-bee-a" /><Bee className="hb-bee-b" /><Bee className="hb-bee-c" />
    </div>
  ),
};

export default skin;
