import type { CSSProperties } from 'react';
import { Face } from './parts';
import type { Skin } from './types';
import './boba-time.css';

/** milk tea, taro, matcha, strawberry, mango */
const FLAVOURS = ['#ecc9a0', '#d9c7f0', '#cfe2ac', '#ffcad6', '#ffdd94'];
const STRAW = ['#e8637f', '#8a63c9', '#5f9a4b', '#e2485f', '#f08a1d'];
/** x, bottom, size of the pearls; the first three have faces */
const PEARLS: [number, number, number][] = [[20, 1.2, 15], [51, 0.4, 17], [80, 1.6, 15], [6, 3.4, 11], [34, 4.2, 11.5], [67, 4.4, 11], [94, 3.6, 11.5], [35, -2.4, 12], [66, -2.8, 12], [5, -3, 11], [95, -3.2, 12], [13, 7.6, 8.5], [88, 7.8, 8], [48, 7.8, 8]];

const WAVE = 'M0 26C50 6 100 6 150 26S250 46 300 26 400 6 450 26 550 46 600 26 700 6 750 26 850 46 900 26 1000 6 1050 26 1150 46 1200 26V-40H0Z';

/** The page is the inside of the cup. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, customBg }) => (
    <div className="bt" data-hop={index % 2} style={{ backgroundColor: customBg ? 'transparent' : FLAVOURS[index % FLAVOURS.length], '--straw': STRAW[index % STRAW.length] } as CSSProperties}>
      <i className="bt-straw" />
      <i className="bt-ice bt-ice-a" /><i className="bt-ice bt-ice-b" /><i className="bt-ice bt-ice-c" />
      <svg className="bt-foam bt-foam-back" viewBox="0 0 1200 60" preserveAspectRatio="none"><path d={WAVE} fill="#fff" opacity=".6" /></svg>
      <svg className="bt-foam" viewBox="0 0 1200 60" preserveAspectRatio="none"><path d={WAVE} fill="#fffaf0" /></svg>
      <i className="bt-shine" />
      {PEARLS.map(([x, y, s], i) => (
        <div key={i} className="bt-pearl" style={{ left: `${x}%`, bottom: `calc(${y} * min(1.05rem, 1.5cqh))`, width: `min(${s}cqw, ${s * 0.29}rem)` }}>
          <svg className="kit-hop" viewBox="0 0 60 60" style={{ '--hop': `${(i % 5) * 0.07}s` } as CSSProperties}>
            <circle cx="30" cy="30" r="29" fill="#4a2c20" /><path d="M12 20a21 21 0 0 1 16-11" fill="none" stroke="#a5765c" strokeWidth="4.500" strokeLinecap="round" />
            {i < 3 && <Face x={30} y={28} s={0.92} gap={12} mouth={i === 1 ? 'open' : 'smile'} ink="#fff3e2" blush="#d9796b" delay={i * 1.3} />}
          </svg>
        </div>
      ))}
    </div>
  ),
};

export default skin;
