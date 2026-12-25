import { useId, type ReactNode } from 'react';
import type { PageType } from '@/types';
import type { Skin } from './types';
import './soft-clay.css';

/** Gives a flat shape a rounded, modelled look: light from the top left, soft shade at the bottom right. */
function Clay({ className, children, box = 100 }: { className?: string; children: ReactNode; box?: number }) {
  const id = useId();
  return (
    <svg className={className} viewBox={`0 0 ${box} ${box}`}>
      <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="soft" />
        <feOffset in="soft" dx="-6" dy="-8" result="up" />
        <feComposite in="SourceAlpha" in2="up" operator="out" result="low" />
        <feFlood floodColor="#5c1f3a" floodOpacity=".34" />
        <feComposite in2="low" operator="in" result="shade" />
        <feOffset in="soft" dx="6" dy="8" result="down" />
        <feComposite in="SourceAlpha" in2="down" operator="out" result="high" />
        <feFlood floodColor="#fff" floodOpacity=".72" />
        <feComposite in2="high" operator="in" result="light" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="shade" />
          <feMergeNode in="light" />
        </feMerge>
      </filter>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
}

const HEART = 'M50 88C20 67 7 48 11 30 15 12 38 9 50 27 62 9 85 12 89 30c4 18-9 37-39 58z';
const CLOUD = 'M27 78a20 20 0 0 1-3-39.500 27 27 0 0 1 51-6A23 23 0 0 1 74 78z';
const STAR = 'M50 17 60.500 38.500 84 42 67 58.500 71 82 50 71 29 82 33 58.500 16 42 39.500 38.500z';
const petal = Array.from({ length: 9 }, (_, i) => (i * 2 * Math.PI) / 9);

const MASCOT: Record<PageType, { body: ReactNode; y: number }> = {
  welcome: { y: 0, body: <g fill="#ffc24a">{petal.map((a) => <circle key={a} cx={50 + Math.cos(a) * 31} cy={50 + Math.sin(a) * 31} r="13.500" />)}<circle cx="50" cy="50" r="33" /></g> },
  message: { y: -4, body: <path d={HEART} fill="#ff8fae" /> },
  memories: { y: 6, body: <path d={CLOUD} fill="#8fc6f5" /> },
  wishes: { y: 4, body: <path d={STAR} fill="#ffc24a" stroke="#ffc24a" strokeWidth="13" strokeLinejoin="round" /> },
  final: { y: 10, body: <><rect x="16" y="32" width="68" height="56" rx="17" fill="#ff8a73" /><path d="M43 32h14v56H43z" fill="#ffd98a" /><path d="M50 32C32 34 24 25 30 17s18 1 20 15c2-14 14-23 20-15s-2 17-20 15z" fill="none" stroke="#ffd98a" strokeWidth="9" strokeLinejoin="round" /></> },
  custom: { y: 0, body: <circle cx="50" cy="50" r="38" fill="#7fd0c0" /> },
};

/** x, y, size (all in % of the screen) and turn of every toy, for each page */
const SPOTS: [number, number, number, number][][] = [
  [[-7, 6, 27, -14], [83, 10, 22, 16], [88, 68, 25, 12], [-9, 71, 26, 20], [72, 90, 16, 0], [18, 93, 13, 0]],
  [[80, 3, 25, 20], [-8, 14, 24, -20], [-10, 62, 27, 34], [86, 76, 22, -12], [24, 91, 17, 0], [90, 40, 11, 0]],
  [[-9, 74, 28, 12], [82, 66, 24, -18], [82, 5, 23, -22], [-7, 9, 22, 8], [68, 92, 14, 0], [2, 42, 11, 0]],
  [[84, 72, 27, -20], [-8, 66, 24, 24], [-9, 7, 25, 18], [83, 8, 22, -16], [30, 93, 13, 0], [92, 38, 13, 0]],
  [[-8, 9, 28, 18], [82, 6, 25, -14], [84, 70, 27, 26], [-9, 72, 25, -22], [66, 91, 16, 0], [22, 92, 15, 0]],
];

/** Claymorphism with toys that roll to a new spot on every page. */
const skin: Skin = {
  Scene: ({ index }) => {
    const toys = [
      <path key="s" d={STAR} fill="#93a8ff" stroke="#93a8ff" strokeWidth="13" strokeLinejoin="round" />,
      <path key="h" d={HEART} fill="#ff9ec4" />,
      <path key="p" d="M50 26v48M26 50h48" stroke="#63cbb9" strokeWidth="32" strokeLinecap="round" />,
      <path key="c" d={CLOUD} fill="#ffb15c" />,
      <circle key="b1" cx="50" cy="50" r="42" fill="#ff8a73" />,
      <circle key="b2" cx="50" cy="50" r="42" fill="#ffd05c" />,
    ];
    return (
      <div className="sc">
        {toys.map((toy, i) => {
          const [x, y, s, r] = SPOTS[index % SPOTS.length][i];
          return (
            <div key={i} className="sc-toy" style={{ width: `${s}cqmin`, transform: `translate(${x}cqw, ${y}cqh) rotate(${r}deg)`, transitionDelay: `${i * 45}ms` }}>
              <Clay>{toy}</Clay>
            </div>
          );
        })}
      </div>
    );
  },
  Ornament: ({ type }) => {
    const { body, y } = MASCOT[type];
    return (
      <div className="sc-mascot" aria-hidden>
        <Clay>{body}</Clay>
        <svg viewBox="0 0 100 100">
          <g transform={`translate(0 ${y})`}>
            <g className="sc-eyes" fill="#4b3150">
              <ellipse cx="38" cy="50" rx="4.200" ry="5.400" />
              <ellipse cx="62" cy="50" rx="4.200" ry="5.400" />
            </g>
            <path d="M43 59q7 8 14 0" fill="none" stroke="#4b3150" strokeWidth="3.600" strokeLinecap="round" />
            <ellipse cx="30" cy="59" rx="5" ry="3.200" fill="#f0586c" opacity=".45" />
            <ellipse cx="70" cy="59" rx="5" ry="3.200" fill="#f0586c" opacity=".45" />
          </g>
        </svg>
      </div>
    );
  },
};

export default skin;
