import type { CSSProperties } from 'react';
import type { Skin } from './types';
import './boarding-pass.css';

const PLANE = 'M22 12c0-.9-.8-1.500-2-1.500h-5.200L9.500 2H7.400l2.700 8.500H5.200L3.600 8.300H2L3 12l-1 3.700h1.600l1.600-2.200h4.900L7.400 22h2.100l5.300-8.500H20c1.200 0 2-.6 2-1.500z';

/** Turns a text into bar positions: [x, width] and the total width. The same text always gives the same bars. */
function barsFor(code: string) {
  const bars: [number, number][] = [];
  let x = 0;
  for (let i = 0; i < 46; i++) {
    const n = (code.charCodeAt(i % code.length) * (i + 7)) % 7;
    const width = 1 + (n % 3);
    bars.push([x, width]);
    x += width + 1 + (n % 2);
  }
  return { bars, width: x };
}

function Barcode({ code }: { code: string }) {
  const { bars, width } = barsFor(code);
  return (
    <svg className="bp-bars" viewBox={`0 0 ${width} 30`} preserveAspectRatio="none">
      {bars.map(([x, w]) => (
        <rect key={x} x={x} width={w} height="30" />
      ))}
    </svg>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg className={`bp-cloud ${className}`} viewBox="0 0 160 60">
      <path d="M22 60a20 20 0 0 1 2-40 30 30 0 0 1 57-8 24 24 0 0 1 42 12 18 18 0 0 1 14 36Z" fill="#fff" />
    </svg>
  );
}

/** A ticket from last year to the new one. The plane on it moves a bit further with every page. */
const skin: Skin = {
  Scene: ({ index }) => (
    <div className="bp-sky" style={{ '--i': index } as CSSProperties}>
      <Cloud className="bp-cloud-a" />
      <Cloud className="bp-cloud-b" />
      <Cloud className="bp-cloud-c" />
    </div>
  ),
  Frame: ({ index, total, type, year, recipient, children }) => {
    const last = Math.max(1, total - 1);
    const code = `NY${year}${recipient}`;
    const facts: [string, string][] = [
      ...(type === 'welcome' ? [] : ([['Passenger', recipient || 'You']] as [string, string][])),
      ['Flight', `NY ${year.slice(-2)}`],
      ['Gate', `${index + 1}`],
      ['Seat', `${index + 1}A`],
      ['Boarding', '00:00'],
    ];
    return (
      <div className="bp-wrap">
        <div className="bp-ticket">
          <div className="bp-top" aria-hidden>
            <div className="bp-head">
              <span>
                <svg viewBox="0 0 24 24" fill="currentColor"><path d={PLANE} /></svg>
                New Year Air
              </span>
              <b>Boarding pass</b>
            </div>
            <div className="bp-route">
              <strong>{Number(year) - 1}</strong>
              <div className="bp-path" style={{ '--from': Math.max(0, index - 1) / last, '--to': index / last } as CSSProperties}>
                <svg viewBox="0 0 24 24" fill="currentColor"><path d={PLANE} /></svg>
              </div>
              <strong>{year}</strong>
            </div>
            <dl className="bp-facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="bp-code"><Barcode code={code} /></div>
          </div>
          <div className="bp-main">
            {children}
            <div className="bp-code" aria-hidden><Barcode code={code} /></div>
          </div>
        </div>
      </div>
    );
  },
};

export default skin;
