import { useId, type CSSProperties } from 'react';
import { Cloud } from './parts';
import type { Skin } from './types';
import './balloon-ride.css';

const SHAPE = 'M120 6C60 6 20 50 20 98c0 44 46 72 68 104h64c22-32 68-60 68-104C220 50 180 6 120 6Z';

function Head({ x, skin, hair, cap }: { x: number; skin: string; hair: string; cap?: string }) {
  return (
    <g transform={`translate(${x} 244)`}>
      <path d="M-13 30V8q0-8 13-8t13 8v22z" fill={cap ?? '#20304f'} />
      <circle cy="-6" r="12" fill={skin} />
      <path d="M-12.500-6a12.500 12.500 0 0 1 25-1q-12-7-25 1z" fill={hair} />
      <circle cx="-4" cy="-4" r="1.600" fill="#2a1c18" /><circle cx="4" cy="-4" r="1.600" fill="#2a1c18" />
      <path d="M-3 .500q3 3 6 0" fill="none" stroke="#2a1c18" strokeWidth="1.500" strokeLinecap="round" />
    </g>
  );
}

function Balloon({ year, small, a = '#c43d2f', b = '#fff3dc' }: { year?: string; small?: boolean; a?: string; b?: string }) {
  const clip = useId();
  return (
    <svg viewBox={small ? '0 0 240 262' : '0 0 240 266'}>
      <clipPath id={clip}><path d={SHAPE} /></clipPath>
      <g clipPath={`url(#${clip})`}>
        <path d="M0 0h240v210H0z" fill={a} />
        <path d="M120 6C82 6 58 50 58 98s22 78 40 104h44c18-26 40-56 40-104S158 6 120 6Z" fill={b} />
        <path d="M120 6c-19 0-28 44-28 92s9 84 16 104h24c7-20 16-56 16-104S139 6 120 6Z" fill={a} />
        {year && <path d="M10 92q110 40 220 0v30q-110 42-220 0z" fill="#20304f" />}
        <path d="M200 20q30 60-20 150l60 30V0z" fill="#20304f" opacity=".1" />
      </g>
      {year && <text x="120" y="135" textAnchor="middle" fontSize="27" fill="#ffe2a8" fontFamily="var(--gs-font-h)">{year}</text>}
      <path d="M90 202h60l-7 12H97z" fill="#e9b44c" />
      <path d={small ? 'M99 214l5 22M141 214l-5 22' : 'M99 214 66 266M141 214l33 52M108 214l-9 52M132 214l9 52'} stroke="#20304f" strokeWidth="2.200" />
      {small ? <rect x="101" y="236" width="38" height="24" rx="4" fill="#a8683a" /> : <><Head x={104} skin="#c98a5c" hair="#2a1c18" cap="#2f7f86" /><Head x={137} skin="#e6b083" hair="#5a3120" cap="#c43d2f" /></>}
    </svg>
  );
}

/** Travel-poster look. The balloon holds the page; clouds and fields sink a little with every page turned. */
const skin: Skin = {
  kit: true,
  Scene: ({ index }) => (
    <div className="br" style={{ '--i': index } as CSSProperties}>
      <i className="br-sun" />
      <div className="br-far br-far-a"><Balloon small a="#2f7f86" b="#ffe2a8" /></div>
      <div className="br-far br-far-b"><Balloon small a="#e9b44c" b="#fff" /></div>
      <svg className="br-land" viewBox="0 0 400 200" preserveAspectRatio="none">
        <path d="M0 70C70 30 130 36 200 66s140 20 200-20v154H0z" fill="#b9d3a4" />
        <path d="M0 104c60-22 120-20 180 4s150 22 220-12v104H0z" fill="#8fbf95" />
        <path d="M60 100 130 200H40zM200 112l60 88h-60zM330 106l-40 94h90z" fill="#e6cf86" opacity=".8" />
        <path d="M0 146c80-18 160-10 230 4s120 6 170-8v58H0z" fill="#5f9a7c" />
      </svg>
      <Cloud className="br-cloud br-cloud-a" fill="#fffaf0" />
      <Cloud className="br-cloud br-cloud-b" fill="#fffaf0" />
      <Cloud className="br-cloud br-cloud-c" fill="#fffaf0" />
      <Cloud className="br-cloud br-cloud-d" fill="#fffaf0" />
    </div>
  ),
  Frame: ({ year, children }) => (
    <div className="br-ride">
      <div className="br-float">
        <div className="br-balloon" aria-hidden><Balloon year={year} /></div>
        <div className="br-basket">{children}</div>
      </div>
    </div>
  ),
};

export default skin;
