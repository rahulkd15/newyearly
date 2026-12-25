import { useId, type CSSProperties } from 'react';
import type { Skin } from './types';
import './vinyl-record.css';

const two = (n: number) => String(n).padStart(2, '0');

/** Every page is a track: the arm moves inwards, the record keeps spinning. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total, year }) => {
    const arc = useId();
    const p = total > 1 ? index / (total - 1) : 0;
    return (
      <div className="vr" style={{ '--p': p } as CSSProperties}>
        <i className="vr-stripes" />
        <div className="vr-disc">
          <div className="vr-spin">
            <svg viewBox="-100 -100 200 200">
              <path id={arc} d="M-25 0a25 25 0 1 1 50 0 25 25 0 1 1-50 0" fill="none" /><circle r="36" fill="#c9511c" /><circle r="36" fill="none" stroke="#e9b44c" strokeWidth="2.500" /><path d="M-36 0a36 36 0 0 0 72 0z" fill="#1f6f6b" />
              <text fontSize="7.200" fontWeight="700" fill="#fff3dc" letterSpacing="1.050" fontFamily="var(--gs-font-b)"><textPath href={`#${arc}`}>HAPPY NEW YEAR ★ SIDE A ★ STEREO ★</textPath></text>
              <text y="-5" fontSize="15" textAnchor="middle" fill="#fff3dc" fontFamily="var(--gs-font-h)">{year}</text><circle r="3" fill="#f6e8cd" />
            </svg>
          </div>
          <i className="vr-shine" />
        </div>
        <svg className="vr-arm" viewBox="0 0 90 210"><g className="vr-swing"><path d="M62 26V120q0 22-14 36l-10 12" stroke="#8f979c" strokeWidth="7" strokeLinecap="round" fill="none" /><path d="M62 26V120q0 22-14 36" stroke="#dfe5e8" strokeWidth="2.500" strokeLinecap="round" fill="none" /><path d="M40 156l12 9-15 21-12-9z" fill="#3a2a22" /><rect x="51" y="-6" width="22" height="20" rx="4" fill="#5b6468" /></g><circle cx="62" cy="28" r="17" fill="#c7cfd3" /><circle cx="62" cy="28" r="8" fill="#6f787c" /></svg>
      </div>
    );
  },
  Chrome: ({ index, total }) => (
    <div className="vr-track">
      <span className="vr-eq">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ animationDelay: `${-i * 0.31}s` }} />)}</span>
      <b>A{index + 1}</b>
      <span>{two(index + 1)}:{two((index * 17 + 27) % 60)} / {two(total)}:00</span>
    </div>
  ),
};

export default skin;
