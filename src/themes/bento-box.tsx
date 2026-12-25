import type { Skin } from './types';
import './bento-box.css';

const RAYS = ['#ff7a4d', '#1c1b1f', '#2f5bff', '#1c1b1f', '#ff7a4d', '#1c1b1f', '#2f5bff', '#1c1b1f'];

/** Product-page tiles. The year tile rolls over from last year like a mileage counter. */
const skin: Skin = {
  Ornament: ({ type, year }) => (
    <>
      {(type === 'welcome' || type === 'final') && (
        <div className="bn-year" aria-hidden>
          <span className="bn-year-old">{Number(year) - 1}</span>
          <span className="bn-roll">
            <span>
              <b>{String(Number(year) - 1).slice(-2)}</b>
              <b>{year.slice(-2)}</b>
            </span>
          </span>
        </div>
      )}
      {type === 'welcome' && (
        <div className="bn-art" aria-hidden>
          <svg viewBox="-50 -50 100 100">
            {RAYS.map((c, i) => (
              <path key={i} d="M0 -17V-40" stroke={c} strokeWidth="8" strokeLinecap="round" transform={`rotate(${i * 45})`} pathLength={1} />
            ))}
          </svg>
        </div>
      )}
    </>
  ),
};

export default skin;
