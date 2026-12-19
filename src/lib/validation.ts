import { TRACK_IDS } from '@/lib/music';
import type {
  DesignSettings,
  EditableProject,
  FieldStyle,
  GalleryImage,
  PageContent,
  PageDesign,
  PageType,
  Project,
  PublishedSite,
  Relationship,
  SiteData,
  SitePage,
  TransitionKind,
} from '@/types';
import { RELATIONSHIPS } from '@/types';
import { createPage, defaultDesignSettings, defaultPageDesign, emptyContent, uid } from '@/data/defaults';
import { HEX_RE, THEMES } from '@/data/themes';

/* ---------------------------------------------------------------- helpers */

export function str(v: unknown, max: number, fallback = ''): string {
  return typeof v === 'string' ? v.slice(0, max) : fallback;
}
function bool(v: unknown, fallback: boolean): boolean {
  return typeof v === 'boolean' ? v : fallback;
}
function num(v: unknown, min: number, max: number, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}
function color(v: unknown): string {
  return typeof v === 'string' && HEX_RE.test(v) ? v : '';
}

/** Only http(s) URLs are accepted for images. Characters that could break out of CSS url() are encoded. */
export function safeUrl(v: unknown): string {
  if (typeof v !== 'string') return '';
  const s = v.trim();
  if (!s || s.length > 1500) return '';
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    return u.href.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/'/g, '%27').replace(/"/g, '%22');
  } catch {
    return '';
  }
}

/** Firestore rejects `undefined`; strip it recursively. */
export function clean<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function toMillis(v: unknown): number {
  if (typeof v === 'number') return v;
  if (v && typeof v === 'object' && 'toMillis' in v && typeof (v as { toMillis: unknown }).toMillis === 'function') {
    return (v as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

const PAGE_TYPES: PageType[] = ['welcome', 'message', 'memories', 'wishes', 'final', 'custom'];
const TRANSITIONS: TransitionKind[] = ['slide', 'fade', 'zoom', 'none'];

/* -------------------------------------------------------------- sanitizers */

function sanitizeFieldStyles(raw: unknown): Record<string, FieldStyle> {
  const out: Record<string, FieldStyle> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>).slice(0, 20)) {
    if (!v || typeof v !== 'object' || !/^[a-z]{2,20}$/.test(k)) continue;
    const r = v as Record<string, unknown>;
    const fs: FieldStyle = {};
    if (typeof r.size === 'number') fs.size = num(r.size, 0.6, 2, 1);
    const c = color(r.color);
    if (c) fs.color = c;
    if (Object.keys(fs).length) out[k] = fs;
  }
  return out;
}

export function sanitizeContent(raw: unknown): PageContent {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const base = emptyContent();
  const items = Array.isArray(r.items) ? r.items.map((i) => str(i, 200)).slice(0, 12) : base.items;
  const images: GalleryImage[] = Array.isArray(r.images)
    ? r.images
        .map((i) => {
          const o = (i && typeof i === 'object' ? i : {}) as Record<string, unknown>;
          return { url: safeUrl(o.url), caption: str(o.caption, 80) };
        })
        .filter((i) => i.url)
        .slice(0, 9)
    : [];
  return {
    heading: str(r.heading, 140),
    subheading: str(r.subheading, 160),
    body: str(r.body, 2400),
    buttonText: str(r.buttonText, 40),
    signature: str(r.signature, 120),
    items,
    images,
    nextLabel: str(r.nextLabel, 24),
    prevLabel: str(r.prevLabel, 24),
  };
}

export function sanitizePageDesign(raw: unknown): PageDesign {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const d = defaultPageDesign();
  const bg = r.background;
  return {
    background: bg === 'solid' || bg === 'gradient' || bg === 'image' ? bg : 'theme',
    color: color(r.color) || d.color,
    color2: color(r.color2) || d.color2,
    imageUrl: safeUrl(r.imageUrl),
    overlay: num(r.overlay, 0, 0.85, d.overlay),
    align: r.align === 'left' ? 'left' : 'center',
    fieldStyles: sanitizeFieldStyles(r.fieldStyles),
  };
}

export function sanitizePages(raw: unknown): SitePage[] {
  const list = Array.isArray(raw) ? raw.slice(0, 20) : [];
  const pages = list.map((p, i): SitePage => {
    const r = (p && typeof p === 'object' ? p : {}) as Record<string, unknown>;
    const type = PAGE_TYPES.includes(r.type as PageType) ? (r.type as PageType) : 'custom';
    return {
      id: str(r.id, 40) || uid('p'),
      title: str(r.title, 40) || `Page ${i + 1}`,
      type,
      content: sanitizeContent(r.content),
      design: sanitizePageDesign(r.design),
      order: i,
    };
  });
  pages.sort((a, b) => a.order - b.order);
  return pages.length ? pages : [createPage('welcome')];
}

export function sanitizeDesign(raw: unknown, themeId: string): DesignSettings {
  const base = defaultDesignSettings(themeId);
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, any>;
  const c = r.colors ?? {};
  const a = r.animations ?? {};
  const m = r.music ?? {};
  const n = r.nav ?? {};
  return {
    colors: { primary: color(c.primary), accent: color(c.accent), background: color(c.background), text: color(c.text) },
    headingFont: str(r.headingFont, 20),
    year: /^\d{4}$/.test(str(r.year, 4)) ? str(r.year, 4) : base.year,
    animations: {
      enabled: bool(a.enabled, base.animations.enabled),
      fireworks: bool(a.fireworks, base.animations.fireworks),
      particles: bool(a.particles, base.animations.particles),
      stars: bool(a.stars, base.animations.stars),
      confetti: bool(a.confetti, base.animations.confetti),
      typing: bool(a.typing, base.animations.typing),
      transition: TRANSITIONS.includes(a.transition) ? a.transition : 'slide',
    },
    // sfx: greetings saved before sound effects existed keep behaving as they did (silent) until the owner turns them on
    music: { enabled: bool(m.enabled, false), track: TRACK_IDS.includes(m.track) ? m.track : 'bells', sfx: bool(m.sfx, false) },
    nav: {
      prev: str(n.prev, 24, base.nav.prev) || base.nav.prev,
      next: str(n.next, 24, base.nav.next) || base.nav.next,
      showProgress: bool(n.showProgress, true),
    },
  };
}

function themeIdOf(v: unknown): string {
  return THEMES.some((t) => t.id === v) ? (v as string) : THEMES[0].id;
}

export function parseProject(id: string, data: Record<string, any>): Project {
  const themeId = themeIdOf(data.themeId);
  const rel = RELATIONSHIPS.includes(data.relationship) ? (data.relationship as Relationship) : 'Friend';
  return {
    id,
    ownerId: str(data.ownerId, 128),
    projectName: str(data.projectName, 80, 'Untitled'),
    websiteTitle: str(data.websiteTitle, 120),
    slug: typeof data.slug === 'string' ? data.slug : null,
    recipientName: str(data.recipientName, 60),
    senderName: str(data.senderName, 60),
    relationship: rel,
    description: str(data.description, 400),
    themeId,
    status: data.status === 'published' ? 'published' : 'draft',
    pages: sanitizePages(data.pages),
    designSettings: sanitizeDesign(data.designSettings, themeId),
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
    publishedAt: data.publishedAt ? toMillis(data.publishedAt) : null,
  };
}

export function parsePublished(slug: string, data: Record<string, any>): PublishedSite {
  const themeId = themeIdOf(data.themeId);
  return {
    slug,
    projectId: str(data.projectId, 128),
    websiteTitle: str(data.websiteTitle, 120),
    recipientName: str(data.recipientName, 60),
    senderName: str(data.senderName, 60),
    themeId,
    pages: sanitizePages(data.pages),
    designSettings: sanitizeDesign(data.designSettings, themeId),
    publishedAt: toMillis(data.publishedAt),
  };
}

export function toSite(p: Pick<Project, 'websiteTitle' | 'recipientName' | 'senderName' | 'themeId' | 'pages' | 'designSettings'>): SiteData {
  return {
    websiteTitle: p.websiteTitle,
    recipientName: p.recipientName,
    senderName: p.senderName,
    themeId: p.themeId,
    pages: p.pages,
    designSettings: p.designSettings,
  };
}

/** Normalises the editable part of a project before it is written to Firestore. */
export function sanitizeEditable(p: EditableProject): EditableProject {
  return clean({
    projectName: str(p.projectName, 80).trim() || 'Untitled project',
    websiteTitle: str(p.websiteTitle, 120).trim(),
    recipientName: str(p.recipientName, 60).trim(),
    senderName: str(p.senderName, 60).trim(),
    relationship: RELATIONSHIPS.includes(p.relationship) ? p.relationship : 'Friend',
    description: str(p.description, 400),
    themeId: themeIdOf(p.themeId),
    pages: sanitizePages(p.pages),
    designSettings: sanitizeDesign(p.designSettings, p.themeId),
  });
}

/* ------------------------------------------------------- publish validation */

export function validateForPublish(p: EditableProject): string[] {
  const errors: string[] = [];
  if (!p.websiteTitle.trim()) errors.push('Add a website title.');
  if (!p.recipientName.trim()) errors.push('Add the recipient’s name.');
  if (!p.senderName.trim()) errors.push('Add your name as the sender.');
  if (p.pages.length === 0) errors.push('Your website needs at least one page.');
  p.pages.forEach((pg, i) => {
    const c = pg.content;
    if (!c.heading.trim() && !c.body.trim() && c.items.length === 0 && c.images.length === 0) {
      errors.push(`Page ${i + 1} (“${pg.title}”) is empty - add a heading or some text.`);
    }
  });
  return errors;
}

/* ------------------------------------------------------------------- slugs */

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24)
    .replace(/-+$/g, '');
}

export function makeSlug(name: string): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
  const base = slugify(name) || 'wish';
  return `${base}-${suffix}`;
}
