import type { DesignSettings, EditableProject, PageType, Project, SitePage } from '@/types';

export type Tab = 'pages' | 'content' | 'design' | 'theme' | 'settings';

export interface EditorCtx {
  project: Project;
  uid: string;
  patch: (p: Partial<EditableProject>) => void;
  patchPage: (fn: (p: SitePage) => SitePage) => void;
  patchDesign: (fn: (d: DesignSettings) => DesignSettings) => void;
  setPages: (fn: (pages: SitePage[]) => SitePage[], selectIndex?: number) => void;
  pageIndex: number;
  setPageIndex: (i: number) => void;
  page: SitePage;
  selected: string | null;
  select: (f: string | null) => void;
  goTab: (t: Tab) => void;
}

/** Which content fields each page type exposes in the editor. */
export const FIELDS_BY_TYPE: Record<PageType, string[]> = {
  welcome: ['subheading', 'heading', 'body', 'button'],
  message: ['subheading', 'heading', 'body', 'signature'],
  memories: ['subheading', 'heading', 'body', 'images'],
  wishes: ['subheading', 'heading', 'body', 'items'],
  final: ['subheading', 'heading', 'body', 'signature', 'button'],
  custom: ['subheading', 'heading', 'body', 'items', 'images', 'signature', 'button'],
};

export const FIELD_LABELS: Record<string, string> = {
  heading: 'Heading',
  subheading: 'Subheading',
  body: 'Message',
  signature: 'Sender signature',
  button: 'Button text',
  items: 'Wishes list',
  images: 'Photo gallery',
  recipient: 'Recipient name',
};
