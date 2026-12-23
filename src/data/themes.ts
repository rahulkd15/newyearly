import type { CSSProperties } from 'react';
import type { DesignSettings } from '@/types';

export interface ThemeColors {
  bg: string;
  bg2: string;
  text: string;
  muted: string;
  primary: string;
  accent: string;
  surface: string;
  border: string;
  onPrimary: string;
}

export interface ThemeDef {
  id: string;
  name: string;
  tagline: string;
  description: string;
  mode: 'dark' | 'light';
  colors: ThemeColors;
  fonts: { heading: string; script: string; body: string };
  heading: { weight: number; transform: string; spacing: string; style: string };
  background?: string;
  card: 'glass' | 'outline' | 'soft' | 'brutal' | 'paper';
  glyph: string;
  particleColors: string[];
  effects: { fireworks: boolean; particles: boolean; stars: boolean; confetti: boolean; typing: boolean };
}

const CORM = '"Cormorant Garamond", Georgia, serif';
const CINZEL = 'Cinzel, "Times New Roman", serif';
const PLAYFAIR = '"Playfair Display", Georgia, serif';
const GREAT = '"Great Vibes", "Brush Script MT", cursive';
const DANCING = '"Dancing Script", "Brush Script MT", cursive';
const CAVEAT = 'Caveat, "Comic Sans MS", cursive';
const FREDOKA = 'Fredoka, "Trebuchet MS", sans-serif';
const POPPINS = 'Poppins, "Segoe UI", sans-serif';
const JOST = 'Jost, "Segoe UI", sans-serif';
const LORA = 'Lora, Georgia, serif';
const DMSERIF = '"DM Serif Display", Georgia, serif';
const SPACE = '"Space Grotesk", "Segoe UI", sans-serif';
const JAKARTA = '"Plus Jakarta Sans", "Segoe UI", sans-serif';
const INTER = 'Inter, "Segoe UI", sans-serif';
const PACIFICO = 'Pacifico, "Brush Script MT", cursive';
const MARCELLUS = 'Marcellus, Cinzel, Georgia, serif';
const OUTFIT = 'Outfit, "Plus Jakarta Sans", "Segoe UI", sans-serif';

/**
 * THEME ORDER = QUALITY RANKING. The first theme is the best one: it is pre-selected for new websites, and the
 * Templates page, the home page "featured" row and the demo chips show themes in this order.
 * To move a theme up or down, cut its whole { ... }, block and paste it somewhere else in this list.
 */
export const THEMES: ThemeDef[] = [
  {
    id: 'golden-bokeh',
    name: 'Golden Bokeh',
    tagline: 'Champagne lights at midnight',
    description: 'Gold foil lettering over a midnight-blue sky full of glowing golden lights.',
    mode: 'dark',
    colors: { bg: '#050b1f', bg2: '#12285f', text: '#fff7e6', muted: '#bcc5e3', primary: '#f2c35b', accent: '#ffdf9a', surface: 'rgba(255,255,255,0.07)', border: 'rgba(242,195,91,0.42)', onPrimary: '#2a1a00' },
    fonts: { heading: PLAYFAIR, script: GREAT, body: JOST },
    heading: { weight: 700, transform: 'none', spacing: '0', style: 'normal' },
    background:
      'radial-gradient(circle 46px at 14% 20%, rgba(255,205,110,0.32), transparent 72%), radial-gradient(circle 30px at 84% 13%, rgba(255,214,130,0.38), transparent 72%), radial-gradient(circle 70px at 92% 46%, rgba(255,190,90,0.22), transparent 72%), radial-gradient(circle 38px at 7% 58%, rgba(255,214,130,0.28), transparent 72%), radial-gradient(circle 58px at 24% 88%, rgba(255,200,100,0.28), transparent 72%), radial-gradient(circle 26px at 72% 80%, rgba(255,223,150,0.38), transparent 72%), radial-gradient(circle 84px at 60% 96%, rgba(255,180,80,0.2), transparent 72%), radial-gradient(circle 20px at 40% 7%, rgba(255,230,170,0.45), transparent 72%), radial-gradient(circle 16px at 58% 33%, rgba(255,230,170,0.22), transparent 72%), radial-gradient(circle 22px at 30% 62%, rgba(255,230,170,0.2), transparent 72%), radial-gradient(85% 55% at 50% -4%, rgba(40,84,190,0.75) 0%, rgba(40,84,190,0) 72%), linear-gradient(180deg, #0a1535 0%, #050b1f 100%)',
    card: 'glass',
    glyph: '✦',
    particleColors: ['#f2c35b', '#ffdf9a', '#ffffff', '#ffb347'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
  },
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
    id: 'holo-dream',
    name: 'Holo Dream',
    tagline: 'Iridescent pastel magic',
    description: 'A dreamy holographic blend of pink, sky blue, lilac and mint with a rainbow gradient headline.',
    mode: 'light',
    colors: { bg: '#f8f5ff', bg2: '#e1f2ff', text: '#251a52', muted: '#5f5592', primary: '#6a45f5', accent: '#c0338c', surface: 'rgba(255,255,255,0.62)', border: 'rgba(106,69,245,0.26)', onPrimary: '#ffffff' },
    fonts: { heading: OUTFIT, script: DANCING, body: OUTFIT },
    heading: { weight: 600, transform: 'none', spacing: '-0.015em', style: 'normal' },
    background:
      'radial-gradient(55% 40% at 6% 4%, rgba(255,160,214,0.8), transparent 70%), radial-gradient(52% 40% at 98% 8%, rgba(140,200,255,0.85), transparent 70%), radial-gradient(56% 45% at 94% 96%, rgba(190,160,255,0.8), transparent 70%), radial-gradient(52% 42% at 4% 98%, rgba(150,240,214,0.8), transparent 70%), radial-gradient(42% 30% at 50% 52%, rgba(255,246,190,0.65), transparent 70%), linear-gradient(180deg, #faf7ff 0%, #eef6ff 100%)',
    card: 'glass',
    glyph: '✧',
    particleColors: ['#6a45f5', '#ff6fb5', '#38bdf8', '#34d399', '#ffb347'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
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
    id: 'candy-pop',
    name: 'Candy Pop',
    tagline: 'Bright, cheerful & full of fun',
    description: 'A happy pastel mesh of pink, sunny yellow, sky blue and mint with a colourful gradient title.',
    mode: 'light',
    colors: { bg: '#fffafd', bg2: '#d8f0ff', text: '#2a1b4d', muted: '#65589a', primary: '#d6246f', accent: '#6d3cf0', surface: 'rgba(255,255,255,0.82)', border: 'rgba(214,36,111,0.26)', onPrimary: '#ffffff' },
    fonts: { heading: FREDOKA, script: PACIFICO, body: POPPINS },
    heading: { weight: 600, transform: 'none', spacing: '0', style: 'normal' },
    background:
      'radial-gradient(55% 40% at 0% 0%, #ffbfdc 0%, rgba(255,191,220,0) 70%), radial-gradient(50% 40% at 100% 6%, #fff0a6 0%, rgba(255,240,166,0) 70%), radial-gradient(55% 46% at 0% 100%, #b6e3ff 0%, rgba(182,227,255,0) 72%), radial-gradient(55% 46% at 100% 96%, #c6f4dc 0%, rgba(198,244,220,0) 72%), #fffafd',
    card: 'soft',
    glyph: '✦',
    particleColors: ['#d6246f', '#6d3cf0', '#ffb800', '#14b8a6', '#ff7a45'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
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
  {
    id: 'festive-celebration',
    name: 'Festive Celebration',
    tagline: 'Loud, joyful & colourful',
    description: 'Magenta party lights, bright confetti and a big joyful script.',
    mode: 'dark',
    colors: { bg: '#3b0764', bg2: '#be185d', text: '#fff7ed', muted: '#fbcfe8', primary: '#fde047', accent: '#5eead4', surface: 'rgba(255,255,255,0.13)', border: 'rgba(255,255,255,0.32)', onPrimary: '#3b0764' },
    fonts: { heading: POPPINS, script: PACIFICO, body: POPPINS },
    heading: { weight: 700, transform: 'none', spacing: '-0.01em', style: 'normal' },
    background: 'linear-gradient(160deg, #3b0764 0%, #86198f 45%, #db2777 90%, #f97316 130%)',
    card: 'glass',
    glyph: '❋',
    particleColors: ['#fde047', '#5eead4', '#38bdf8', '#fb923c', '#f9a8d4'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'luxury-black',
    name: 'Luxury Black',
    tagline: 'Understated & exclusive',
    description: 'Pure black, champagne hairlines and wide-set editorial type.',
    mode: 'dark',
    colors: { bg: '#000000', bg2: '#161616', text: '#f2f2f2', muted: '#9c9c9c', primary: '#f5f5f5', accent: '#c8a98b', surface: 'rgba(255,255,255,0.03)', border: 'rgba(200,169,139,0.45)', onPrimary: '#000000' },
    fonts: { heading: PLAYFAIR, script: GREAT, body: JOST },
    heading: { weight: 500, transform: 'uppercase', spacing: '0.12em', style: 'normal' },
    card: 'outline',
    glyph: '◆',
    particleColors: ['#f5f5f5', '#c8a98b'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'romantic-hearts',
    name: 'Romantic Hearts',
    tagline: 'Soft pink & rose red',
    description: 'Blush gradients, floating hearts and handwritten love notes.',
    mode: 'light',
    colors: { bg: '#fff1f4', bg2: '#ffc4d4', text: '#4c1226', muted: '#9d4a63', primary: '#e11d48', accent: '#d9467a', surface: 'rgba(255,255,255,0.7)', border: 'rgba(225,29,72,0.25)', onPrimary: '#ffffff' },
    fonts: { heading: PLAYFAIR, script: DANCING, body: LORA },
    heading: { weight: 700, transform: 'none', spacing: '0', style: 'italic' },
    background: 'linear-gradient(165deg, #fff1f4 0%, #ffd9e3 55%, #ffb3c8 130%)',
    card: 'soft',
    glyph: '♥',
    particleColors: ['#e11d48', '#fb7185', '#f9a8d4'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'family-memories',
    name: 'Family Memories',
    tagline: 'Warm, nostalgic & heartfelt',
    description: 'Cream paper, amber light and handwritten notes for the people who raised you.',
    mode: 'light',
    colors: { bg: '#fdf1dc', bg2: '#f2c78e', text: '#43260f', muted: '#7c5a3c', primary: '#b45309', accent: '#c2410c', surface: 'rgba(255,251,242,0.85)', border: 'rgba(180,83,9,0.3)', onPrimary: '#ffffff' },
    fonts: { heading: DMSERIF, script: CAVEAT, body: LORA },
    heading: { weight: 400, transform: 'none', spacing: '0', style: 'normal' },
    background: 'radial-gradient(120% 90% at 50% 0%, #fff6e5 0%, #fdf1dc 40%, #f2c78e 130%)',
    card: 'paper',
    glyph: '❀',
    particleColors: ['#d97706', '#b45309', '#f59e0b'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'friendship-forever',
    name: 'Friendship Forever',
    tagline: 'Bold, bright & playful',
    description: 'Sunny colours, chunky outlines and a sticker-book energy.',
    mode: 'light',
    colors: { bg: '#fff4c2', bg2: '#bff0ff', text: '#1f1b3a', muted: '#4b4673', primary: '#ff6b35', accent: '#0d9488', surface: '#ffffff', border: '#1f1b3a', onPrimary: '#ffffff' },
    fonts: { heading: FREDOKA, script: CAVEAT, body: POPPINS },
    heading: { weight: 600, transform: 'none', spacing: '0', style: 'normal' },
    background: 'linear-gradient(160deg, #fff4c2 0%, #ffe3b0 45%, #bff0ff 120%)',
    card: 'brutal',
    glyph: '★',
    particleColors: ['#ff6b35', '#14b8a6', '#8b5cf6', '#facc15'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    tagline: 'Clean, quiet & modern',
    description: 'Lots of air, fine typography and no distractions.',
    mode: 'light',
    colors: { bg: '#ffffff', bg2: '#f3f3f0', text: '#141414', muted: '#6b6b6b', primary: '#141414', accent: '#4f46e5', surface: '#ffffff', border: '#e4e4e0', onPrimary: '#ffffff' },
    fonts: { heading: INTER, script: CORM, body: INTER },
    heading: { weight: 600, transform: 'none', spacing: '-0.03em', style: 'normal' },
    background: 'linear-gradient(180deg, #ffffff 0%, #f6f6f3 100%)',
    card: 'outline',
    glyph: '•',
    particleColors: ['#141414', '#4f46e5'],
    effects: { fireworks: false, particles: false, stars: false, confetti: false, typing: false },
  },
];

export const DEFAULT_THEME_ID = THEMES[0].id;

export function getTheme(id: string): ThemeDef {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export const FONT_OPTIONS: { id: string; label: string; stack: string }[] = [
  { id: '', label: 'Theme default', stack: '' },
  { id: 'elegant', label: 'Elegant serif', stack: CORM },
  { id: 'classic', label: 'Classic serif', stack: PLAYFAIR },
  { id: 'royal', label: 'Engraved caps', stack: CINZEL },
  { id: 'modern', label: 'Modern sans', stack: JAKARTA },
  { id: 'playful', label: 'Playful', stack: FREDOKA },
  { id: 'handwritten', label: 'Handwritten', stack: CAVEAT },
];

export const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function hexToRgb(hex: string): [number, number, number] {
  const h = HEX_RE.test(hex) ? hex.slice(1) : '000000';
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function readableOn(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? '#1a1a1a' : '#ffffff';
}

export function alpha(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export interface ResolvedTheme {
  theme: ThemeDef;
  colors: ThemeColors;
  vars: CSSProperties;
}

/** Merges a theme with the user's colour/font overrides into CSS variables. */
export function resolveTheme(themeId: string, design: DesignSettings): ResolvedTheme {
  const theme = getTheme(themeId);
  const o = design.colors;
  const colors: ThemeColors = { ...theme.colors };
  if (o.primary) { colors.primary = o.primary; colors.onPrimary = readableOn(o.primary); }
  if (o.accent) colors.accent = o.accent;
  if (o.text) { colors.text = o.text; colors.muted = o.text; }
  let bgCss = theme.background ?? (theme.mode === 'dark'
    ? `radial-gradient(120% 90% at 50% 0%, ${colors.bg2} 0%, ${colors.bg} 68%)`
    : `linear-gradient(165deg, ${colors.bg} 0%, ${colors.bg2} 140%)`);
  if (o.background) { colors.bg = o.background; colors.bg2 = o.background; bgCss = o.background; }
  const font = FONT_OPTIONS.find((f) => f.id === design.headingFont && f.stack);
  const vars = {
    '--gs-bg': colors.bg,
    '--gs-bg-css': bgCss,
    '--gs-text': colors.text,
    '--gs-muted': colors.muted,
    '--gs-primary': colors.primary,
    '--gs-accent': colors.accent,
    '--gs-surface': colors.surface,
    '--gs-border': colors.border,
    '--gs-on-primary': colors.onPrimary,
    '--gs-font-h': font ? font.stack : theme.fonts.heading,
    '--gs-font-s': theme.fonts.script,
    '--gs-font-b': theme.fonts.body,
    '--gs-h-weight': font ? 600 : theme.heading.weight,
    '--gs-h-transform': font ? 'none' : theme.heading.transform,
    '--gs-h-spacing': font ? '0' : theme.heading.spacing,
    '--gs-h-style': font ? 'normal' : theme.heading.style,
  } as CSSProperties;
  return { theme, colors, vars };
}
