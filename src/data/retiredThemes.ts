import type { ThemeDef } from './themes';

const CORM = '"Cormorant Garamond", Georgia, serif';
const CINZEL = 'Cinzel, "Times New Roman", serif';
const PLAYFAIR = '"Playfair Display", Georgia, serif';
const GREAT = '"Great Vibes", "Brush Script MT", cursive';
const DANCING = '"Dancing Script", "Brush Script MT", cursive';
const POPPINS = 'Poppins, "Segoe UI", sans-serif';
const JOST = 'Jost, "Segoe UI", sans-serif';
const LORA = 'Lora, Georgia, serif';
const DMSERIF = '"DM Serif Display", Georgia, serif';
const SPACE = '"Space Grotesk", "Segoe UI", sans-serif';
const JAKARTA = '"Plus Jakarta Sans", "Segoe UI", sans-serif';
const PACIFICO = 'Pacifico, "Brush Script MT", cursive';
const MARCELLUS = 'Marcellus, Cinzel, Georgia, serif';
const OUTFIT = 'Outfit, "Plus Jakarta Sans", "Segoe UI", sans-serif';

/**
 * Themes that can no longer be picked. They stay here only so that greetings people have already published keep the
 * look they were sent with. Once nobody uses them any more, this file (and their rules in index.css) can be deleted.
 */
export const RETIRED_THEMES: ThemeDef[] = [
  {
    id: 'sunset-party',
    name: 'Sunset Party',
    tagline: 'Hot pink, orange & purple energy',
    description: 'A vibrant mesh of sunset colours with frosted glass and a sparkling yellow button.',
    mode: 'dark',
    colors: { bg: '#1a0838', bg2: '#7a1fa2', text: '#ffffff', muted: '#ffdcf2', primary: '#ffd23f', accent: '#ffc9ec', surface: 'rgba(255,255,255,0.13)', border: 'rgba(255,255,255,0.36)', onPrimary: '#3a0a2a' },
    fonts: { heading: POPPINS, script: PACIFICO, body: POPPINS },
    heading: { weight: 700, transform: 'none', spacing: '-0.015em', style: 'normal' },
    background:
      'radial-gradient(60% 45% at 6% 4%, #ff7a18 0%, rgba(255,122,24,0) 70%), radial-gradient(55% 45% at 98% 10%, #ff2e93 0%, rgba(255,46,147,0) 70%), radial-gradient(60% 50% at 92% 98%, #7b2ff7 0%, rgba(123,47,247,0) 72%), radial-gradient(55% 45% at 2% 100%, #ff4d6d 0%, rgba(255,77,109,0) 70%), linear-gradient(160deg, #3a0f6b 0%, #1a0838 100%)',
    card: 'glass',
    glyph: '✺',
    particleColors: ['#ffd23f', '#ff8ad1', '#ff7a18', '#ffffff'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'disco-night',
    name: 'Disco Night',
    tagline: 'Spotlights, sparkle & party lights',
    description: 'Magenta, cyan and yellow spotlight beams over a deep indigo dance floor.',
    mode: 'dark',
    colors: { bg: '#0b0420', bg2: '#2a0a5e', text: '#ffffff', muted: '#dccaff', primary: '#ffe14d', accent: '#5df0ff', surface: 'rgba(255,255,255,0.09)', border: 'rgba(255,255,255,0.3)', onPrimary: '#25003a' },
    fonts: { heading: POPPINS, script: PACIFICO, body: POPPINS },
    heading: { weight: 700, transform: 'uppercase', spacing: '0.03em', style: 'normal' },
    background:
      'radial-gradient(60% 30% at 50% 104%, rgba(255,63,216,0.5), transparent 72%), linear-gradient(180deg, transparent 0%, transparent 46%, rgba(11,4,32,0.88) 92%), conic-gradient(from 122deg at 50% -6%, transparent 0deg, rgba(255,63,216,0.46) 6deg, transparent 18deg, rgba(93,240,255,0.4) 26deg, transparent 38deg, rgba(255,225,77,0.36) 46deg, transparent 58deg, rgba(255,63,216,0.4) 66deg, transparent 78deg, rgba(93,240,255,0.36) 86deg, transparent 98deg, rgba(255,225,77,0.32) 106deg, transparent 118deg, transparent 360deg), radial-gradient(circle 14px at 12% 76%, rgba(255,255,255,0.25), transparent 72%), radial-gradient(circle 20px at 88% 66%, rgba(93,240,255,0.25), transparent 72%), radial-gradient(circle 12px at 74% 90%, rgba(255,225,77,0.3), transparent 72%), linear-gradient(180deg, #1a0647 0%, #0b0420 100%)',
    card: 'glass',
    glyph: '✶',
    particleColors: ['#ff3fd8', '#5df0ff', '#ffe14d', '#ffffff'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
  },
  {
    id: 'royal-amethyst',
    name: 'Royal Amethyst',
    tagline: 'Violet velvet & gold foil',
    description: 'Deep amethyst and magenta light with gold foil lettering and gilded corners.',
    mode: 'dark',
    colors: { bg: '#12052b', bg2: '#4b1590', text: '#fbf3ff', muted: '#d9c0f5', primary: '#f3c969', accent: '#ffa8e6', surface: 'rgba(255,255,255,0.08)', border: 'rgba(243,201,105,0.48)', onPrimary: '#2c1600' },
    fonts: { heading: PLAYFAIR, script: GREAT, body: JOST },
    heading: { weight: 700, transform: 'none', spacing: '0', style: 'normal' },
    background:
      'radial-gradient(70% 50% at 50% -6%, rgba(139,57,235,0.95) 0%, rgba(139,57,235,0) 72%), radial-gradient(60% 42% at 100% 100%, rgba(255,92,190,0.4), transparent 72%), radial-gradient(55% 40% at 0% 92%, rgba(80,70,255,0.4), transparent 72%), linear-gradient(180deg, #2a0c5e 0%, #12052b 100%)',
    card: 'glass',
    glyph: '❖',
    particleColors: ['#f3c969', '#ffa8e6', '#c9a6ff', '#ffffff'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
  },
  {
    id: 'blush-gold',
    name: 'Blush & Gold',
    tagline: 'Soft pink glamour',
    description: 'Blush pink, peach and champagne light with elegant gold lettering. Bright and graceful.',
    mode: 'light',
    colors: { bg: '#fff4f1', bg2: '#ffd9e0', text: '#4a1f2f', muted: '#85505f', primary: '#946414', accent: '#b02a60', surface: 'rgba(255,255,255,0.72)', border: 'rgba(148,100,20,0.4)', onPrimary: '#ffffff' },
    fonts: { heading: CORM, script: GREAT, body: JOST },
    heading: { weight: 700, transform: 'uppercase', spacing: '0.07em', style: 'normal' },
    background:
      'radial-gradient(circle 16px at 18% 30%, rgba(214,168,74,0.35), transparent 72%), radial-gradient(circle 24px at 86% 22%, rgba(214,168,74,0.3), transparent 72%), radial-gradient(circle 12px at 70% 70%, rgba(214,168,74,0.4), transparent 72%), radial-gradient(circle 20px at 10% 82%, rgba(214,168,74,0.32), transparent 72%), radial-gradient(60% 40% at 14% 0%, rgba(255,255,255,0.95), transparent 70%), radial-gradient(52% 42% at 100% 22%, rgba(255,186,208,0.8), transparent 70%), radial-gradient(60% 45% at 0% 100%, rgba(255,214,170,0.75), transparent 70%), linear-gradient(180deg, #fff7f3 0%, #ffe1e7 100%)',
    card: 'soft',
    glyph: '✦',
    particleColors: ['#d6a84a', '#e7799a', '#f3c9d3', '#946414'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'golden-sunrise',
    name: 'Golden Sunrise',
    tagline: 'A fresh start on the horizon',
    description: 'Indigo night melting into coral and gold: the first sunrise of the new year.',
    mode: 'dark',
    colors: { bg: '#1b1244', bg2: '#b83b6a', text: '#fff8ef', muted: '#ffe2c6', primary: '#ffd470', accent: '#ffa28f', surface: 'rgba(24,8,44,0.42)', border: 'rgba(255,212,112,0.42)', onPrimary: '#3b1405' },
    fonts: { heading: DMSERIF, script: GREAT, body: POPPINS },
    heading: { weight: 400, transform: 'none', spacing: '0', style: 'normal' },
    background:
      'radial-gradient(60% 34% at 50% 100%, rgba(255,214,120,0.6), transparent 72%), linear-gradient(180deg, #1b1244 0%, #4a1d6c 30%, #b13b6c 58%, #f2704a 84%, #ffb35c 112%)',
    card: 'glass',
    glyph: '✹',
    particleColors: ['#ffd470', '#ffa28f', '#fff1d0', '#ff7a45'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'winter-silver',
    name: 'Winter Silver',
    tagline: 'Snowfall, starlight & silver foil',
    description: 'Royal blue night with silver lettering, falling snow and a frosted-glass card.',
    mode: 'dark',
    colors: { bg: '#071333', bg2: '#1a3f8f', text: '#f2f7ff', muted: '#b3c4ea', primary: '#d7e4ff', accent: '#8fd3ff', surface: 'rgba(255,255,255,0.09)', border: 'rgba(215,228,255,0.4)', onPrimary: '#071333' },
    fonts: { heading: MARCELLUS, script: GREAT, body: JOST },
    heading: { weight: 400, transform: 'uppercase', spacing: '0.1em', style: 'normal' },
    background:
      'radial-gradient(circle 18px at 16% 22%, rgba(255,255,255,0.3), transparent 72%), radial-gradient(circle 30px at 88% 30%, rgba(200,225,255,0.24), transparent 72%), radial-gradient(circle 14px at 70% 12%, rgba(255,255,255,0.34), transparent 72%), radial-gradient(circle 24px at 9% 70%, rgba(200,225,255,0.24), transparent 72%), radial-gradient(circle 16px at 80% 84%, rgba(255,255,255,0.28), transparent 72%), radial-gradient(70% 45% at 50% -8%, rgba(120,170,255,0.6), transparent 72%), radial-gradient(60% 40% at 100% 100%, rgba(143,211,255,0.28), transparent 70%), linear-gradient(180deg, #0c246b 0%, #071333 100%)',
    card: 'glass',
    glyph: '❄',
    particleColors: ['#ffffff', '#d7e4ff', '#8fd3ff', '#b69cff'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    tagline: 'Premium black & gold',
    description: 'Black velvet, gold foil lettering and slow, glittering fireworks.',
    mode: 'dark',
    colors: { bg: '#0a0907', bg2: '#241a07', text: '#f7efd9', muted: '#b8a88a', primary: '#d9b04a', accent: '#f0d78c', surface: 'rgba(255,240,200,0.05)', border: 'rgba(217,176,74,0.38)', onPrimary: '#1a1405' },
    fonts: { heading: CORM, script: GREAT, body: JOST },
    heading: { weight: 600, transform: 'none', spacing: '0.01em', style: 'normal' },
    card: 'outline',
    glyph: '✦',
    particleColors: ['#d9b04a', '#f0d78c', '#fff3c4'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'royal-celebration',
    name: 'Royal Celebration',
    tagline: 'Elegant & regal',
    description: 'Deep sapphire velvet, engraved capitals and a golden crown motif.',
    mode: 'dark',
    colors: { bg: '#140c3a', bg2: '#33197a', text: '#f6f1ff', muted: '#c9bcf5', primary: '#f2c14e', accent: '#ff7b8f', surface: 'rgba(255,255,255,0.07)', border: 'rgba(242,193,78,0.45)', onPrimary: '#241400' },
    fonts: { heading: CINZEL, script: GREAT, body: LORA },
    heading: { weight: 700, transform: 'uppercase', spacing: '0.06em', style: 'normal' },
    card: 'outline',
    glyph: '♛',
    particleColors: ['#f2c14e', '#ff7b8f', '#c9bcf5'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
  },
  {
    id: 'aurora-borealis',
    name: 'Aurora Borealis',
    tagline: 'Northern lights, calm & glowing',
    description: 'Ribbons of teal and violet light over a polar night, with soft frosted glass.',
    mode: 'dark',
    colors: { bg: '#020a14', bg2: '#06323c', text: '#ebfcf7', muted: '#9fd0c6', primary: '#5eead4', accent: '#b49cff', surface: 'rgba(255,255,255,0.06)', border: 'rgba(94,234,212,0.36)', onPrimary: '#03282a' },
    fonts: { heading: OUTFIT, script: DANCING, body: OUTFIT },
    heading: { weight: 500, transform: 'none', spacing: '-0.01em', style: 'normal' },
    background:
      'radial-gradient(70% 42% at 14% 4%, rgba(52,211,153,0.42), transparent 70%), radial-gradient(60% 42% at 92% 22%, rgba(129,140,248,0.4), transparent 70%), radial-gradient(70% 40% at 50% 100%, rgba(45,212,191,0.2), transparent 70%), linear-gradient(180deg, #020a14 0%, #052230 58%, #031019 100%)',
    card: 'glass',
    glyph: '❅',
    particleColors: ['#5eead4', '#b49cff', '#a7f3d0', '#ffffff'],
    effects: { fireworks: false, particles: true, stars: true, confetti: true, typing: true },
  },
  {
    id: 'galaxy-dreams',
    name: 'Galaxy Dreams',
    tagline: 'Dark, cosmic & dreamy',
    description: 'Nebula clouds, twinkling stars and a slow drift through space.',
    mode: 'dark',
    colors: { bg: '#04020d', bg2: '#1b0b44', text: '#eef0ff', muted: '#aaa7d8', primary: '#a78bfa', accent: '#38bdf8', surface: 'rgba(255,255,255,0.06)', border: 'rgba(167,139,250,0.35)', onPrimary: '#10062b' },
    fonts: { heading: SPACE, script: DANCING, body: SPACE },
    heading: { weight: 600, transform: 'none', spacing: '-0.01em', style: 'normal' },
    background:
      'radial-gradient(60% 50% at 18% 18%, rgba(124,58,237,0.38), transparent 70%), radial-gradient(50% 45% at 88% 82%, rgba(56,189,248,0.26), transparent 70%), linear-gradient(180deg, #04020d 0%, #140838 100%)',
    card: 'glass',
    glyph: '✧',
    particleColors: ['#a78bfa', '#38bdf8', '#f0abfc', '#ffffff'],
    effects: { fireworks: false, particles: true, stars: true, confetti: true, typing: true },
  },
  {
    id: 'fireworks-night',
    name: 'Fireworks Night',
    tagline: 'Colourful countdown energy',
    description: 'A midnight sky exploding with neon fireworks and confetti.',
    mode: 'dark',
    colors: { bg: '#050716', bg2: '#1d0b45', text: '#ffffff', muted: '#bdb9ea', primary: '#ff3d81', accent: '#22d3ee', surface: 'rgba(255,255,255,0.07)', border: 'rgba(255,255,255,0.2)', onPrimary: '#ffffff' },
    fonts: { heading: JAKARTA, script: DANCING, body: JAKARTA },
    heading: { weight: 800, transform: 'none', spacing: '-0.02em', style: 'normal' },
    card: 'glass',
    glyph: '✺',
    particleColors: ['#ff3d81', '#22d3ee', '#facc15', '#a3e635', '#c084fc'],
    effects: { fireworks: true, particles: false, stars: true, confetti: true, typing: true },
  },
];
