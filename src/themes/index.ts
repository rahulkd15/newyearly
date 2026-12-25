import { useEffect, useState } from 'react';
import type { Skin } from './types';

/**
 * Theme id → its layout and artwork. Each one is a separate download, so a greeting only ever loads its own theme,
 * no matter how many exist. Themes that are not listed use the classic layout.
 */
const LOADERS: Record<string, () => Promise<{ default: Skin }>> = {
  airmail: () => import('./airmail'),
  'balloon-ride': () => import('./balloon-ride'),
  'bento-box': () => import('./bento-box'),
  'block-print': () => import('./block-print'),
  'boarding-pass': () => import('./boarding-pass'),
  'boba-time': () => import('./boba-time'),
  'cactus-club': () => import('./cactus-club'),
  'chai-time': () => import('./chai-time'),
  'chat-story': () => import('./chat-story'),
  'cherry-blossom': () => import('./cherry-blossom'),
  'comic-book': () => import('./comic-book'),
  'cricket-fever': () => import('./cricket-fever'),
  'dino-buddies': () => import('./dino-buddies'),
  'doodle-notebook': () => import('./doodle-notebook'),
  'duck-pond': () => import('./duck-pond'),
  'front-page': () => import('./front-page'),
  'fun-fair': () => import('./fun-fair'),
  'gift-wrap': () => import('./gift-wrap'),
  'honey-bees': () => import('./honey-bees'),
  'kite-festival': () => import('./kite-festival'),
  'kitty-yarn': () => import('./kitty-yarn'),
  'little-ocean': () => import('./little-ocean'),
  'ludo-night': () => import('./ludo-night'),
  'mochi-pals': () => import('./mochi-pals'),
  'movie-night': () => import('./movie-night'),
  'neo-brutal': () => import('./neo-brutal'),
  origami: () => import('./origami'),
  'panda-grove': () => import('./panda-grove'),
  'paper-sunrise': () => import('./paper-sunrise'),
  'penguin-party': () => import('./penguin-party'),
  'pixel-quest': () => import('./pixel-quest'),
  rangoli: () => import('./rangoli'),
  'retro-desktop': () => import('./retro-desktop'),
  'sage-garden': () => import('./sage-garden'),
  'soft-clay': () => import('./soft-clay'),
  'strawberry-milk': () => import('./strawberry-milk'),
  'swiss-grid': () => import('./swiss-grid'),
  'tiny-planets': () => import('./tiny-planets'),
  'toy-train': () => import('./toy-train'),
  'truck-art': () => import('./truck-art'),
  'vinyl-record': () => import('./vinyl-record'),
};

const loaded = new Map<string, Skin>();
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export const hasSkin = (id: string) => id in LOADERS;

async function load(id: string) {
  let skin: Skin = {}; // if it really cannot be loaded, the text is still shown in the theme's colours and fonts
  for (const delay of [0, 1200, 3000]) {
    await wait(delay);
    try {
      skin = (await LOADERS[id]()).default;
      break;
    } catch {
      /* weak connection: try again */
    }
  }
  loaded.set(id, skin);
}

/** Downloads a theme in the background, so it can be shown without a pause later. */
export function preloadSkin(id: string) {
  if (hasSkin(id) && !loaded.has(id)) void load(id);
}

/** The skin of a theme, `null` for classic themes, `undefined` while it is still loading. */
export function useSkin(id: string): Skin | null | undefined {
  const [, refresh] = useState(0);
  useEffect(() => {
    if (!hasSkin(id) || loaded.has(id)) return;
    let active = true;
    void load(id).then(() => active && refresh((n) => n + 1));
    return () => {
      active = false;
    };
  }, [id]);
  return hasSkin(id) ? loaded.get(id) : null;
}
