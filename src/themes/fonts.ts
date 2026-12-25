import { useInsertionEffect } from 'react';

const requested = new Set<string>();

/** Loads a theme's own Google Fonts once, the first time that theme appears on the page. */
export function useThemeFonts(families: string | undefined) {
  useInsertionEffect(() => {
    if (!families || requested.has(families)) return;
    requested.add(families);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
    document.head.appendChild(link);
  }, [families]);
}
