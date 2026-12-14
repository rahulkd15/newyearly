import QRCode from 'qrcode';

const mode = import.meta.env.VITE_ROUTER_MODE as string | undefined;
export const useHashRouter = mode === 'hash' || (typeof location !== 'undefined' && location.protocol === 'file:');

/** The exact public URL of a published greeting website. */
export function buildShareUrl(slug: string): string {
  const { origin, pathname } = window.location;
  return useHashRouter ? `${origin}${pathname}#/w/${slug}` : `${origin}/w/${slug}`;
}

export async function qrDataUrl(url: string, size = 960): Promise<string> {
  return QRCode.toDataURL(url, { width: size, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#1c1a24', light: '#ffffff' } });
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

export function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function timeAgo(ms: number): string {
  const s = Math.max(1, Math.round((Date.now() - ms) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.round(h / 24);
  if (d < 7) return `${d} day${d > 1 ? 's' : ''} ago`;
  return formatDate(ms);
}
