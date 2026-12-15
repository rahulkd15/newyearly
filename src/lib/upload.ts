import { deleteObject, getDownloadURL, listAll, ref, uploadBytes } from 'firebase/storage';
import { storage } from './firebase';

const MAX_INPUT_BYTES = 12 * 1024 * 1024;
const MAX_SIDE = 1600;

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

export async function uploadProjectImage(ownerId: string, projectId: string, file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file (JPG, PNG, WebP).');
  if (file.size > MAX_INPUT_BYTES) throw new Error('That image is larger than 12 MB. Please pick a smaller one.');
  const blob = await compress(file);
  const name = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const r = ref(storage, `users/${ownerId}/projects/${projectId}/${name}`);
  await uploadBytes(r, blob, { contentType: 'image/jpeg', cacheControl: 'public,max-age=31536000' });
  return getDownloadURL(r);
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
