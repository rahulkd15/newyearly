import { useEffect, useState } from 'react';
import { Copy, Download, ExternalLink, Share2 } from 'lucide-react';
import { Button, Skeleton } from '@/components/ui/primitives';
import { useToast } from '@/context/ToastContext';
import { buildShareUrl, canNativeShare, copyText, downloadDataUrl, qrDataUrl } from '@/lib/share';
import { cn } from '@/utils/cn';

/** QR code + share URL actions for a published website. */
export default function SharePanel({ slug, title, recipient, layout = 'row' }: { slug: string; title: string; recipient: string; layout?: 'row' | 'stack' }) {
  const toast = useToast();
  const url = buildShareUrl(slug);
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    qrDataUrl(url)
      .then((d) => !cancelled && setQr(d))
      .catch(() => !cancelled && toast.error('Could not generate the QR code.'));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  const copy = async () => {
    (await copyText(url)) ? toast.success('Link copied to clipboard') : toast.error('Could not copy — select the link and copy it manually.');
  };
  const share = async () => {
    try {
      await navigator.share({ title, text: recipient ? `A New Year surprise for ${recipient} 🎉` : 'A New Year surprise 🎉', url });
    } catch {
      /* cancelled */
    }
  };

  return (
    <div className={cn('grid gap-6', layout === 'row' && 'md:grid-cols-[240px_1fr]')}>
      <div className="mx-auto w-full max-w-[240px]">
        <div className="rounded-2xl border border-line bg-white p-3 shadow-sm">
          {qr ? <img src={qr} alt={`QR code for ${url}`} className="aspect-square w-full rounded-lg" /> : <Skeleton className="aspect-square w-full" />}
        </div>
        <Button variant="secondary" size="sm" className="mt-3 w-full" disabled={!qr} onClick={() => qr && downloadDataUrl(qr, `newyearly-${slug}-qr.png`)}>
          <Download size={15} /> Download QR (PNG)
        </Button>
      </div>
      <div className="min-w-0 self-center">
        <p className="text-xs font-bold tracking-wide text-zinc-500 uppercase">Public link — no login needed</p>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-zinc-50 p-1.5 pl-3.5">
          <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} className="min-w-0 flex-1 truncate bg-transparent text-sm font-medium text-ink outline-none" aria-label="Share link" />
          <Button size="sm" onClick={copy}>
            <Copy size={14} /> Copy
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {canNativeShare && (
            <Button variant="soft" size="sm" onClick={share}>
              <Share2 size={14} /> Share…
            </Button>
          )}
          <a href={url} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-white px-3.5 text-[13px] font-semibold text-ink shadow-sm transition hover:bg-zinc-50">
            <ExternalLink size={14} /> Preview website
          </a>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">The QR code contains exactly this link. Anyone who scans it or opens the link sees your greeting immediately — no account required.</p>
      </div>
    </div>
  );
}
