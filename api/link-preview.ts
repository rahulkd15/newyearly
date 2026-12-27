/**
 * Link preview for /w/:slug, served ONLY to chat and social preview bots (see vercel.json).
 * People and search engines get the normal app. Shares nothing but the website title the creator typed:
 * no name fields, messages or photos. Read-only, using the same public `get` the Firestore rules allow.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';

const SITE_URL = 'https://newyearly.vercel.app';
const DEFAULT_TITLE = 'You’ve received a New Year greeting 🎉';
const DESCRIPTION = 'Someone made a New Year greeting website for you. Tap to open it - no sign-in needed.';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function greetingTitle(slug: string): Promise<string | null> {
  const project = process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || 'new-yearly';
  const url = new URL(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/published/${slug}`);
  for (const field of ['websiteTitle', 'deleted', 'unpublished']) url.searchParams.append('mask.fieldPaths', field);
  if (process.env.VITE_FIREBASE_API_KEY) url.searchParams.set('key', process.env.VITE_FIREBASE_API_KEY);
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return null;
    const { fields } = (await res.json()) as { fields?: Record<string, { stringValue?: string; booleanValue?: boolean }> };
    if (!fields || fields.deleted?.booleanValue || fields.unpublished?.booleanValue) return null;
    return fields.websiteTitle?.stringValue?.trim().slice(0, 120) || null;
  } catch {
    return null; // slow or unreachable: the generic preview is fine
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const requested = new URL(req.url ?? '/', SITE_URL);
  const raw = requested.searchParams.get('slug') ?? requested.pathname.split('/').pop() ?? '';
  const slug = /^[a-z0-9-]{3,48}$/.test(raw.toLowerCase()) ? raw.toLowerCase() : '';
  const title = esc((slug && (await greetingTitle(slug))) || DEFAULT_TITLE);
  const link = slug ? `${SITE_URL}/w/${slug}` : SITE_URL;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // Never cached: the same address serves the real website to people.
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'User-Agent');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.end(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="${esc(DESCRIPTION)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NEWYEARLY">
<meta property="og:url" content="${link}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(DESCRIPTION)}">
<meta property="og:image" content="${SITE_URL}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head>
<body><a href="${link}">Open your greeting</a></body>
</html>`);
}
