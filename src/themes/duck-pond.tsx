import type { CSSProperties } from 'react';
import { Cloud, Face, PartyHat } from './parts';
import type { Skin } from './types';
import './duck-pond.css';

function Duck({ party }: { party?: boolean }) {
  return (
    <svg viewBox="0 0 108 80">
      <path d="M14 46 2 33q14-2 22 6z" fill="#ffc21f" />
      <path d="M12 50c-2-15 12-21 26-18 5 1 9 1 13-1 0-14 10-24 23-24s22 10 20 23c-1 7-6 11-9 16 3 19-14 28-38 28S14 67 12 50Z" fill="#ffd23f" />
      <path className="dp-wing" d="M30 47q19-7 28 4-5 15-21 13-12-3-7-17z" fill="#ffb81c" />
      <path d="M91 27q13-1 13 5t-14 6q-6-5 1-11z" fill="#f0702a" />
      <g className="kit-eyes"><circle cx="79" cy="24" r="4" fill="#3a2a1c" /><circle cx="80.400" cy="22.600" r="1.400" fill="#fff" /></g>
      <ellipse cx="80" cy="35" rx="5" ry="3" fill="#ff9d7a" />
      {party && <PartyHat x={72} y={9} s={0.72} r={-6} a="#2c86a8" />}
    </svg>
  );
}

/** x of mum on the first and last page is set in CSS; everybody else keeps a distance and starts a moment later. */
const FAMILY = [{ gap: 0, w: 23 }, { gap: 13, w: 11.5 }, { gap: 23, w: 11 }, { gap: 32.500, w: 10.500 }, { gap: 41.500, w: 10 }];

const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const p = total > 1 ? index / (total - 1) : 0;
    return (
      <div className="dp" style={{ '--p': p } as CSSProperties}>
        <i className="dp-sun" />
        <Cloud className="dp-cloud dp-cloud-a" />
        <Cloud className="dp-cloud dp-cloud-b" />
        <svg className="dp-bank" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 40Q80 6 170 26t230-10v84H0z" fill="#b7dd9a" /><path d="M0 58q110-22 210-6t190-8v56H0z" fill="#97ca7c" /></svg>
        <div className="dp-water dp-water-back" />
        <svg className="dp-reeds" viewBox="0 0 90 130">
          <g stroke="#5e9a4e" strokeWidth="4.500" strokeLinecap="round" fill="none"><path className="dp-reed" d="M20 130Q22 80 14 34" /><path className="dp-reed" d="M36 130Q36 70 42 18" /><path className="dp-reed" d="M54 130Q56 90 66 52" /><path className="dp-reed" d="M30 130Q20 100 4 82M46 130q10-30 26-40" /></g>
          <path d="M14 20v24M42 4v26M67 38v24" stroke="#9a6236" strokeWidth="10" strokeLinecap="round" />
        </svg>
        <div className="dp-pad">
          <svg viewBox="0 0 110 70"><path d="M55 42a48 13 0 1 0 .1 0L72 58z" fill="#6fb85f" /><path d="M20 55a35 7 0 0 0 40 7" stroke="#58a04a" strokeWidth="2" fill="none" /><g className="dp-frog"><ellipse cx="55" cy="42" rx="19" ry="14" fill="#8fd06f" /><circle cx="43" cy="28" r="8" fill="#8fd06f" /><circle cx="67" cy="28" r="8" fill="#8fd06f" /><circle cx="43" cy="28" r="4.600" fill="#fff" /><circle cx="67" cy="28" r="4.600" fill="#fff" /><circle cx="44" cy="28" r="2.600" fill="#24402a" /><circle cx="66" cy="28" r="2.600" fill="#24402a" /><path d="M46 42q9 8 18 0" stroke="#24402a" strokeWidth="2.500" fill="none" strokeLinecap="round" /></g></svg>
        </div>
        {FAMILY.map(({ gap, w }, i) => (
          <div key={i} className="dp-duck" style={{ '--gap': gap, width: `${w}cqmin`, transitionDelay: `${i * 0.22}s` } as CSSProperties}>
            <div className="dp-bob" style={{ animationDelay: `${-i * 0.45}s` }}><Duck party={p === 1} /></div>
            <i className="dp-ripple" />
          </div>
        ))}
        <div className="dp-water dp-water-front" />
        <svg className="dp-flower" viewBox="0 0 60 40"><path d="M30 34C10 34 4 22 6 14q10 0 16 8Q22 8 30 2q8 6 8 20 6-8 16-8 2 8-4 14t-20 6z" fill="#ff9dbb" /><Face x={30} y={25} s={0.360} gap={11} ink="#7a2440" /></svg>
      </div>
    );
  },
};

export default skin;
