import type { Skin } from './types';
import './truck-art.css';

const BODY = ['#ffcb1f', '#e6392f', '#1f9e57', '#2478d8', '#ff7bae'];

function Lotus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 64">
      {[-66, -44, -22, 0, 22, 44, 66].map((r, i) => <path key={r} d="M0 0C-13-14-11-38 0-50 11-38 13-14 0 0Z" transform={`translate(60 58) rotate(${r})`} fill={['#ff7bae', '#fff', '#e6392f', '#ffcb1f', '#e6392f', '#fff', '#ff7bae'][i]} stroke="#5a1010" strokeWidth="1.800" />)}
      <path d="M18 58q42 10 84 0" stroke="#0f7a4a" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <svg className={`ta-corner ${className}`} viewBox="0 0 70 70">
      <path d="M0 0h64Q56 56 0 64z" fill="#0f7a4a" stroke="#ffcb1f" strokeWidth="3" />
      {[8, 30, 52, 74].map((r) => <path key={r} d="M0 0C-8-14-7-30 0-40 7-30 8-14 0 0Z" transform={`translate(5 5) rotate(${90 + r}) scale(1.100)`} fill={r % 4 ? '#ff7bae' : '#ffcb1f'} />)}
      <circle cx="7" cy="7" r="9" fill="#e6392f" stroke="#fff" strokeWidth="2.500" />
    </svg>
  );
}

/** The back of a painted truck. The body changes colour on every page, the tassels never stop swinging. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, customBg }) => (
    <div className="ta" style={{ backgroundColor: customBg ? 'transparent' : BODY[index % BODY.length] }}>
      <i className="ta-side ta-side-l" /><i className="ta-side ta-side-r" />
    </div>
  ),
  Chrome: ({ year }) => (
    <>
      <div className="ta-visor">
        <i /><b>Horn</b><Lotus className="ta-lotus" /><b>OK Please</b><i />
      </div>
      <div className="ta-tassels">
        {Array.from({ length: 9 }, (_, i) => (
          <svg key={i} viewBox="0 0 20 62" style={{ animationDelay: `${-i * 0.27}s` }}><path d="M10 0v16" stroke="#5a1010" strokeWidth="2" /><circle cx="10" cy="17" r="6" fill={['#ffcb1f', '#ff7bae', '#fff'][i % 3]} stroke="#5a1010" strokeWidth="1.500" /><path d="M4 23h12l3 34q-9 7-18 0z" fill={['#d62323', '#0f7a4a', '#2478d8'][i % 3]} /><path d="M7 25l-1 34M10 25v36M13 25l1 34" stroke="#fff" strokeOpacity=".4" strokeWidth="1" /></svg>
        ))}
      </div>
      <div className="ta-bumper"><i /><span>{year}</span><i /></div>
    </>
  ),
  Frame: ({ children }) => (
    <div className="ta-back">
      <div className="ta-board">
        <Corner className="ta-tl" /><Corner className="ta-tr" /><Corner className="ta-bl" /><Corner className="ta-br" />
        {children}
      </div>
    </div>
  ),
};

export default skin;
