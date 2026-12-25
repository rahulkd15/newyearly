import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './gift-wrap.css';

const HEART = 'M30 52C8 38 4 22 12 13 20 6 28 12 30 20 32 12 40 6 48 13 56 22 52 38 30 52Z';
const STAR = 'M30 5 37 23 56 24 41 36 46 54 30 44 14 54 19 36 4 24 23 23Z';
const POP: [string, string, number, number][] = [[HEART, '#ff6f91', -34, 0], [STAR, '#ffd166', 32, 0.2], [HEART, '#ffd166', -12, 0.5], [STAR, '#fff', 12, 0.75], [HEART, '#7fd3bd', 44, 1], [STAR, '#ff9d5c', -46, 1.2]];

function Bow() {
  return (
    <svg className="gw-bow" viewBox="0 0 200 124">
      <path d="M94 62 62 120l19-6 8 10 19-56zM106 62l32 58-19-6-8 10-19-56z" fill="#a8234a" />
      <path className="gw-loop-l" d="M98 58C80 10 14-6 8 30S62 78 98 62z" fill="#d93a64" /><path className="gw-loop-r" d="M102 58c18-48 84-64 90-28s-54 48-90 32z" fill="#d93a64" />
      <path d="M92 56C74 28 34 18 27 34s34 28 65 26zM108 56c18-28 58-38 65-22s-34 28-65 26z" fill="#a8234a" /><path d="M20 22q10-12 28-10M180 22q-10-12-28-10" stroke="#ff9db3" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="84" y="42" width="32" height="34" rx="10" fill="#e8507a" /><path d="M93 48v22M107 48v22" stroke="#a8234a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Every page has its own wrapping paper; on the last one the box is open. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total, customBg }) => (
    <div className="gw" data-paper={customBg ? 'own' : index % 5}>
      <i className="gw-ribbon gw-ribbon-v" /><i className="gw-ribbon gw-ribbon-h" />
      {total > 1 && index === total - 1 && (
        <div className="gw-box">
          {POP.map(([d, c, x, t], i) => <svg key={i} className="gw-pop" viewBox="0 0 60 60" style={{ '--x': `${x * 0.13}rem`, animationDelay: `${0.5 + t}s` } as CSSProperties}><path d={d} fill={c} stroke="#4a1d33" strokeWidth="2.500" strokeLinejoin="round" /></svg>)}
          <svg className="gw-carton" viewBox="0 0 200 120"><path d="M14 22h172v90q0 6-6 6H20q-6 0-6-6z" fill="#1f7f78" /><path d="M86 22h28v96H86z" fill="#d93a64" /><path d="M14 22h172v14H14z" fill="#4a1d33" opacity=".22" /><g className="gw-lid"><path d="M4 0h192v26H4z" fill="#2a9c93" /><path d="M86 0h28v26H86z" fill="#e8507a" /></g></svg>
        </div>
      )}
    </div>
  ),
  Frame: ({ children }) => (
    <div className="gw-wrap"><div className="gw-gift"><div className="gw-top" aria-hidden><Bow /></div><div className="gw-tag"><i aria-hidden />{children}</div></div></div>
  ),
};

export default skin;
