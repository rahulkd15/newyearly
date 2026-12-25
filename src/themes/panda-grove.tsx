import type { CSSProperties } from 'react';
import { PartyHat } from './parts';
import type { Skin } from './types';
import './panda-grove.css';

const INK = '#2f3036';

function Stalk({ className, leaves }: { className: string; leaves: number[] }) {
  return (
    <div className={`pg-stalk ${className}`}>
      {leaves.map((y, i) => (
        <svg key={y} viewBox="0 0 60 40" style={{ top: `${y}%`, transform: i % 2 ? 'scaleX(-1)' : undefined }} className={i % 2 ? 'pg-leaf-l' : 'pg-leaf-r'}>
          <path d="M0 30Q18 4 58 2 44 28 0 30ZM0 32q24 2 40-10-4 22-40 10Z" fill={i % 3 ? '#79b765' : '#5fa050'} />
        </svg>
      ))}
    </div>
  );
}

function Panda({ party }: { party: boolean }) {
  return (
    <svg className="pg-panda kit-hop" viewBox="0 0 150 138">
      <ellipse cx="75" cy="106" rx="46" ry="31" fill="#fff" />
      <path d="M38 80c-18 6-24 24-12 33 12 3 26-8 30-24z" fill={INK} />
      <ellipse cx="40" cy="124" rx="21" ry="13" fill={INK} /><ellipse cx="110" cy="124" rx="21" ry="13" fill={INK} />
      <ellipse cx="38" cy="125" rx="9" ry="6" fill="#e9a3ad" /><ellipse cx="112" cy="125" rx="9" ry="6" fill="#e9a3ad" />
      <circle cx="39" cy="25" r="16" fill={INK} /><circle cx="111" cy="25" r="16" fill={INK} />
      <circle cx="39" cy="26" r="7" fill="#5b5c66" /><circle cx="111" cy="26" r="7" fill="#5b5c66" />
      <ellipse cx="75" cy="54" rx="50" ry="42" fill="#fff" />
      <ellipse cx="53" cy="55" rx="12.500" ry="15.500" fill={INK} transform="rotate(22 53 55)" /><ellipse cx="97" cy="55" rx="12.500" ry="15.500" fill={INK} transform="rotate(-22 97 55)" />
      <g className="kit-eyes"><circle cx="55" cy="54" r="5.600" fill="#fff" /><circle cx="95" cy="54" r="5.600" fill="#fff" /><circle cx="56" cy="55" r="3.300" fill={INK} /><circle cx="94" cy="55" r="3.300" fill={INK} /></g>
      <ellipse cx="38" cy="71" rx="7" ry="4.500" fill="#ffb3bf" /><ellipse cx="112" cy="71" rx="7" ry="4.500" fill="#ffb3bf" />
      <path d="M70 65h10q0 6-5 6t-5-6z" fill={INK} /><path d="M66 75q4.500 5 9 0 4.500 5 9 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g className="pg-munch">
        <path d="M82 80 118 112" stroke="#6bab58" strokeWidth="7" strokeLinecap="round" /><path d="M94 90l4-4M106 101l4-4" stroke="#4f8a42" strokeWidth="2" />
        <path d="M84 82Q74 84 68 94q12 0 16-12Z" fill="#79b765" />
        <path d="M112 80c18 6 24 24 12 33-10 3-20-6-22-16z" fill={INK} />
      </g>
      {party && <PartyHat x={75} y={15} s={1.050} a="#3f8a4c" />}
    </svg>
  );
}

/** Bamboo left and right, a snacking panda, and a cub that rolls along with the pages. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const p = total > 1 ? index / (total - 1) : 0;
    return (
      <div className="pg" data-hop={index % 2} style={{ '--p': p } as CSSProperties}>
        <i className="pg-sun" />
        <Stalk className="pg-l1" leaves={[8, 30, 52]} />
        <Stalk className="pg-l2" leaves={[20, 44, 64]} />
        <Stalk className="pg-r1" leaves={[5, 26, 58]} />
        <Stalk className="pg-r2" leaves={[14, 38, 70]} />
        <svg className="pg-grass" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 30Q100 4 200 20t200 0v82H0z" fill="#a9d68c" /><path d="M0 62q130-22 240-4t160-6v50H0z" fill="#86c06d" /></svg>
        <Panda party={p === 1} />
        <div className="pg-cub">
          <svg viewBox="0 0 64 64" style={{ transform: `rotate(${p * 1080}deg)` }}>
            <circle cx="13" cy="13" r="9" fill={INK} /><circle cx="51" cy="13" r="9" fill={INK} />
            <circle cx="32" cy="33" r="28" fill="#fff" />
            <path d="M5 40a28 28 0 0 0 54 0q-27 12-54 0z" fill={INK} opacity=".92" />
            <ellipse cx="21" cy="29" rx="7" ry="8.500" fill={INK} transform="rotate(20 21 29)" /><ellipse cx="43" cy="29" rx="7" ry="8.500" fill={INK} transform="rotate(-20 43 29)" />
            <circle cx="22" cy="28" r="2.800" fill="#fff" /><circle cx="42" cy="28" r="2.800" fill="#fff" />
            <ellipse cx="32" cy="35" rx="3" ry="2.200" fill={INK} /><ellipse cx="13" cy="37" rx="4" ry="2.600" fill="#ffb3bf" /><ellipse cx="51" cy="37" rx="4" ry="2.600" fill="#ffb3bf" />
          </svg>
        </div>
      </div>
    );
  },
};

export default skin;
