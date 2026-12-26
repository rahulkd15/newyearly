/**
 * POST /api/upload-image
 *
 * Receives one image (multipart/form-data, field name "image"), uploads it to ImgBB
 * and returns the DIRECT image link:   { "url": "https://i.ibb.co/…/photo.jpg" }
 *
 * - The ImgBB key is read from the server-side environment variable IMGBB_API_KEY.
 *   It is never sent to the browser and never included in any response or log.
 * - Only signed-in NEWYEARLY users (valid Firebase ID token) can upload, so strangers
 *   cannot use your ImgBB account as free image hosting.
 * - Plain Node (req, res) handler: no extra npm packages needed.
 *
 * NOTE: images hosted on ImgBB are reachable by anyone who has the link. They are not private.
 */
import { createPublicKey, verify } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

/* ------------------------------------------------------------------ settings */

const IMGBB_ENDPOINT = 'https://api.imgbb.com/1/upload';
const CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

/** Largest image accepted (bytes). The browser already shrinks photos to ~1600px JPEG, so this is generous. */
const MAX_IMAGE_BYTES = 4_000_000;
/** Largest whole request accepted (image + multipart overhead). Vercel itself rejects bodies above ~4.5 MB. */
const MAX_REQUEST_BYTES = 4_300_000;
const IMGBB_TIMEOUT_MS = 20_000;

/** Your Firebase project id (public value). Override with FIREBASE_PROJECT_ID if it ever changes. */
const DEFAULT_FIREBASE_PROJECT_ID = 'new-yearly';

/** Per-user upload limit. Kept in memory, so it applies to each running server instance. */
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 10 * 60_000;
const recentUploads = new Map<string, number[]>();

/* ------------------------------------------------------------------- helpers */

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function send(res: ServerResponse, status: number, body: Record<string, unknown>): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(body));
}

function header(req: IncomingMessage, name: string): string {
  const v = req.headers[name];
  return (Array.isArray(v) ? v[0] : v) ?? '';
}

/** Reads the request body, refusing anything bigger than `limit` bytes. */
async function readBody(req: IncomingMessage, limit: number): Promise<Buffer> {
  const declared = Number(header(req, 'content-length'));
  if (Number.isFinite(declared) && declared > limit) throw new HttpError(413, 'That image is too large. Please choose a smaller one.');

  const chunks: Buffer[] = [];
  let total = 0;
  let tooBig = false;
  // Keep draining (without storing) when too big, so the client reliably receives our error message.
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : (chunk as Buffer);
    total += buf.length;
    if (total > limit) {
      tooBig = true;
      chunks.length = 0;
      if (total > limit * 3) break;
      continue;
    }
    if (!tooBig) chunks.push(buf);
  }
  if (tooBig) throw new HttpError(413, 'That image is too large. Please choose a smaller one.');
  return Buffer.concat(chunks);
}

/** Works out the real image type from the file's first bytes (the browser-supplied type is not trusted). */
function sniffImage(b: Buffer): { mime: string; ext: string } | null {
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' };
  if (b.length >= 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { mime: 'image/png', ext: 'png' };
  if (b.length >= 6) {
    const sig = b.toString('latin1', 0, 6);
    if (sig === 'GIF87a' || sig === 'GIF89a') return { mime: 'image/gif', ext: 'gif' };
  }
  if (b.length >= 12 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return { mime: 'image/webp', ext: 'webp' };
  if (b.length >= 26 && b[0] === 0x42 && b[1] === 0x4d) return { mime: 'image/bmp', ext: 'bmp' };
  return null;
}

/* ------------------------------------------------- Firebase sign-in checking */

interface CertCache {
  certs: Record<string, string>;
  expires: number;
}
let certCache: CertCache | null = null;

async function fetchCerts(force: boolean): Promise<Record<string, string>> {
  if (!force && certCache && certCache.expires > Date.now()) return certCache.certs;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch(CERTS_URL, { signal: ctrl.signal });
    if (!r.ok) throw new Error('cert fetch failed');
    const certs = (await r.json()) as Record<string, string>;
    const m = /max-age=(\d+)/.exec(r.headers.get('cache-control') ?? '');
    const ttl = Math.min(m ? Number(m[1]) * 1000 : 3_600_000, 6 * 3_600_000);
    certCache = { certs, expires: Date.now() + ttl };
    return certs;
  } finally {
    clearTimeout(timer);
  }
}

function decodePart(part: string): Record<string, unknown> {
  const v: unknown = JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));
  if (!v || typeof v !== 'object') throw new Error('bad token part');
  return v as Record<string, unknown>;
}

/** Verifies a Firebase ID token (RS256) and returns the user's uid. Throws HttpError 401/503. */
async function verifyFirebaseToken(token: string, projectId: string): Promise<string> {
  const unauthorized = new HttpError(401, 'Please sign in again to upload images.');
  const parts = token.split('.');
  if (parts.length !== 3) throw unauthorized;

  let head: Record<string, unknown>;
  let claims: Record<string, unknown>;
  try {
    head = decodePart(parts[0]);
    claims = decodePart(parts[1]);
  } catch {
    throw unauthorized;
  }
  if (head.alg !== 'RS256' || typeof head.kid !== 'string') throw unauthorized;

  let certs: Record<string, string>;
  try {
    certs = await fetchCerts(false);
    if (!certs[head.kid]) certs = await fetchCerts(true); // Google rotates keys: refresh once
  } catch {
    throw new HttpError(503, 'Could not verify your sign-in right now. Please try again.');
  }
  const pem = certs[head.kid];
  if (!pem) throw unauthorized;

  let signatureOk = false;
  try {
    signatureOk = verify('RSA-SHA256', Buffer.from(`${parts[0]}.${parts[1]}`), createPublicKey(pem), Buffer.from(parts[2], 'base64url'));
  } catch {
    signatureOk = false;
  }
  if (!signatureOk) throw unauthorized;

  const now = Math.floor(Date.now() / 1000);
  const exp = claims.exp;
  const iat = claims.iat;
  if (typeof exp !== 'number' || exp <= now) throw new HttpError(401, 'Your session has expired. Please sign in again.');
  if (typeof iat !== 'number' || iat > now + 300) throw unauthorized;
  if (claims.aud !== projectId || claims.iss !== `https://securetoken.google.com/${projectId}`) throw unauthorized;
  if (typeof claims.sub !== 'string' || !claims.sub) throw unauthorized;
  return claims.sub;
}

/* ------------------------------------------------------------ ImgBB upload */

async function uploadToImgBB(apiKey: string, bytes: Buffer, mime: string, ext: string): Promise<string> {
  const form = new FormData();
  form.append('image', new Blob([new Uint8Array(bytes)], { type: mime }), `greeting.${ext}`);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), IMGBB_TIMEOUT_MS);
  let r: Response;
  try {
    // The key travels server -> ImgBB only. It is never logged or returned.
    r = await fetch(`${IMGBB_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, { method: 'POST', body: form, signal: ctrl.signal });
  } catch (e) {
    const aborted = (e as { name?: string })?.name === 'AbortError';
    console.error('[upload-image] ImgBB request failed:', aborted ? 'timeout' : 'network error');
    throw aborted
      ? new HttpError(504, 'The image host took too long to respond. Please try again.')
      : new HttpError(502, 'Could not reach the image host. Please try again.');
  } finally {
    clearTimeout(timer);
  }

  let json: unknown = null;
  try {
    json = await r.json();
  } catch {
    json = null;
  }
  const body = (json && typeof json === 'object' ? json : {}) as { success?: unknown; data?: { url?: unknown }; error?: { message?: unknown } };

  if (!r.ok || body.success !== true) {
    // Log the reason (e.g. "Invalid API v1 key") for the site owner, but never show it to visitors.
    const reason = typeof body.error?.message === 'string' ? body.error.message : `HTTP ${r.status}`;
    console.error('[upload-image] ImgBB rejected the upload:', reason);
    if (r.status === 429) throw new HttpError(429, 'The image host is busy. Please wait a moment and try again.');
    throw new HttpError(502, 'The image host could not accept this image. Please try again later.');
  }

  const url = body.data?.url; // direct image link (NOT data.url_viewer)
  if (typeof url !== 'string' || !/^https:\/\//i.test(url)) {
    console.error('[upload-image] ImgBB response did not contain a direct image URL');
    throw new HttpError(502, 'The image host returned an unexpected response. Please try again.');
  }
  return url;
}

function checkRateLimit(uid: string): void {
  const now = Date.now();
  const recent = (recentUploads.get(uid) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) throw new HttpError(429, 'Too many uploads. Please wait a few minutes and try again.');
  recent.push(now);
  recentUploads.set(uid, recent);
}

/* ------------------------------------------------------------------ handler */

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      throw new HttpError(405, 'Method not allowed.');
    }

    const apiKey = (process.env.IMGBB_API_KEY ?? '').trim();
    if (!apiKey) {
      console.error('[upload-image] IMGBB_API_KEY is not set in the Vercel environment variables.');
      throw new HttpError(500, 'Image uploading is not set up on the server yet.');
    }

    const auth = header(req, 'authorization');
    const token = /^Bearer\s+(.+)$/i.exec(auth)?.[1]?.trim();
    if (!token) throw new HttpError(401, 'Please sign in again to upload images.');
    const projectId = (process.env.FIREBASE_PROJECT_ID ?? '').trim() || DEFAULT_FIREBASE_PROJECT_ID;
    const userId = await verifyFirebaseToken(token, projectId);
    checkRateLimit(userId);

    const contentType = header(req, 'content-type');
    if (!/^multipart\/form-data;/i.test(contentType)) throw new HttpError(415, 'Please upload the image as a file.');

    const raw = await readBody(req, MAX_REQUEST_BYTES);

    let entry: FormDataEntryValue | null;
    try {
      const form = await new Response(new Uint8Array(raw), { headers: { 'content-type': contentType } }).formData();
      entry = form.get('image');
    } catch {
      throw new HttpError(400, 'The upload could not be read. Please try again.');
    }
    if (!entry || typeof entry === 'string') throw new HttpError(400, 'No image was received. Please choose an image.');

    const bytes = Buffer.from(await entry.arrayBuffer());
    if (bytes.length === 0) throw new HttpError(400, 'That image file is empty.');
    if (bytes.length > MAX_IMAGE_BYTES) throw new HttpError(413, 'That image is too large. Please choose a smaller one.');

    const kind = sniffImage(bytes);
    if (!kind) throw new HttpError(415, 'Unsupported file. Please use a JPG, PNG, WebP, GIF or BMP image.');

    const url = await uploadToImgBB(apiKey, bytes, kind.mime, kind.ext);
    send(res, 200, { url });
  } catch (e) {
    if (e instanceof HttpError) {
      send(res, e.status, { error: e.message });
      return;
    }
    console.error('[upload-image] Unexpected error:', (e as { name?: string })?.name ?? 'unknown');
    send(res, 500, { error: 'Something went wrong while uploading. Please try again.' });
  }
}
