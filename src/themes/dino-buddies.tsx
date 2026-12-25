import type { CSSProperties } from 'react';
import { Cloud, Face, PartyHat } from './parts';
import type { Skin } from './types';
import './dino-buddies.css';

const SHELL = 'M50 8C25 8 9 42 9 68c0 22 18 36 41 36s41-14 41-36C91 42 75 8 50 8Z';
const HEART = 'M0 7C-10 0-13-6-11-11c2-5 8-5 11 0 3-5 9-5 11 0 2 5-1 11-11 18z';

/** stage 0 = whole egg … 4 = hatched */
function Egg({ stage }: { stage: number }) {
  return (
    <svg className="db-egg" data-stage={stage} viewBox="0 0 100 110">
      {stage >= 3 && (
        <g className="db-baby">
          <path d="M28 74C22 50 32 30 52 30s28 20 22 44z" fill="#ff9d5c" /><path d="M50 30l5-11 6 12zM62 34l9-8 1 12z" fill="#e0662f" />
          <Face x={52} y={52} s={0.8} gap={13} mouth="open" ink="#5a2410" blush="#ffc9a8" />
          {stage === 4 && <PartyHat x={48} y={33} s={0.8} r={-8} a="#2c8f6a" />}
        </g>
      )}
      <g className="db-top" style={{ transform: stage >= 4 ? 'translate(-30px, 20px) rotate(-62deg)' : stage === 3 ? 'translate(-3px, -21px) rotate(-14deg)' : undefined }}>
        <path d="M11 60C13 36 28 8 50 8s37 28 39 52l-10-8-9 10-10-10-10 10-10-10-9 10-10-10z" fill="#fff4da" /><circle cx="36" cy="36" r="7" fill="#9ed8a8" /><circle cx="62" cy="26" r="5" fill="#ffb98a" /><circle cx="68" cy="44" r="6" fill="#9ed8a8" />
      </g>
      <path d="M11 60l10-8 10 10 9-10 10 10 10-10 10 10 9-10 10 8c4 28-15 44-39 44S7 88 11 60Z" fill="#fff4da" /><circle cx="28" cy="80" r="8" fill="#ffb98a" /><circle cx="58" cy="88" r="7" fill="#9ed8a8" /><circle cx="76" cy="72" r="6" fill="#ffb98a" />
      {stage < 3 && <path d={SHELL} fill="none" stroke="#e8d2a4" strokeWidth="2" />}
      {stage >= 1 && stage < 3 && <path d="M50 30l-6 9 9 5-6 9" fill="none" stroke="#7a6238" strokeWidth="2.600" strokeLinejoin="round" />}
      {stage === 2 && <path d="M47 53l9 6-7 8M24 52l9 5-4 9M74 50l-8 7 5 7" fill="none" stroke="#7a6238" strokeWidth="2.600" strokeLinejoin="round" />}
    </svg>
  );
}

/** A long neck looks in from the side, a small T-rex cheers, and the egg between them hatches as the pages go by. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const p = total > 1 ? index / (total - 1) : 0;
    return (
      <div className="db" data-hop={index % 2}>
        <Cloud className="db-cloud" />
        <svg className="db-volcano" viewBox="0 0 220 170" preserveAspectRatio="xMidYMax meet">
          {[0, 1, 2].map((i) => <path key={i} className="db-heart" d={HEART} transform="translate(110 30)" fill={['#ff8fab', '#ffb04a', '#ff6b5e'][i]} style={{ animationDelay: `${i * 1.1}s` } as CSSProperties} />)}
          <path d="M0 170Q60 120 84 44h52q24 76 84 126z" fill="#d69a72" /><path d="M136 44q24 76 84 126h-70q-24-60-30-126z" fill="#bd7f5b" />
          <path d="M84 44h52l6 20q-8 12-14 0-6 24-14 6-8 20-14 0-8 14-20-4z" fill="#ff7b4a" />
        </svg>
        <svg className="db-hills" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 46Q90 8 200 34t200-14v100H0z" fill="#a8dca6" /><path d="M0 76q120-24 230-6t170-8v60H0z" fill="#83c588" /></svg>
        <svg className="db-long" viewBox="0 0 130 620" preserveAspectRatio="xMinYMax meet">
          <g>
            <path d="M6 610C34 500-10 350 20 220 30 172 28 130 42 96" stroke="#3fae9b" strokeWidth="42" strokeLinecap="round" fill="none" />
            <path d="M22 470h.1M8 400h.1M24 330h.1M14 260h.1M32 190h.1" stroke="#2c8a7b" strokeWidth="15" strokeLinecap="round" />
            <path d="M34 48q26-24 56-8 26 6 30 26 0 22-34 24-40 4-58-10-10-18 6-32z" fill="#3fae9b" />
            <path d="M46 36q-2-12 8-14 8 4 4 14zM68 32q0-12 10-12 7 5 2 14z" fill="#2c8a7b" />
            <Face x={74} y={56} s={0.92} gap={15} ink="#10352f" blush="#ffa9a9" delay={0.8} />
          </g>
        </svg>
        <Egg stage={Math.round(p * 4)} />
        <svg className="db-rex kit-hop" viewBox="0 0 150 142">
          <path d="M42 118C22 124 6 112 2 94q18 12 34-2z" fill="#6bbf59" />
          <path d="M34 64 22 60l10-9zM36 46l-9-9 13-3zM48 28l-3-13 13 6z" fill="#f08a3c" />
          <path d="M40 132C24 112 30 82 44 68 36 34 58 10 90 12s46 26 42 50c-3 13-13 17-26 18 12 16 12 36 0 52z" fill="#6bbf59" />
          <path d="M62 132c-8-16-4-34 8-42 16 2 28 22 22 42z" fill="#d9f0b8" />
          <path className="db-arm" d="M66 86q-12 3-13 14" stroke="#4fa03f" strokeWidth="8" strokeLinecap="round" fill="none" /><path className="db-arm" d="M100 86q11 4 11 15" stroke="#4fa03f" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="54" cy="134" rx="18" ry="7" fill="#4fa03f" /><ellipse cx="96" cy="134" rx="18" ry="7" fill="#4fa03f" />
          <Face x={90} y={44} s={1.050} gap={17} mouth="open" ink="#1c3a18" blush="#ffb3a0" />
          {p === 1 && <PartyHat x={82} y={15} s={0.95} a="#e0662f" />}
        </svg>
      </div>
    );
  },
};

export default skin;
