import type { DesignSettings, PageContent, PageDesign, PageType, Relationship, SitePage } from '@/types';
import { getTheme } from './themes';

export const YEAR = '2027';

export function uid(prefix = ''): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return prefix + Array.from(bytes, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 12);
}

export const PAGE_TYPE_META: Record<PageType, { label: string; hint: string }> = {
  welcome: { label: 'Welcome', hint: 'Animated introduction with an "open" button' },
  message: { label: 'Special Message', hint: 'A heartfelt personal note' },
  memories: { label: 'Memories', hint: 'Appreciation text with an optional photo gallery' },
  wishes: { label: 'Wishes & Dreams', hint: 'A list of wishes for the year ahead' },
  final: { label: 'Final Surprise', hint: 'Celebration finale with your signature' },
  custom: { label: 'Blank page', hint: 'Heading, text, wishes and photos - your call' },
};

export function emptyContent(): PageContent {
  return { heading: '', subheading: '', body: '', buttonText: '', signature: '', items: [], images: [], nextLabel: '', prevLabel: '' };
}

export function defaultPageDesign(): PageDesign {
  return { background: 'theme', color: '#1e1b4b', color2: '#4338ca', imageUrl: '', overlay: 0.45, align: 'center', fieldStyles: {} };
}

export function defaultDesignSettings(themeId: string): DesignSettings {
  const t = getTheme(themeId);
  return {
    colors: { primary: '', accent: '', background: '', text: '' },
    headingFont: '',
    year: YEAR,
    animations: {
      enabled: true,
      fireworks: t.effects.fireworks,
      particles: t.effects.particles,
      stars: t.effects.stars,
      confetti: t.effects.confetti,
      typing: t.effects.typing,
      transition: 'slide',
    },
    music: { enabled: false, track: 'bells', sfx: true },
    nav: { prev: 'Previous', next: 'Next', showProgress: true },
  };
}

interface Tone {
  sign: string;
  description: string;
  message: string;
  memories: string;
  wishes: string[];
  close: string;
}

const TONES: Record<Relationship, Tone> = {
  Friend: {
    sign: 'Your friend',
    description: 'A little surprise to say thank you for being such a great friend this year.',
    message:
      'Thank you for the laughs, the honest advice and for always showing up. Friends like you make every year better than the last.\n\nI hope this new year brings you everything you have been working so hard for.',
    memories:
      'From random conversations to unforgettable plans, this year gave us moments I will keep smiling about.\n\nThank you for being part of them - I am looking forward to making many more.',
    wishes: ['Good health and a calm, happy mind', 'Success in everything you set your heart on', 'More laughter than you can count', 'Adventures that turn into great stories', 'Peace, joy and people who appreciate you'],
    close: 'Here is to new beginnings, big dreams and a year that treats you the way you deserve.',
  },
  'Best Friend': {
    sign: 'Your best friend',
    description: 'To my best friend - the new year is better because you are in it.',
    message:
      'You know me better than anyone, and somehow you still choose to hang out with me. That means the world.\n\nThank you for every late-night talk, every inside joke and every time you had my back.',
    memories:
      'Some of my favourite memories are the ones we never planned - the spontaneous trips, the silly photos, the hours we spent doing absolutely nothing together.\n\nI would not trade a single one.',
    wishes: ['Every goal you have secretly set for yourself', 'Health, happiness and plenty of rest', 'A year full of spontaneous plans with me', 'Love that makes you feel completely seen', 'The confidence to chase the big dreams'],
    close: 'No matter what the year brings, I will be right here - cheering the loudest. I love you, always.',
  },
  Family: {
    sign: 'With love',
    description: 'A New Year wish from my heart to the people who mean the most to me.',
    message:
      'Family is where every good thing begins. Thank you for your love, your patience and the way you always make home feel like home.\n\nI am so grateful for you.',
    memories:
      'The family dinners, the festivals, the stories everyone tells again and again - these are the memories I hold closest.\n\nThank you for every one of them.',
    wishes: ['Good health for everyone we love', 'Time together, around the same table', 'Peace and prosperity at home', 'Many more celebrations and reunions', 'Blessings in every step you take'],
    close: 'May this year fill our home with warmth, laughter and love. Happy New Year to the best family in the world.',
  },
  'Special Person': {
    sign: 'Yours always',
    description: 'A new year, a new chapter - and I am so glad you are in mine.',
    message:
      'Since you came into my life, even ordinary days feel special. Thank you for your kindness, your smile and the way you make me feel.\n\nThis message is small, but what I feel is not.',
    memories:
      'I think about the little moments often - the way we laughed, the quiet conversations, the days I did not want to end.\n\nThank you for every one of them.',
    wishes: ['A year as beautiful as your smile', 'Dreams that come true, one by one', 'Moments that take your breath away', 'Health, success and endless happiness', 'More days together, if you will have me'],
    close: 'I cannot wait to see what this year holds for us. Happy New Year, from the bottom of my heart.',
  },
  Other: {
    sign: 'Warm wishes',
    description: 'Wishing you a bright, beautiful and successful new year.',
    message:
      'As the year comes to an end, I wanted to take a moment to say thank you and to wish you the very best for what lies ahead.\n\nMay the coming year bring you joy and good fortune.',
    memories:
      'Looking back, there is a lot to be thankful for - good people, good moments and the lessons that made us stronger.\n\nThank you for being part of the journey.',
    wishes: ['Good health and peace of mind', 'Success in your work and your goals', 'Joy in the little everyday things', 'Strong, honest relationships', 'A year full of pleasant surprises'],
    close: 'Wishing you a wonderful start and a year filled with happiness and success.',
  },
};

export function defaultDescription(rel: Relationship): string {
  return TONES[rel].description;
}

export function isDefaultDescription(text: string): boolean {
  return Object.values(TONES).some((t) => t.description === text);
}

export function createPage(type: PageType, relationship: Relationship = 'Friend', description = ''): SitePage {
  const tone = TONES[relationship];
  const content = emptyContent();
  const title = PAGE_TYPE_META[type].label;
  switch (type) {
    case 'welcome':
      Object.assign(content, {
        subheading: 'A little surprise made just for you',
        heading: 'Happy New Year {{year}}',
        body: description || tone.description,
        buttonText: 'Open Your Surprise',
      });
      break;
    case 'message':
      Object.assign(content, {
        subheading: 'Before the year begins',
        heading: 'A Message From My Heart',
        body: tone.message,
        signature: `${tone.sign},\n{{sender}}`,
      });
      break;
    case 'memories':
      Object.assign(content, {
        subheading: 'Thank you for everything',
        heading: 'Moments I Will Always Treasure',
        body: tone.memories,
      });
      break;
    case 'wishes':
      Object.assign(content, {
        subheading: 'Looking ahead',
        heading: 'My Wishes For You In {{year}}',
        body: '',
        items: [...tone.wishes],
      });
      break;
    case 'final':
      Object.assign(content, {
        subheading: 'Here is to a beautiful year ahead',
        heading: 'Happy New Year {{year}}, {{recipient}}!',
        body: tone.close,
        signature: `${tone.sign},\n{{sender}}`,
        buttonText: 'Celebrate Again',
      });
      break;
    case 'custom':
      Object.assign(content, {
        subheading: 'One more thing',
        heading: 'A Few More Words',
        body: 'Write something special here.',
      });
      break;
  }
  return { id: uid('p'), title, type, content, design: defaultPageDesign(), order: 0 };
}

export const PAGE_COUNT_PRESETS: Record<number, PageType[]> = {
  2: ['welcome', 'final'],
  3: ['welcome', 'message', 'final'],
  4: ['welcome', 'message', 'wishes', 'final'],
  5: ['welcome', 'message', 'memories', 'wishes', 'final'],
};

export function buildDefaultPages(relationship: Relationship, description: string, count: number): SitePage[] {
  const types = PAGE_COUNT_PRESETS[count] ?? PAGE_COUNT_PRESETS[5];
  return types.map((t, i) => ({ ...createPage(t, relationship, description), order: i }));
}

/** Replaces {{recipient}}, {{sender}}, {{year}} so text follows the saved project data. */
export function fillTokens(text: string, ctx: { recipient: string; sender: string; year: string }): string {
  return text
    .replace(/\{\{\s*recipient\s*\}\}/gi, ctx.recipient)
    .replace(/\{\{\s*sender\s*\}\}/gi, ctx.sender)
    .replace(/\{\{\s*year\s*\}\}/gi, ctx.year);
}
