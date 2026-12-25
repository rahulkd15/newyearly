import { garland } from './parts';
import type { Skin } from './types';
import './fun-fair.css';

const CABINS = ['#cf2f3c', '#1f8a84', '#f2a33a', '#5a7fd0', '#e86a92', '#3fa36b', '#cf2f3c', '#f2a33a'];
/** where the eight cabins hang on the 220 × 220 wheel */
const SEATS = CABINS.map((_, i) => [110 + Math.cos((i * Math.PI) / 4) * 86, 110 + Math.sin((i * Math.PI) / 4) * 86].map((v) => Math.round(v * 10) / 10));
const FLAGS = ['#cf2f3c', '#ffcf4a', '#1f8a84', '#f58fa8', '#5a7fd0'];

function Tent({ className, color }: { className: string; color: string }) {
  return (
    <svg className={`ff-tent ${className}`} viewBox="0 0 130 112">
      <path className="ff-flag" d="M66 2v16l16-8z" fill="#ffcf4a" />
      <path d="M65 2v20" stroke="#64202f" strokeWidth="2.500" />
      <path d="M20 58h90v54H20z" fill="#fff6e4" />
      {[20, 50, 80].map((x) => <path key={x} d={`M${x} 58h15v54H${x}z`} fill={color} />)}
      <path d="M52 112V84q13-16 26 0v28z" fill="#64202f" />
      <path d="M65 18 122 58H8z" fill="#fff6e4" />
      <path d="M65 18 27 58H8zM65 18l-7 40H42zM65 18l20 40H70zM65 18l57 40h-17z" fill={color} />
      {[17, 36, 55, 75, 94, 113].map((x, i) => <circle key={x} cx={x} cy="59" r="9.700" fill={i % 2 ? '#fff6e4' : color} />)}
      <path d="M6 50h118v9H6z" fill="none" />
    </svg>
  );
}

/** A mela: the ferris wheel keeps turning and gives itself a push on every page. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="ff">
      <svg className="ff-bunting" viewBox="0 0 400 60" preserveAspectRatio="none">
        <path d="M0 6Q100 44 200 6T400 6" fill="none" stroke="#64202f" strokeWidth="1.500" vectorEffect="non-scaling-stroke" transform="translate(0 0)" />
        {garland(18, 400, 19, 2).map(({ x, y }, i) => (
          <path key={i} className="ff-pennant" d={`M${x - 8.500} ${y + 5}h17L${x} ${y + 27}z`} fill={FLAGS[i % FLAGS.length]} style={{ animationDelay: `${-i * 0.23}s` }} />
        ))}
      </svg>
      <div className="ff-ferris">
        <svg viewBox="0 0 220 240"><path d="M110 110 62 238M110 110l48 128M78 196h64" stroke="#64202f" strokeWidth="7" strokeLinecap="round" fill="none" /></svg>
        <div className="ff-push" style={{ transform: `rotate(${index * 45}deg)` }}>
          <div className="ff-wheel">
            <svg viewBox="0 0 220 220">
              <circle cx="110" cy="110" r="86" fill="none" stroke="#e5684a" strokeWidth="6" /><circle cx="110" cy="110" r="70" fill="none" stroke="#f2a33a" strokeWidth="3" />
              {SEATS.map(([x, y], i) => <g key={i}><path d={`M110 110 ${x} ${y}`} stroke="#e5684a" strokeWidth="3" /><circle cx={x} cy={y} r="3.500" fill="#ffcf4a" /></g>)}
              <circle cx="110" cy="110" r="13" fill="#ffcf4a" stroke="#64202f" strokeWidth="4" />
            </svg>
            {SEATS.map(([x, y], i) => (
              <div key={i} className="ff-seat" style={{ left: `${x / 2.2}%`, top: `${y / 2.2}%` }}>
                <div className="ff-level" style={{ transform: `rotate(${-index * 45}deg)` }}>
                  <svg className="ff-cabin" viewBox="-15 0 30 32">
                    <path d="M0 0v5M-13 13q13-15 26 0z" fill="#64202f" stroke="#64202f" /><path d="M-13 13h26v8q0 8-8 8H-5q-8 0-8-8z" fill={CABINS[i]} />
                    <circle cx="-5" cy="14" r="4" fill="#c98a5c" /><circle cx="5" cy="14" r="4" fill="#e6b083" /><path d="M-13 17h26v4q0 8-8 8H-5q-8 0-8-8z" fill={CABINS[i]} />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Tent className="ff-tent-a" color="#cf2f3c" />
      <Tent className="ff-tent-b" color="#1f8a84" />
      <svg className="ff-ground" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 14Q100-4 200 10t200-2v52H0z" fill="#8cc07a" /><path d="M0 32q120-12 220 0t180-2v30H0z" fill="#6da765" /></svg>
    </div>
  ),
};

export default skin;
