export type PageType = 'welcome' | 'message' | 'memories' | 'wishes' | 'final' | 'custom';

export const RELATIONSHIPS = ['Friend', 'Best Friend', 'Family', 'Special Person', 'Other'] as const;
export type Relationship = (typeof RELATIONSHIPS)[number];

export interface GalleryImage {
  url: string;
  caption: string;
}

export interface PageContent {
  heading: string;
  subheading: string;
  body: string;
  buttonText: string;
  signature: string;
  items: string[];
  images: GalleryImage[];
  nextLabel: string;
  prevLabel: string;
}

export interface FieldStyle {
  size?: number;
  color?: string;
}

export type BackgroundKind = 'theme' | 'solid' | 'gradient' | 'image';

export interface PageDesign {
  background: BackgroundKind;
  color: string;
  color2: string;
  imageUrl: string;
  overlay: number;
  align: 'center' | 'left';
  fieldStyles: Record<string, FieldStyle>;
}

export interface SitePage {
  id: string;
  title: string;
  type: PageType;
  content: PageContent;
  design: PageDesign;
  order: number;
}

export type TransitionKind = 'slide' | 'fade' | 'zoom' | 'none';

export interface DesignSettings {
  colors: { primary: string; accent: string; background: string; text: string };
  headingFont: string;
  year: string;
  animations: {
    enabled: boolean;
    fireworks: boolean;
    particles: boolean;
    stars: boolean;
    confetti: boolean;
    typing: boolean;
    transition: TransitionKind;
  };
  /** enabled = background music; sfx = sound effects (fireworks bangs, confetti pops, page whoosh). Both only play after the visitor taps the sound button. */
  music: { enabled: boolean; track: string; sfx: boolean };
  nav: { prev: string; next: string; showProgress: boolean };
}

export type ProjectStatus = 'draft' | 'published';

export interface Project {
  id: string;
  ownerId: string;
  projectName: string;
  websiteTitle: string;
  slug: string | null;
  recipientName: string;
  senderName: string;
  relationship: Relationship;
  description: string;
  themeId: string;
  status: ProjectStatus;
  pages: SitePage[];
  designSettings: DesignSettings;
  createdAt: number;
  updatedAt: number;
  publishedAt: number | null;
}

/** Everything the greeting renderer needs. Contains no private data. */
export interface SiteData {
  websiteTitle: string;
  recipientName: string;
  senderName: string;
  themeId: string;
  pages: SitePage[];
  designSettings: DesignSettings;
}

export interface PublishedSite extends SiteData {
  slug: string;
  projectId: string;
  publishedAt: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  createdAt: number;
  updatedAt: number;
  lastLoginAt: number;
}

/** The fields of a project that the owner can edit (saved by autosave). */
export type EditableProject = Pick<
  Project,
  | 'projectName'
  | 'websiteTitle'
  | 'recipientName'
  | 'senderName'
  | 'relationship'
  | 'description'
  | 'themeId'
  | 'pages'
  | 'designSettings'
>;
