import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './sage-garden.css';

interface BranchProps {
  /** where it grows from, and in which direction (degrees) */
  x: number;
  y: number;
  turn: number;
  length: number;
  bend: number;
  leaves: number;
  /** leaf length and width */
  leaf: [number, number];
  fill: string;
  stem: string;
  delay: number;
  /** round leaves, like eucalyptus */
  round?: boolean;
}

/** One branch: a curved stem with leaves on alternating sides that get smaller towards the tip. */
function Branch({ x, y, turn, length, bend, leaves, leaf: [len, wide], fill, stem, delay, round }: BranchProps) {
  // the stem is a quadratic curve from (0,0) to (length,0) pulled sideways by `bend`
  const at = (t: number) => ({ x: length * t, y: 2 * t * (1 - t) * bend, a: (Math.atan2(2 * (1 - 2 * t) * bend, length) * 180) / Math.PI });
  const shape = round
    ? `M0 0C${len * 0.15} ${-wide} ${len * 0.8} ${-wide * 1.05} ${len} 0C${len * 0.8} ${wide * 1.05} ${len * 0.15} ${wide} 0 0Z`
    : `M0 0C${len * 0.3} ${-wide} ${len * 0.72} ${-wide * 0.8} ${len} 0C${len * 0.72} ${wide * 0.62} ${len * 0.3} ${wide * 0.72} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} style={{ '--d': `${delay}s` } as CSSProperties}>
      <path className="sg-stem" d={`M0 0Q${length / 2} ${bend} ${length} 0`} fill="none" stroke={stem} strokeWidth="1.500" strokeLinecap="round" pathLength={1} />
      {Array.from({ length: leaves }, (_, i) => {
        const t = (i + 0.7) / leaves;
        const p = at(Math.min(t, 1));
        const side = i === leaves - 1 ? 0 : i % 2 ? 1 : -1;
        const size = 1 - 0.52 * t;
        return (
          <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(p.a + side * (62 - 22 * t)).toFixed(1)}) scale(${size.toFixed(2)})`}>
            <g className="sg-leaf" style={{ animationDelay: `calc(var(--d) + ${(t * 1.3).toFixed(2)}s)` }}>
              <path d={shape} fill={fill} />
              <path d={`M0 0L${len * 0.86} 0`} stroke={stem} strokeWidth=".8" strokeOpacity=".55" />
            </g>
          </g>
        );
      })}
    </g>
  );
}

function Berries({ x, y, turn, delay }: { x: number; y: number; turn: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} style={{ '--d': `${delay}s` } as CSSProperties}>
      <path className="sg-stem" d="M0 0Q34-12 74 0M30-5 44-22M46-6 62-18M22-4 38 14M52-4 66 12" fill="none" stroke="#8a5a44" strokeWidth="1.200" strokeLinecap="round" pathLength={1} />
      {[[44, -23], [63, -19], [39, 15], [67, 13], [76, 0]].map(([cx, cy], i) => (
        <circle key={i} className="sg-leaf" cx={cx} cy={cy} r="4.300" fill="#c2714e" style={{ animationDelay: `calc(var(--d) + ${0.7 + i * 0.1}s)` }} />
      ))}
    </g>
  );
}

const initial = (name: string) => [...name.trim()][0]?.toUpperCase() ?? '';

/** Botanical stationery: an arch, eucalyptus and olive branches, and a monogram of both names. */
const skin: Skin = {
  Frame: ({ recipient, sender, children }) => {
    const pair = [initial(sender), initial(recipient)].filter(Boolean);
    return (
      <div className="sg-page">
        <div className="sg-arch">
          <svg className="sg-corner sg-corner-a" viewBox="0 0 220 260" aria-hidden>
            <Branch x={-6} y={34} turn={8} length={186} bend={46} leaves={13} leaf={[42, 11]} fill="#a9ba9b" stem="#6f8468" delay={0.1} />
            <Branch x={14} y={-8} turn={66} length={224} bend={-40} leaves={12} leaf={[36, 17]} fill="#c4d0b6" stem="#7f9477" delay={0.25} round />
            <Branch x={-8} y={4} turn={36} length={150} bend={18} leaves={10} leaf={[34, 9]} fill="#7f9676" stem="#566b50" delay={0.4} />
            <Berries x={22} y={26} turn={24} delay={0.6} />
          </svg>
          <svg className="sg-corner sg-corner-b" viewBox="0 0 220 260" aria-hidden>
            <Branch x={-6} y={30} turn={10} length={190} bend={40} leaves={13} leaf={[42, 11]} fill="#a9ba9b" stem="#6f8468" delay={0.2} />
            <Branch x={12} y={-6} turn={62} length={216} bend={-34} leaves={12} leaf={[36, 17]} fill="#c4d0b6" stem="#7f9477" delay={0.35} round />
            <Branch x={-6} y={6} turn={34} length={140} bend={16} leaves={9} leaf={[34, 9]} fill="#7f9676" stem="#566b50" delay={0.5} />
            <Berries x={18} y={22} turn={30} delay={0.7} />
          </svg>
          <div className="sg-mono" aria-hidden>
            {pair.length === 2 ? (
              <>
                {pair[0]}
                <i>&amp;</i>
                {pair[1]}
              </>
            ) : (
              '❧'
            )}
          </div>
          {children}
        </div>
      </div>
    );
  },
};

export default skin;
