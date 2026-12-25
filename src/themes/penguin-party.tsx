import type { CSSProperties } from 'react';
import { Cloud, Face, PartyHat } from './parts';
import type { Skin } from './types';
import './penguin-party.css';

function Penguin({ w, scarf, stripe, coat = '#2b3f63', hop, party, hat }: { w: number; scarf: string; stripe: string; coat?: string; hop: number; party: boolean; hat: string }) {
  return (
    <div className="pp-bird kit-hop" style={{ width: `${w}%`, '--hop': `${hop}s` } as CSSProperties}>
      <svg className="pp-waddle" viewBox="0 0 100 124" style={{ animationDelay: `${-hop * 5}s` }}>
        <ellipse cx="35" cy="117" rx="13" ry="6" fill="#f59a2f" />
        <ellipse cx="65" cy="117" rx="13" ry="6" fill="#f59a2f" />
        <path className="pp-wing-l" d="M18 60C3 68 0 87 8 96c9-4 15-15 15-28z" fill={coat} />
        <path className="pp-wing-r" d="M82 60c15 8 18 27 10 36-9-4-15-15-15-28z" fill={coat} />
        <path d="M50 8C24 8 13 36 13 68c0 30 14 48 37 48s37-18 37-48C87 36 76 8 50 8Z" fill={coat} />
        <path d="M50 64c-17 0-25 11-25 27 0 14 10 21 25 21s25-7 25-21c0-16-8-27-25-27Z" fill="#fff" />
        <path d="M50 35C44 23 26 25 25 41c-1 13 10 21 25 21s26-8 25-21C74 25 56 23 50 35Z" fill="#fff" />
        <Face x={50} y={42} s={0.82} gap={15} mouth="none" ink="#1b2a45" delay={hop * 4} />
        <path d="M42 49q8-5 16 0l-8 9z" fill="#f59a2f" />
        <path d="M17 65q33 15 66 0v10q-33 15-66 0z" fill={scarf} />
        <path d="M62 73l13-3 4 25-12 2z" fill={scarf} />
        <path d="M30 71v10M44 73.500v10M58 73.500v10M65 88l13-2" stroke={stripe} strokeWidth="4" />
        {party && <PartyHat x={50} y={13} s={0.85} a={hat} />}
      </svg>
    </div>
  );
}

/** Four penguins on the ice. They hop when the page turns and dress up for the last one. */
const skin: Skin = {
  kit: true,
  Scene: ({ index, total }) => {
    const party = total > 1 && index === total - 1;
    return (
      <div className="pp" data-hop={index % 2}>
        <Cloud className="pp-cloud pp-cloud-a" />
        <Cloud className="pp-cloud pp-cloud-b" />
        <svg className="pp-ice" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice">
          <path d="M-60 170 6 74l34 26 34-50 62 120z" fill="#eaf6fd" /><path d="M74 50l62 120H96L62 98z" fill="#bcdff3" />
          <path d="M250 170l44-86 26 20 32-46 88 112z" fill="#eaf6fd" /><path d="M352 58l88 112h-64l-30-62z" fill="#bcdff3" />
          <path d="M150 170a46 40 0 0 1 92 0z" fill="#f7fcff" stroke="#c4e2f3" strokeWidth="3" /><path d="M184 170v-14a12 12 0 0 1 24 0v14z" fill="#8fbfdd" /><path d="M156 150h80M166 138h60M196 130v8M176 138v12M216 138v12M166 150v20M226 150v20" stroke="#c4e2f3" strokeWidth="2.500" fill="none" />
          <path d="M-80 158q90-14 180-4t180 0 200-6v60H-80z" fill="#fff" />
          <path d="M-80 184q120-10 260 0t300-4v30H-80z" fill="#dceffa" />
        </svg>
        <div className="pp-row">
          <Penguin w={25} scarf="#e2553f" stripe="#fff" hop={0} party={party} hat="#ff7d9c" />
          <Penguin w={29} scarf="#3fa36b" stripe="#fff3c4" hop={0.12} party={party} hat="#2f6fb5" />
          <Penguin w={16} scarf="#ffc845" stripe="#e2553f" coat="#8fa5c8" hop={0.3} party={party} hat="#3fa36b" />
          <Penguin w={24} scarf="#2f6fb5" stripe="#ffc845" hop={0.2} party={party} hat="#f59a2f" />
        </div>
      </div>
    );
  },
};

export default skin;
