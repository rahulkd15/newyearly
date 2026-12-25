import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './origami.css';

/** light, base, shade, deep */
const PAPERS: [string, string, string, string][] = [['#f2866c', '#d2533b', '#b8412b', '#94311f'], ['#6cb7ba', '#2f7f86', '#24686e', '#184d52'], ['#f6d28a', '#e9b44c', '#d0983a', '#a87726'], ['#ffffff', '#efe9dc', '#ddd4c2', '#c3b8a2'], ['#f4b6b0', '#e58f8b', '#cc7470', '#a95954']];

function Crane({ paper: [a, b, c, d], className, style, still }: { paper: [string, string, string, string]; className?: string; style?: CSSProperties; still?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 240 160" style={style}>
      <g className={still ? undefined : 'og-far'}><path d="M172 6 112 96l42 0z" fill={c} /><path d="M172 6l-18 90 20-14z" fill={d} /></g>
      <path d="M14 54 104 96 90 116z" fill={d} /><path d="M14 54 104 96l-3-13z" fill={b} />
      <path d="M212 36 140 96l16 16z" fill={b} /><path d="M212 36 140 96l-2-10z" fill={a} /><path d="M212 36l20 21-26-5z" fill={c} />
      <path d="M90 116 104 90l50 6 2 16-34 30z" fill={c} /><path d="M104 90l50 6-32 46z" fill={b} />
      <g className={still ? undefined : 'og-near'}><path d="M66 2 96 100l50-2z" fill={a} /><path d="M66 2l80 96-14-34z" fill={b} /></g>
    </svg>
  );
}

/** side, distance from the edge (%), thread length (% of the page), size (rem), paper */
const THREADS: ['left' | 'right', number, number, number, number][] = [['left', 1, 17, 3.6, 0], ['left', 15, 8, 2.9, 2], ['right', 2, 22, 3.8, 1], ['right', 17, 10, 3, 4], ['left', -3, 44, 3, 3], ['right', -3, 50, 3, 2]];

const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="og" data-spot={index % 3}>
      <svg className="og-folds" viewBox="0 0 400 700" preserveAspectRatio="none"><path d="M0 0 400 700M400 0 0 700M200 0v700M0 350h400M0 175 200 0l200 175L200 350zM0 525l200-175 200 175-200 175z" fill="none" stroke="#e3dccd" strokeWidth="1.500" vectorEffect="non-scaling-stroke" /></svg>
      <i className="og-corner og-corner-a" /><i className="og-corner og-corner-b" />
      {THREADS.map(([side, x, len, s, p], i) => (
        <div key={i} className="og-thread" style={{ [side]: `${x}%`, height: `${len}cqh`, animationDelay: `${-i * 0.8}s` }}><Crane paper={PAPERS[p]} still style={{ width: `${s}rem`, marginLeft: `${-s / 2}rem` }} /></div>
      ))}
      <div className="og-flight"><Crane paper={PAPERS[index % 3]} className="og-big" /></div>
    </div>
  ),
};

export default skin;
