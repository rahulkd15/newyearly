import type { Skin } from './types';
import './kite-festival.css';

const KITES = [['#e8366f', '#ffd23f'], ['#26a07a', '#fff3c4'], ['#f08a1d', '#7c5cd6'], ['#ffffff', '#e8366f'], ['#ffd23f', '#2f6fd1'], ['#7c5cd6', '#ff9ec0'], ['#ff6b3d', '#ffffff']];

/** x, y, size (% of the page) and tilt of every kite on each page */
const SPOTS: [number, number, number, number][][] = [
  [[3, 5, 19, -16], [79, 3, 21, 14], [84, 33, 14, -10], [-3, 30, 14, 18], [42, 1, 11, -8], [89, 56, 11, 12], [1, 55, 10, -14]],
  [[78, 7, 20, 12], [2, 2, 16, -18], [-4, 38, 16, 14], [45, 1, 12, 8], [87, 36, 13, -14], [3, 58, 10, 10], [88, 60, 12, -8]],
  [[-2, 8, 21, 16], [82, 27, 15, -14], [80, 2, 18, 10], [2, 44, 12, -12], [40, 1, 11, 12], [88, 54, 12, 16], [1, 60, 9, 8]],
  [[82, 3, 17, -12], [-3, 30, 15, 12], [3, 3, 20, -8], [86, 34, 14, 16], [47, 1, 12, -14], [2, 56, 11, -10], [89, 58, 11, 14]],
  [[4, 3, 20, -14], [77, 4, 22, 12], [44, 0, 13, 6], [86, 32, 14, -16], [-3, 31, 15, 16], [1, 54, 12, -12], [87, 55, 13, 10]],
];

function Kid({ x, y, shirt, hair, flip }: { x: number; y: number; shirt: string; hair: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-4-14v14M5-14v14" stroke="#3b4a66" strokeWidth="5" strokeLinecap="round" />
      <path d="M-8-13v-15q0-7 8-7t8 7v15z" fill={shirt} />
      <path d="M-6-30-15-44M6-30l8-15" stroke="#b9774b" strokeWidth="4" strokeLinecap="round" />
      <circle cy="-43" r="8" fill="#c98a5c" />
      <path d="M-8.500-43a8.500 8.500 0 0 1 17-1q-9-5-17 1z" fill={hair} />
      <circle cx="13" cy="-46" r="3.500" fill="#ffd23f" />
    </g>
  );
}

/** A street of 536 units; it is drawn next to itself so that wide pages are filled as well. */
function Houses({ x: shift }: { x: number }) {
  return (
    <g transform={`translate(${shift} 0)`}>
      <path d="M-60 64H86v90H-60z" fill="#f7cda9" /><path d="M-64 58H91v11H-64z" fill="#e5ac83" />
      <path d="M86 92h94v62H86z" fill="#ee9478" /><path d="M82 86h102v10H82z" fill="#d97a5f" />
      <path d="M180 56h72v98h-72z" fill="#fde7bd" /><path d="M176 50h80v10h-80z" fill="#eccb8f" />
      <path d="M252 88h84v66h-84z" fill="#e98aa2" /><path d="M248 82h92v10h-92z" fill="#cf6d88" />
      <path d="M336 62h140v92H336z" fill="#a9d6c4" /><path d="M332 56h148v11H332z" fill="#82b9a4" />
      <rect x="200" y="24" width="32" height="26" rx="4" fill="#3d4d60" /><path d="M197 24h38l-6-7h-26z" fill="#2b3847" />
      <path d="M22 58V30M10 34h24M13 41h18" stroke="#51606f" strokeWidth="2.500" />
      <path d="M352 56V24M340 28h24M343 35h18" stroke="#51606f" strokeWidth="2.500" />
      <path d="M91 66Q136 82 176 58" fill="none" stroke="#51606f" strokeWidth="1.300" />
      <path d="M104 70l14 3-2 14-14-3zM128 75h13v13h-13zM150 72l12-4 3 12-12 4z" fill="#fff" opacity=".9" />
      {[[14, 86], [46, 86], [104, 108], [142, 108], [196, 78], [224, 78], [272, 106], [304, 106], [356, 84], [384, 84]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y + 20}V${y + 6}a7 7 0 0 1 14 0v14z`} fill="#6f5562" opacity=".62" />
      ))}
    </g>
  );
}

/** Uttarayan on the rooftops: patangs in the sky that change places from page to page. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="kf">
      {KITES.map(([a, b], i) => {
        const [x, y, s, r] = SPOTS[index % SPOTS.length][i];
        return (
          <div key={i} className="kf-spot" style={{ width: `${s}cqmin`, transform: `translate(${x}cqw, ${y}cqh)`, transitionDelay: `${i * 60}ms` }}>
            <svg className="kf-kite" viewBox="0 0 60 72" style={{ rotate: `${r}deg`, animationDelay: `${-i * 0.9}s` }}>
              <path d="M30 60C36 120 14 170 38 260" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.300" />
              <path d="M30 3 57 32 30 64Z" fill={a} />
              <path d="M30 3 3 32l27 32Z" fill={b} />
              <path d="M30 60 20 71h20z" fill={a} />
              <path d="M30 3v61M3 32Q30 10 57 32" fill="none" stroke="#173a63" strokeOpacity=".45" strokeWidth="1.500" />
              <circle cx="30" cy="34" r="7" fill="none" stroke="#173a63" strokeOpacity=".25" strokeWidth="2.500" />
            </svg>
          </div>
        );
      })}
      <svg className="kf-roofs" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax meet">
        <Houses x={-536} /><Houses x={0} /><Houses x={536} />
        <Kid x={62} y={59} shirt="#2f6fd1" hair="#241c1c" />
        <Kid x={292} y={83} shirt="#ffd23f" hair="#241c1c" flip />
      </svg>
    </div>
  ),
};

export default skin;
