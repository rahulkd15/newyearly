import type { Skin } from './types';
import './mochi-pals.css';

const PAPER = ['#fff0cc', '#dff2ff', '#ffe3ea', '#e0f5e3', '#fff0cc'];
const LINE = '#5a3d36';

type Animal = 'bunny' | 'cat' | 'bear';
const LOOK: Record<Animal, { skin: string; inner: string }> = {
  bunny: { skin: '#fffdf8', inner: '#ffb9c9' },
  cat: { skin: '#ffd9a0', inner: '#ff9db3' },
  bear: { skin: '#cfe6b8', inner: '#a9cf8c' },
};

/** A mochi with ears. Drawn in a 120 × 124 box, feet on the bottom edge. */
function Pal({ animal, party }: { animal: Animal; party: boolean }) {
  const { skin, inner } = LOOK[animal];
  return (
    <svg className={`mp-pal mp-${animal}`} viewBox="0 0 120 124">
      <g stroke={LINE} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {animal === 'bunny' && (
          <>
            <path d="M41 52C27 30 27 6 37 5s20 22 18 44z" fill={skin} />
            <path d="M79 52C93 30 93 6 83 5S63 27 65 49z" fill={skin} />
            <path d="M42 42c-6-12-7-24-4-25s9 12 9 24zM78 42c6-12 7-24 4-25s-9 12-9 24z" fill={inner} stroke="none" />
          </>
        )}
        {animal === 'cat' && (
          <>
            <path d="M20 66 22 32q1-6 6-3l24 18zM100 66 98 32q-1-6-6-3L68 47z" fill={skin} />
            <path d="M28 52l1-13 11 8zM92 52l-1-13-11 8z" fill={inner} stroke="none" />
          </>
        )}
        {animal === 'bear' && (
          <>
            <circle cx="28" cy="48" r="14" fill={skin} />
            <circle cx="92" cy="48" r="14" fill={skin} />
            <circle cx="28" cy="48" r="6" fill={inner} stroke="none" />
            <circle cx="92" cy="48" r="6" fill={inner} stroke="none" />
          </>
        )}
        <path d="M9 96C5 62 30 42 60 42s55 20 51 54c-2 20-20 25-51 25S11 116 9 96z" fill={skin} />
      </g>
      {animal === 'cat' && <path d="M52 48q8 9 16 0M46 51q3 6 7 3M74 51q-3 6-7 3" fill="none" stroke="#eda95b" strokeWidth="4" strokeLinecap="round" />}
      <ellipse cx="31" cy="92" rx="8" ry="5" fill="#ff9db3" opacity=".75" />
      <ellipse cx="89" cy="92" rx="8" ry="5" fill="#ff9db3" opacity=".75" />
      <g className="mp-eyes" fill={LINE}>
        <ellipse cx="42" cy="81" rx="4.600" ry="6" />
        <ellipse cx="78" cy="81" rx="4.600" ry="6" />
        <circle cx="43.600" cy="78.600" r="1.700" fill="#fff" />
        <circle cx="79.600" cy="78.600" r="1.700" fill="#fff" />
      </g>
      <path d="M52 88q4 5 8 0 4 5 8 0" fill="none" stroke={LINE} strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
      {party && (
        <g stroke={LINE} strokeWidth="3.600" strokeLinejoin="round">
          <path d="M60 6 77 46q-17 7-34 0z" fill="#ff7d9c" />
          <path d="M53 23l15 5M48 35l25 8" stroke="#fff3b0" strokeWidth="4.500" />
          <circle cx="60" cy="7" r="6" fill="#ffd166" />
        </g>
      )}
    </svg>
  );
}

/** Cloud with a sleepy face. */
function Cloud({ className }: { className: string }) {
  return (
    <svg className={`mp-cloud ${className}`} viewBox="0 0 120 64">
      <path d="M26 60a18 18 0 0 1-1-36 25 25 0 0 1 47-7 19 19 0 0 1 26 13 16 16 0 0 1-3 30z" fill="#fff" />
      <path d="M43 39q4 4 8 0M69 39q4 4 8 0M56 45q4 4 8 0" fill="none" stroke={LINE} strokeWidth="2.600" strokeLinecap="round" />
    </svg>
  );
}

/** Kawaii: three mochi friends watch from the bottom of the page and hop when you turn it. */
const skin: Skin = {
  Scene: ({ index, total, customBg }) => {
    const party = total > 1 && index === total - 1;
    return (
      <div className="mp" data-hop={index % 2} style={{ backgroundColor: customBg ? 'transparent' : PAPER[index % PAPER.length] }}>
        <Cloud className="mp-cloud-a" />
        <Cloud className="mp-cloud-b" />
        <svg className="mp-ground" viewBox="0 0 400 100" preserveAspectRatio="none">
          <path d="M0 26q25-18 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V100H0z" fill="#fff" />
        </svg>
        <div className="mp-row">
          <Pal animal="cat" party={party} />
          <Pal animal="bunny" party={party} />
          <Pal animal="bear" party={party} />
        </div>
      </div>
    );
  },
};

export default skin;
