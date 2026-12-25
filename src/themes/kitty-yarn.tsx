import type { CSSProperties } from 'react';
import { PartyHat } from './parts';
import type { Skin } from './types';
import './kitty-yarn.css';

const THREAD = 'M0 30C20 30 30 8 46 12s2 26-10 14 22-20 52-4 42-20 58-10-2 28-12 14 24-16 54-2 32-16 50-8 0 24-10 13 26-15 72-5';

/** The ball rolls towards the cat page by page and leaves its thread on the rug. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const p = total > 1 ? index / (total - 1) : 0;
    const look = -4 + p * 2.500;
    return (
      <div className="ky" data-hop={index % 2} style={{ '--p': p } as CSSProperties}>
        <div className="ky-frames">
          <svg viewBox="0 0 70 84"><rect x="3" y="3" width="64" height="78" rx="4" fill="#fffdfa" stroke="#c98f7a" strokeWidth="5" /><path d="M35 62C18 52 14 40 20 33c6-5 12-1 15 5 3-6 9-10 15-5 6 7 2 19-15 29z" fill="#e8798f" /></svg>
          <svg viewBox="0 0 84 70"><rect x="3" y="3" width="78" height="64" rx="4" fill="#dff0ee" stroke="#c98f7a" strokeWidth="5" /><path d="M8 58q20-26 36-8 14-18 32 8z" fill="#7dbdb4" /><circle cx="60" cy="24" r="8" fill="#ffcf8a" /></svg>
        </div>
        <div className="ky-floor" />
        <svg className="ky-rug" viewBox="0 0 400 60" preserveAspectRatio="none"><ellipse cx="200" cy="30" rx="196" ry="26" fill="#f0b9a8" /><ellipse cx="200" cy="29" rx="170" ry="20" fill="none" stroke="#fff3ec" strokeWidth="4" strokeDasharray="10 8" /></svg>
        <svg className="ky-thread" viewBox="0 0 306 42" preserveAspectRatio="none"><path d={THREAD} fill="none" stroke="#2c8c84" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} /></svg>
        <div className="ky-ball">
          <svg viewBox="0 0 64 64" style={{ transform: `rotate(${p * 900}deg)` }}>
            <circle cx="32" cy="32" r="30" fill="#3fa39a" /><path d="M6 24q26-20 52 0M3 34q29-18 58 0M6 44q26-14 52 0M22 4q-12 28 0 56M36 3q14 28 0 58" fill="none" stroke="#2c8c84" strokeWidth="3" /><path d="M14 14q14-8 28-4" stroke="#8fd6cd" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <svg className="ky-cat" viewBox="0 0 164 150">
          <path className="ky-tail" d="M122 132C158 132 160 88 138 76" stroke="#f0a050" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M38 146C32 104 56 84 84 86s50 26 42 60z" fill="#f5ad60" /><path d="M58 146c-6-28 4-46 20-46s24 18 18 46z" fill="#fff6ea" /><path d="M112 108q10 4 13 14M108 122q12 3 17 12" stroke="#dd8a38" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="60" cy="144" rx="15" ry="7" fill="#fff6ea" /><ellipse cx="98" cy="144" rx="15" ry="7" fill="#fff6ea" />
          <path className="ky-paw" d="M46 118Q28 112 22 100" stroke="#f5ad60" strokeWidth="15" strokeLinecap="round" fill="none" />
          <g className="ky-head">
            <path d="M34 40 30 6 60 24zM108 40 112 6 82 24z" fill="#f5ad60" /><path d="M39 32 37 16l14 9zM103 32l2-16-14 9z" fill="#f79bb0" />
            <ellipse cx="71" cy="56" rx="43" ry="36" fill="#f5ad60" /><path d="M71 20v13M59 22l2 11M83 22l-2 11" stroke="#dd8a38" strokeWidth="5" strokeLinecap="round" /><path d="M71 66q22 0 24 14-8 12-24 12T47 80q2-14 24-14z" fill="#fff6ea" />
            <g className="kit-eyes"><ellipse cx="53" cy="56" rx="9" ry="10" fill="#fff" /><ellipse cx="89" cy="56" rx="9" ry="10" fill="#fff" /><g className="ky-pupils" style={{ transform: `translate(${look}px, 2px)` }}><ellipse cx="54" cy="56" rx="4.600" ry="6.500" fill="#33231f" /><ellipse cx="90" cy="56" rx="4.600" ry="6.500" fill="#33231f" /></g></g>
            <path d="M67 70h8l-4 5z" fill="#e8657f" /><path d="M63 79q4 4 8 0 4 4 8 0" stroke="#33231f" strokeWidth="2.800" fill="none" strokeLinecap="round" /><path d="M36 72 18 68M37 79l-18 3M106 72l18-4M105 79l18 3" stroke="#a87a55" strokeWidth="2" strokeLinecap="round" />
            {p === 1 && <PartyHat x={71} y={24} s={1.050} a="#c9506b" />}
          </g>
        </svg>
      </div>
    );
  },
};

export default skin;
