import type { Skin } from './types';
import './cherry-blossom.css';

const PETAL = 'M0 0C-8-5-7.500-15-2-15.500L0-12.500 2-15.500C7.500-15 8-5 0 0Z';
/** x, y, size of every flower, from the thick end of the branch to its tips */
const FLOWERS: [number, number, number][] = [[268, 30, 0.8], [236, 34, 1], [206, 46, 0.75], [180, 60, 1.150], [208, 84, 0.9], [188, 102, 0.7], [170, 134, 1.1], [152, 116, 0.75], [146, 78, 0.9], [120, 90, 1.050], [98, 142, 1.150], [114, 120, 0.7], [84, 74, 0.8], [66, 94, 1.1], [228, 6, 0.9], [44, 108, 0.7], [82, 160, 0.7], [178, 156, 0.65]];
const BUDS: [number, number][] = [[196, 118], [134, 132], [56, 78], [104, 60], [30, 96], [160, 168], [74, 176], [212, 20]];

function Branch({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 300 190">
      <g fill="none" stroke="#4b3437" strokeLinecap="round">
        <path className="cb-wood" d="M330 14C270 34 214 30 176 60" strokeWidth="10" pathLength={1} />
        <path className="cb-wood" d="M182 56C156 80 110 98 66 94" strokeWidth="6" pathLength={1} />
        <path className="cb-wood" d="M70 94q-24 2-42 4M206 44c-6 34-28 56-36 92M150 80c-14 24-26 34-54 64M252 32C244 14 236 8 224-4M170 136l-10 32M98 142l-24 34M206 80l-12 38M120 92 102 60" strokeWidth="3" pathLength={1} />
      </g>
      {BUDS.map(([x, y], i) => <ellipse key={i} className="cb-bloom" cx={x} cy={y} rx="4" ry="5.500" fill="#e27a92" style={{ animationDelay: `${0.8 + i * 0.12}s` }} />)}
      {FLOWERS.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47}) scale(${s})`}>
          <g className="cb-bloom" style={{ animationDelay: `${0.9 + i * 0.11}s` }}>
            {[0, 72, 144, 216, 288].map((r) => <path key={r} d={PETAL} transform={`rotate(${r})`} fill={i % 3 ? '#f8c3ce' : '#f3a5b6'} />)}
            {[36, 108, 180, 252, 324].map((r) => <path key={r} d="M0 0V-6" transform={`rotate(${r})`} stroke="#c4476a" strokeWidth="1" />)}
            <circle r="2.600" fill="#c4476a" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Ink, paper and a blooming branch. Text sits low and left, like on a print. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="cb" data-spot={index % 3}>
      <i className="cb-sun" />
      <svg className="cb-hills" viewBox="0 0 400 160" preserveAspectRatio="none">
        <path d="M0 110 70 44l44 34 62-62 74 82 52-40 98 70v62H0z" fill="#f0dfdc" />
        <path d="M0 132 90 92l70 30 84-46 78 44 78-26v96H0z" fill="#e8d1cf" />
      </svg>
      <Branch className="cb-branch cb-branch-a" />
      <Branch className="cb-branch cb-branch-b" />
    </div>
  ),
};

export default skin;
