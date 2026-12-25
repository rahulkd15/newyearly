import type { ComponentType, ReactNode } from 'react';
import type { PageType } from '@/types';

/** What a theme's artwork can react to. */
export interface SkinProps {
  /** position of the current page, starting at 0 */
  index: number;
  total: number;
  type: PageType;
  year: string;
  recipient: string;
  sender: string;
  /** the website title */
  title: string;
  /** animations are switched on */
  motion: boolean;
  /** the owner chose their own background for this page or website */
  customBg: boolean;
}

/** Everything that makes a theme more than colours and fonts. Text styles live in the CSS file next to the skin. */
export interface Skin {
  /** Use the ready-made page layout from kit.css, which the theme tunes with --k-… variables. */
  kit?: boolean;
  /** Artwork behind the content. Stays mounted while pages change, so it can move from one page to the next. */
  Scene?: ComponentType<SkinProps>;
  /** Artwork in front of the content (never clickable). Also stays mounted. */
  Chrome?: ComponentType<SkinProps>;
  /** Wraps the content of each page: a ticket, a window, a sheet of paper… */
  Frame?: ComponentType<SkinProps & { children: ReactNode }>;
  /** Takes the place of the small divider under the headline. Leave out for no divider. */
  Ornament?: ComponentType<SkinProps>;
}
