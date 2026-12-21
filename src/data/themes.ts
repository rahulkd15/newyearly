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
const BODONI = '"Bodoni Moda", "Playfair Display", Georgia, serif';
const OUTFIT = 'Outfit, "Plus Jakarta Sans", "Segoe UI", sans-serif';
const ORBITRON = 'Orbitron, "Space Grotesk", "Segoe UI", sans-serif';
const RIGHTEOUS = 'Righteous, Poppins, "Trebuchet MS", sans-serif';
const ITALIANA = 'Italiana, "Cormorant Garamond", Georgia, serif';
const YESEVA = '"Yeseva One", "Playfair Display", Georgia, serif';

/**
 * THEME ORDER = QUALITY RANKING. The first theme is the best one: it is pre-selected for new websites, and the
 * Templates page, the home page "featured" row and the demo chips show themes in this order.
 * To move a theme up or down, cut its whole { ... }, block and paste it somewhere else in this list.
 */
export const THEMES: ThemeDef[] = [
  {
    id: 'emerald-prestige',
    name: 'Emerald Prestige',
    tagline: 'Deep emerald & antique gold',
    description: 'Art-deco corners, engraved capitals and a quiet, boardroom-level luxury.',
    mode: 'dark',
    colors: { bg: '#03120d', bg2: '#0c4030', text: '#f3f0e2', muted: '#a8c7b6', primary: '#d6b25e', accent: '#7fd8b2', surface: 'rgba(255,255,255,0.045)', border: 'rgba(214,178,94,0.42)', onPrimary: '#10200f' },
    fonts: { heading: MARCELLUS, script: GREAT, body: JOST },
    heading: { weight: 400, transform: 'uppercase', spacing: '0.08em', style: 'normal' },
    background: 'radial-gradient(90% 62% at 50% -6%, #11553f 0%, #08291f 46%, #020d09 100%)',
    card: 'outline',
    glyph: '❖',
    particleColors: ['#d6b25e', '#7fd8b2', '#f3f0e2'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'saffron-royale',
    name: 'Saffron Royale',
    tagline: 'Marigold glow & maroon silk',
    description: 'A grand festive look: saffron light on deep maroon, trimmed with gilded corners.',
    mode: 'dark',
    colors: { bg: '#240805', bg2: '#8a2a0b', text: '#fff3dd', muted: '#f3cb9c', primary: '#ffc44d', accent: '#ffb86b', surface: 'rgba(255,238,205,0.07)', border: 'rgba(255,196,77,0.5)', onPrimary: '#3a1000' },
    fonts: { heading: PLAYFAIR, script: GREAT, body: LORA },
    heading: { weight: 700, transform: 'none', spacing: '0', style: 'normal' },
    background: 'radial-gradient(85% 52% at 50% -4%, rgba(255,154,46,0.85) 0%, rgba(255,154,46,0) 62%), linear-gradient(180deg, #7b1d0b 0%, #470f08 52%, #1f0503 100%)',
    card: 'outline',
    glyph: '❂',
    particleColors: ['#ffc44d', '#ff8a47', '#fff3dd', '#ff5d3b'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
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
    id: 'neon-cyber',
    name: 'Neon Cyber',
    tagline: 'Electric cyan & magenta glow',
    description: 'A glowing grid, neon-sign lettering and a futuristic midnight countdown.',
    mode: 'dark',
    colors: { bg: '#05020f', bg2: '#150440', text: '#f1f6ff', muted: '#a3b4ea', primary: '#19e5ff', accent: '#ff3fd8', surface: 'rgba(25,229,255,0.05)', border: 'rgba(25,229,255,0.5)', onPrimary: '#00141a' },
    fonts: { heading: ORBITRON, script: PACIFICO, body: SPACE },
    heading: { weight: 700, transform: 'uppercase', spacing: '0.07em', style: 'normal' },
    background:
      'linear-gradient(rgba(25,229,255,0.07) 1px, transparent 1px) 0 0 / 38px 38px, linear-gradient(90deg, rgba(25,229,255,0.07) 1px, transparent 1px) 0 0 / 38px 38px, radial-gradient(62% 42% at 50% 0%, rgba(255,63,216,0.34), transparent 70%), radial-gradient(62% 38% at 50% 100%, rgba(25,229,255,0.24), transparent 70%), #05020f',
    card: 'outline',
    glyph: '◈',
    particleColors: ['#19e5ff', '#ff3fd8', '#ffe14d', '#a3ff5c'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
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
    id: 'crimson-velvet',
    name: 'Crimson Velvet',
    tagline: 'Wine red & brushed gold',
    description: 'Theatre-curtain velvet, gilded corners and a warm, dramatic glow.',
    mode: 'dark',
    colors: { bg: '#170406', bg2: '#5c1020', text: '#fdeeea', muted: '#dba9a8', primary: '#e4b865', accent: '#ff9d8f', surface: 'rgba(255,235,220,0.05)', border: 'rgba(228,184,101,0.46)', onPrimary: '#2a0a0a' },
    fonts: { heading: YESEVA, script: GREAT, body: LORA },
    heading: { weight: 400, transform: 'none', spacing: '0.01em', style: 'normal' },
    background: 'radial-gradient(90% 62% at 50% -6%, #86162d 0%, #420b17 48%, #130306 100%)',
    card: 'outline',
    glyph: '❦',
    particleColors: ['#e4b865', '#ff9d8f', '#ffd9a8'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'rose-gold-noir',
    name: 'Rose Gold Noir',
    tagline: 'Plum black & rose gold',
    description: 'Fashion-magazine elegance: deep plum, glowing rose-gold foil and soft glass.',
    mode: 'dark',
    colors: { bg: '#130910', bg2: '#33182a', text: '#fcefea', muted: '#cfa9a4', primary: '#ecb9a3', accent: '#f6d6c9', surface: 'rgba(255,224,214,0.055)', border: 'rgba(236,185,163,0.4)', onPrimary: '#2b0f14' },
    fonts: { heading: BODONI, script: GREAT, body: JOST },
    heading: { weight: 500, transform: 'none', spacing: '0.01em', style: 'italic' },
    background: 'radial-gradient(75% 55% at 50% -8%, #6a2f45 0%, #301528 46%, #0f060c 100%)',
    card: 'glass',
    glyph: '✿',
    particleColors: ['#ecb9a3', '#f6d6c9', '#ffffff', '#e08fa4'],
    effects: { fireworks: true, particles: true, stars: false, confetti: true, typing: true },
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
    id: 'champagne-toast',
    name: 'Champagne Toast',
    tagline: 'Ivory, gold & rising bubbles',
    description: 'Light, airy luxury: warm ivory, fine gold lettering and sparkling bubbles.',
    mode: 'light',
    colors: { bg: '#fffaf0', bg2: '#f3e2b4', text: '#38270f', muted: '#7a6641', primary: '#8a6417', accent: '#7d5b12', surface: 'rgba(255,255,255,0.78)', border: 'rgba(138,100,23,0.36)', onPrimary: '#ffffff' },
    fonts: { heading: ITALIANA, script: GREAT, body: JOST },
    heading: { weight: 400, transform: 'uppercase', spacing: '0.1em', style: 'normal' },
    background: 'radial-gradient(60% 38% at 50% 0%, #ffffff 0%, rgba(255,255,255,0) 70%), linear-gradient(180deg, #fffaf0 0%, #f8ebc6 62%, #efd99c 130%)',
    card: 'soft',
    glyph: '○',
    particleColors: ['#c9a14a', '#e6c77a', '#8a6417'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
  },
  {
    id: 'retro-synthwave',
    name: 'Retro Synthwave',
    tagline: '80s sunset, grid & chrome',
    description: 'A giant neon sun over a glowing grid horizon: loud, nostalgic and fun.',
    mode: 'dark',
    colors: { bg: '#12002e', bg2: '#ff3d9a', text: '#fff1fb', muted: '#e9b9ff', primary: '#ffe04d', accent: '#25e8ff', surface: 'rgba(18,0,46,0.55)', border: 'rgba(255,79,176,0.6)', onPrimary: '#2a0033' },
    fonts: { heading: RIGHTEOUS, script: PACIFICO, body: POPPINS },
    heading: { weight: 400, transform: 'uppercase', spacing: '0.05em', style: 'normal' },
    background:
      'repeating-linear-gradient(90deg, transparent 0 41px, rgba(37,232,255,0.2) 41px 42px) 0 100% / 100% 20% no-repeat, repeating-linear-gradient(0deg, transparent 0 17px, rgba(37,232,255,0.2) 17px 18px) 0 100% / 100% 20% no-repeat, radial-gradient(46% 19% at 50% 100%, rgba(255,224,77,0.95) 0%, rgba(255,138,61,0.85) 36%, rgba(255,61,154,0.55) 66%, transparent 78%), linear-gradient(180deg, #12002e 0%, #2b0a5e 46%, #7b1fa2 74%, #ff3d9a 118%)',
    card: 'glass',
    glyph: '✶',
    particleColors: ['#ffe04d', '#ff4fb0', '#25e8ff', '#ff8a3d'],
    effects: { fireworks: true, particles: true, stars: true, confetti: true, typing: true },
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
    id: 'arctic-frost',
    name: 'Arctic Frost',
    tagline: 'Crisp ice blue & clean white',
    description: 'A bright winter morning: frosted glass, fine type and drifting snow.',
    mode: 'light',
    colors: { bg: '#f3faff', bg2: '#c4e2f5', text: '#0e2840', muted: '#4a6985', primary: '#1f5fae', accent: '#17699f', surface: 'rgba(255,255,255,0.66)', border: 'rgba(31,95,174,0.24)', onPrimary: '#ffffff' },
    fonts: { heading: JOST, script: GREAT, body: JOST },
    heading: { weight: 500, transform: 'uppercase', spacing: '0.14em', style: 'normal' },
    background: 'radial-gradient(70% 46% at 20% 0%, #ffffff 0%, rgba(255,255,255,0) 72%), linear-gradient(170deg, #eef8ff 0%, #d5ebf9 55%, #b3d8f0 125%)',
    card: 'glass',
    glyph: '❄',
    particleColors: ['#2b9bd8', '#7cc4ee', '#1f5fae', '#ffffff'],
    effects: { fireworks: false, particles: true, stars: false, confetti: true, typing: true },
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
