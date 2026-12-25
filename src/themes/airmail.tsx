import { useId } from 'react';
import type { Skin } from './types';
import './airmail.css';

/** Five little stamp pictures, one per page. */
const STAMPS = [
  <>
    <path d="M0 0h60v70H0z" fill="#f6c25b" />
    <circle cx="30" cy="42" r="15" fill="#d8432f" />
    <path d="M0 46c14-9 26-5 34 2s18 5 26-2v24H0z" fill="#2f7d78" />
    <path d="M0 58c16-7 34-6 60 0v12H0z" fill="#1d5a58" />
  </>,
  <>
    <path d="M0 0h60v70H0z" fill="#2f67b5" />
    <path d="M8 40c12 2 18-4 22-14l10-14c1 9-1 14-4 18 7-1 12-4 17-9-1 14-10 25-25 25-9 0-15-2-20-6z" fill="#fff" />
    <path d="M44 42h11v8H44z" fill="#fbe7b0" />
    <path d="m44 42 5.500 4.500L55 42" fill="none" stroke="#d8432f" strokeWidth="1.400" />
  </>,
  <>
    <path d="M0 0h60v70H0z" fill="#e88d6d" />
    <path d="M14 18h32v30H14z" fill="#fffaf0" />
    <path d="M17 21h26v19H17z" fill="#8cc6d8" />
    <path d="m17 40 8-10 6 6 5-4 7 8z" fill="#2f7d78" />
    <circle cx="37" cy="26" r="2.600" fill="#f6c25b" />
  </>,
  <>
    <path d="M0 0h60v70H0z" fill="#7fbfae" />
    <path d="m30 14 5.300 12.200 13.200 1.200-10 8.700 3 12.900L30 42.200 18.500 49l3-12.900-10-8.700 13.200-1.200z" fill="#fff6dc" />
    <path d="M12 56h36" stroke="#fff6dc" strokeWidth="2" strokeDasharray="4 3" />
  </>,
  <>
    <path d="M0 0h60v70H0z" fill="#c02c35" />
    <path d="M13 32h34v24H13z" fill="#fff6dc" />
    <path d="M10 25h40v8H10z" fill="#f6c25b" />
    <path d="M26.500 25h7v31h-7z" fill="#23489a" />
    <path d="M30 25c-9 1-14-3-11-8s10 1 11 8c1-7 8-13 11-8s-2 9-11 8z" fill="none" stroke="#23489a" strokeWidth="3" />
  </>,
];

function Postage({ index, year }: { index: number; year: string }) {
  const ring = useId();
  return (
    <div className="am-post">
      <div className="am-stamp">
        <svg viewBox="0 0 60 84">
          {STAMPS[index % STAMPS.length]}
          <text x="3" y="80" fontSize="8.500" fontWeight="700" fill="#27324d">{year}</text>
          <text x="57" y="80" fontSize="6" textAnchor="end" fill="#27324d">POSTAGE</text>
        </svg>
      </div>
      <svg className="am-mark" viewBox="0 0 150 80">
        <defs>
          <path id={ring} d="M110 13a27 27 0 1 1-.1 0" />
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="110" cy="40" r="35" />
          <circle cx="110" cy="40" r="21" />
          {[22, 34, 46, 58].map((y) => (
            <path key={y} d={`M2 ${y}q9-7 18 0t18 0 18 0 18 0`} />
          ))}
        </g>
        <g fill="currentColor" fontWeight="700" textAnchor="middle">
          <text x="110" y="39" fontSize="10">01 JAN</text>
          <text x="110" y="50" fontSize="10">{year}</text>
        </g>
        <text fill="currentColor" fontSize="8.200" fontWeight="700" letterSpacing="1.550">
          <textPath href={`#${ring}`}>NEW YEAR POST ✶ BY AIR ✶</textPath>
        </text>
      </svg>
    </div>
  );
}

/** A letter in a striped airmail envelope: new stamp on every page, cancelled on 1 January. */
const skin: Skin = {
  Frame: ({ index, year, children }) => (
    <div className="am-envelope">
      <div className="am-paper">
        <div className="am-top" aria-hidden>
          <span className="am-label">
            Par avion
            <small>By air mail</small>
          </span>
          <Postage index={index} year={year} />
        </div>
        {children}
      </div>
    </div>
  ),
  Chrome: ({ index, motion }) =>
    motion ? (
      <svg key={index} className="am-plane" viewBox="0 0 34 30">
        <path d="M1 14 33 1 24 28 14.500 19z" fill="#fff" />
        <path d="M33 1 14.500 19l-1 9 5.500-5.500z" fill="#b9c8d6" />
        <path d="M1 14 33 1 14.500 19 24 28 33 1" fill="none" stroke="#27324d" strokeWidth="1.300" strokeLinejoin="round" />
      </svg>
    ) : null,
};

export default skin;
