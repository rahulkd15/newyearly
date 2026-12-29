/**
 * One source of truth for page metadata. Used in the browser (usePageTitle) and at build time
 * (seo-prerender.ts), so keep this file free of browser APIs and `@/` imports.
 */
export const SITE_URL = 'https://newyearly.vercel.app';
export const SITE_NAME = 'NEWYEARLY';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = 'NEWYEARLY - personalised New Year greeting websites';

export interface PageMeta {
  /** Canonical path. Pages without one are treated as not indexable. */
  path?: string;
  title: string;
  description: string;
}

export const HOME_META = {
  path: '/',
  title: 'NEWYEARLY | New Year 2027 Greeting Website Maker',
  description: 'NEWYEARLY is a New Year 2027 greeting website maker. Pick from 100 themes, add your message and photos, then share by link or QR code. No coding needed.',
};

export const LEGAL_META = {
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | NEWYEARLY',
    description: 'What NEWYEARLY collects, what visitors to a greeting website can see, how your data is used, and how to unpublish or delete it.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service | NEWYEARLY',
    description: 'The terms for creating, publishing and sharing New Year greeting websites with NEWYEARLY.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | NEWYEARLY',
    description: 'Get help with your New Year greeting website, report a bug or send a feature idea to NEWYEARLY on WhatsApp.',
  },
} satisfies Record<string, PageMeta>;

export function demoMeta(theme: { id: string; name: string; description: string }): PageMeta {
  return {
    path: `/demo/${theme.id}`,
    title: `${theme.name} – New Year Greeting Theme | NEWYEARLY`,
    description: `Preview ${theme.name}, a New Year 2027 greeting website theme. ${theme.description}`,
  };
}

/** Generic on purpose: a greeting is private to the people who have its link. */
export const GREETING_META: PageMeta = {
  title: 'You’ve received a New Year greeting 🎉',
  description: 'Someone made a New Year greeting website for you. Tap to open it - no sign-in needed.',
};

/** Signed-in screens, unknown addresses and anything else that must stay out of search results. */
export const APP_META: PageMeta = {
  title: SITE_NAME,
  description: 'Sign in to NEWYEARLY to create and manage your greeting websites.',
};
