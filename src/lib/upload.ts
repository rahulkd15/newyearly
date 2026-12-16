import { deleteObject, listAll, ref } from 'firebase/storage';
import { auth, storage } from './firebase';

const MAX_INPUT_BYTES = 12 * 1024 * 1024;
const MAX_SIDE = 1600;
/** Must stay in step with MAX_IMAGE_BYTES in api/upload-image.ts. */
const MAX_UPLOAD_BYTES = 4_000_000;
const UPLOAD_ENDPOINT = '/api/upload-image';
const UPLOAD_TIMEOUT_MS = 60_000;

/** Resizes + compresses an image in the browser so uploads stay small and fast on mobile networks. */
async function compress(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new Error('That file could not be read as an image.');
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Image processing is not supported in this browser.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.82));
  if (!blob) throw new Error('Image compression failed.');
  return blob;
}

/** Firebase ID token proving the user is signed in. The server checks it before talking to ImgBB. */
async function getIdToken(): Promise<string> {
  const user = auth?.currentUser;
  if (!user) throw new Error('Please sign in again to upload images.');
  try {
    return await user.getIdToken();
  } catch {
    throw new Error('Your session could not be verified. Please sign in again.');
  }
}

function messageForStatus(status: number): string {
  if (status === 401 || status === 403) return 'Please sign in again to upload images.';
  if (status === 413) return 'That image is too large. Please choose a smaller one.';
  if (status === 404) return 'Image uploading is not available right now. Please try again later.';
  if (status === 429) return 'Too many uploads - please wait a moment and try again.';
  if (status >= 500) return 'The upload failed on the server. Please try again.';
  return `Upload failed (error ${status}). Please try again.`;
}

/**
 * Uploads an image via our secure backend (/api/upload-image), which stores it on ImgBB,
 * and resolves with the direct image URL. The URL is what gets saved in the project.
 * (ownerId / projectId are kept so existing callers keep working.)
 */
export async function uploadProjectImage(_ownerId: string, _projectId: string, file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file (JPG, PNG, WebP).');
  if (file.size > MAX_INPUT_BYTES) throw new Error('That image is larger than 12 MB. Please pick a smaller one.');
  const blob = await compress(file);
  if (blob.size > MAX_UPLOAD_BYTES) throw new Error('That image is still too large after resizing. Please choose a smaller one.');
  const token = await getIdToken();

  const body = new FormData();
  body.append('image', blob, 'greeting.jpg');

  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), UPLOAD_TIMEOUT_MS);
  let res: Response;
  try {
    res = await fetch(UPLOAD_ENDPOINT, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body, signal: ctrl.signal });
  } catch (e) {
    if ((e as { name?: string })?.name === 'AbortError') throw new Error('The upload timed out. Check your connection or try a smaller image.');
    throw new Error('Network problem - please check your connection and try again.');
  } finally {
    window.clearTimeout(timer);
  }

  let data: { url?: unknown; error?: unknown } | null = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) throw new Error(typeof data?.error === 'string' && data.error ? data.error : messageForStatus(res.status));

  const url = typeof data?.url === 'string' ? data.url : '';
  if (!/^https:\/\//i.test(url)) throw new Error('Image uploading is not available right now. Please try again later.');
  return url;
}

async function deleteFolder(path: string) {
  const res = await listAll(ref(storage, path));
  await Promise.all(res.items.map((i) => deleteObject(i)));
  await Promise.all(res.prefixes.map((p) => deleteFolder(p.fullPath)));
}

/** Best-effort cleanup - never blocks the user if Storage is not enabled. */
export async function deleteProjectFiles(ownerId: string, projectId: string) {
  try {
    await deleteFolder(`users/${ownerId}/projects/${projectId}`);
  } catch {
    /* ignore */
  }
}

export async function deleteUserFiles(ownerId: string) {
  try {
    await deleteFolder(`users/${ownerId}`);
  } catch {
    /* ignore */
  }
}
