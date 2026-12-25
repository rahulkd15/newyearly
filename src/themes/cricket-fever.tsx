import { useId } from 'react';
import type { Skin } from './types';
import './cricket-fever.css';

function Batter() {
  return (
    <svg className="cf-batter" viewBox="0 0 150 170">
      <g stroke="#f4ead2" strokeWidth="5" strokeLinecap="round"><path d="M14 166v-62M26 166v-62M38 166v-62" /></g><path d="M12 103h13M27 103h13" stroke="#c9a869" strokeWidth="4" strokeLinecap="round" />
      <path d="M68 116 60 160M92 116l10 44" stroke="#0f5fa8" strokeWidth="17" strokeLinecap="round" /><path d="M64 132l-5 30M97 132l6 30" stroke="#fff" strokeWidth="17" strokeLinecap="round" /><path d="M55 145h16M54 153h16M92 145h17M94 153h17" stroke="#c9d6e2" strokeWidth="2.500" /><path d="M50 166h20M96 166h22" stroke="#10324f" strokeWidth="8" strokeLinecap="round" />
      <path d="M58 122q-4-44 10-54h26q12 10 8 54z" fill="#1f7fd6" /><path d="M58 112h44v8H58z" fill="#ff8a2a" /><text x="80" y="101" textAnchor="middle" fontSize="23" fontWeight="700" fill="#fff" fontFamily="var(--gs-font-h)">27</text>
      <g className="cf-swing"><path d="M70 76 98 92M94 74l12 18" stroke="#c98a5c" strokeWidth="10" strokeLinecap="round" /><circle cx="102" cy="93" r="9" fill="#fff" /><path d="M104 88 114 62" stroke="#3a2a22" strokeWidth="6" strokeLinecap="round" /><path d="M108 66 122 12q8-4 13 2l-12 56q-7 4-15-4z" fill="#e6b873" stroke="#b98842" strokeWidth="2" /><path d="M124 22l7 2" stroke="#e2452c" strokeWidth="6" /></g>
      <circle cx="80" cy="48" r="19" fill="#d99a6c" /><path d="M60 47q-1-22 20-23 22 1 21 22l9 5H70q-6 0-10-4z" fill="#0f5fa8" /><path d="M74 52h28M76 59h24M88 48v16" stroke="#dfe7ee" strokeWidth="2.500" /><path d="M78 65q5 3 10 0" stroke="#5a3320" strokeWidth="2" fill="none" />
    </svg>
  );
}

function Umpire() {
  return (
    <svg className="cf-umpire" viewBox="0 0 90 150">
      <path d="M36 108v36M54 108v36" stroke="#2b3947" strokeWidth="11" strokeLinecap="round" /><g className="cf-arms"><path d="M30 66 16 18M60 66l14-48" stroke="#fff" strokeWidth="11" strokeLinecap="round" /><circle cx="15" cy="13" r="6" fill="#b9774b" /><circle cx="75" cy="13" r="6" fill="#b9774b" /></g>
      <path d="M26 112q-3-46 10-54h18q13 8 10 54z" fill="#fff" /><path d="M45 60v50" stroke="#c9d6e2" strokeWidth="2.500" /><circle cx="45" cy="40" r="15" fill="#b9774b" /><path d="M24 34q21-8 42 0-4 5-21 5t-21-5z" fill="#fff" stroke="#c9d6e2" strokeWidth="1.500" /><path d="M31 32q2-15 14-15t14 15q-14-4-28 0z" fill="#fff" stroke="#c9d6e2" strokeWidth="1.500" /><path d="M31 30q14-4 28 0v4q-14-4-28 0z" fill="#10324f" /><path d="M39 44h.1M51 44h.1" stroke="#2a1c18" strokeWidth="3.500" strokeLinecap="round" /><path d="M40 49q5 4 10 0" stroke="#2a1c18" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** The last over of the year. Each page is one ball - and it always goes for six. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => {
    const crowd = useId();
    return (
      <div className="cf" data-ball={index % 2}>
        <svg className="cf-ground" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet">
          <defs><pattern id={crowd} width="22" height="16" patternUnits="userSpaceOnUse">{[['#e2452c', 5, 5], ['#ffc52e', 16, 5], ['#fff', 10, 12], ['#0f5fa8', 21, 12], ['#ff8a2a', 0, 12]].map(([c, x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.400" fill={c as string} />)}</pattern></defs>
          {[-230, 74, 326, 630].map((x) => <g key={x}><path d={`M${x} 120V26`} stroke="#8fa6b8" strokeWidth="5" /><rect x={x - 21} y="6" width="42" height="24" rx="3" fill="#5d7488" />{[-13, 0, 13].map((d) => [12, 23].map((y) => <circle key={`${d}${y}`} cx={x + d} cy={y} r="4.200" fill="#fff8d0" />))}</g>)}
          <path d="M-460 104Q200 38 860 104v60H-460z" fill="#3a5f86" /><path d="M-460 104Q200 38 860 104v60H-460z" fill={`url(#${crowd})`} opacity=".9" /><path d="M-460 100Q200 34 860 100v11Q200 45-460 111z" fill="#10324f" />
          <path d="M-460 158Q200 86 860 158v22Q200 108-460 180z" fill="#fff" /><path d="M-460 165Q200 93 860 165" stroke="#e2452c" strokeWidth="5" strokeDasharray="42 26" fill="none" />
          <path d="M-460 176Q200 104 860 176v90H-460z" fill="#7cc36f" /><path d="M20 149-60 262H70L90 145zM160 140l-10 122h100l-10-122zM310 145l20 117h130L380 149zM-120 157-240 262h110l72-109zM520 157l120 105H530l-72-109zM-270 166-430 262h110l114-101zM670 166l160 96H720L606 161z" fill="#8fd07f" />
          <path d="M176 172h48l34 92H142z" fill="#e3c68f" /><path d="M170 196h60" stroke="#fff" strokeWidth="3.500" />
        </svg>
        <Batter /><Umpire />
      </div>
    );
  },
  Chrome: ({ index, total, year, motion }) => (
    <>
      <div className="cf-board"><b>{year}<small>/0</small></b><span>Over {Math.floor((index + 1) / 6)}.{(index + 1) % 6}</span><span>Ball {index + 1} of {total}</span></div>
      {motion && <svg key={index} className="cf-ball" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" fill="#c9281f" /><path d="M9 3q8 12 0 24M21 3q-8 12 0 24" stroke="#fff" strokeWidth="1.800" fill="none" strokeDasharray="3 2" /></svg>}
    </>
  ),
};

export default skin;
