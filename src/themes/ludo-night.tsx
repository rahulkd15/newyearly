import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './ludo-night.css';

const RED = '#d93440', GREEN = '#2a9d4b', YELLOW = '#ffc52e', BLUE = '#2466d1';
/** which of the nine places on a dice face carry a pip */
const PIPS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];

function Token({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 52">
      <ellipse cx="20" cy="46" rx="16" ry="5" fill="#23263a" opacity=".18" />
      <path d="M5 44q1-14 9-19a11 11 0 1 1 12 0q8 5 9 19-15 6-30 0z" fill={color} stroke="#23263a" strokeWidth="2.500" strokeLinejoin="round" /><circle cx="20" cy="15" r="4.500" fill="#fff" opacity=".85" />
    </svg>
  );
}

function Home({ className, color }: { className: string; color: string }) {
  return <div className={`ln-home ${className}`} style={{ '--c1': color } as CSSProperties}><div>{[0, 1, 2, 3].map((i) => <span key={i}><Token color={color} /></span>)}</div></div>;
}

/** The page is a ludo board: roll the dice, move one square, arrive home on the last page. */
const skin: Skin = {
  kit: true,
  Scene: () => (
    <div className="ln">
      <i className="ln-arm" />
      <Home className="ln-tl" color={RED} /><Home className="ln-tr" color={GREEN} /><Home className="ln-bl" color={BLUE} /><Home className="ln-br" color={YELLOW} />
    </div>
  ),
  Chrome: ({ index }) => (
    <div key={index} className="ln-dice">{Array.from({ length: 9 }, (_, i) => <i key={i} data-on={PIPS[index % 6].includes(i) || undefined} />)}</div>
  ),
  Frame: ({ index, total, children }) => {
    const cells = Math.max(total, 2);
    return (
      <div className="ln-wrap">
        <div className="ln-panel">
          <div className="ln-track" aria-hidden>
            {Array.from({ length: cells }, (_, i) => <i key={i} data-kind={i === 0 ? 'start' : i === cells - 1 ? 'home' : i % 2 ? undefined : 'star'}>{i === cells - 1 ? '⌂' : i % 2 ? '' : '★'}</i>)}
            <div className="ln-token" style={{ width: `${100 / cells}%`, '--from': `${Math.max(0, index - 1) * 100}%`, transform: `translateX(${index * 100}%)` } as CSSProperties}><Token color={RED} /></div>
          </div>
          {children}
        </div>
      </div>
    );
  },
};

export default skin;
