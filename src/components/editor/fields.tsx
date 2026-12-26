import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, ImagePlus, Loader2, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { Button, Input, Textarea } from '@/components/ui/primitives';
import { useToast } from '@/context/ToastContext';
import { friendlyError } from '@/lib/firebase';
import { uploadProjectImage } from '@/lib/upload';
import { HEX_RE } from '@/data/themes';
import type { GalleryImage } from '@/types';
import { cn } from '@/utils/cn';

export function Label({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-2 text-[12px] font-bold tracking-wide text-zinc-500 uppercase">
      <span>{children}</span>
      {right}
    </div>
  );
}

export function Section({ title, children, hint }: { title: string; children: React.ReactNode; hint?: string }) {
  return (
    <section className="border-b border-line px-4 py-5 last:border-0">
      <h3 className="text-[13px] font-extrabold text-ink">{title}</h3>
      {hint && <p className="mt-0.5 text-xs text-zinc-500">{hint}</p>}
      <div className="mt-3.5 space-y-4">{children}</div>
    </section>
  );
}

/** Text input / textarea with quick “insert name” chips. */
export function TextField({
  label,
  value,
  onChange,
  multiline,
  rows = 4,
  maxLength = 200,
  placeholder,
  tokens = true,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  tokens?: boolean;
  hint?: string;
}) {
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const insert = (tok: string) => {
    const el = ref.current;
    const s = el?.selectionStart ?? value.length;
    const e = el?.selectionEnd ?? value.length;
    const next = (value.slice(0, s) + tok + value.slice(e)).slice(0, maxLength);
    onChange(next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(s + tok.length, s + tok.length);
    });
  };
  return (
    <div>
      <Label right={<span className="font-medium tracking-normal text-zinc-400 normal-case">{value.length}/{maxLength}</span>}>{label}</Label>
      {multiline ? (
        <Textarea ref={ref} value={value} rows={rows} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input ref={ref} value={value} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
      {tokens && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-zinc-400">Insert:</span>
          {[
            ['{{recipient}}', 'Recipient'],
            ['{{sender}}', 'My name'],
            ['{{year}}', 'Year'],
          ].map(([tok, l]) => (
            <button key={tok} type="button" onClick={() => insert(tok)} className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100">
              + {l}
            </button>
          ))}
        </div>
      )}
      {hint && <p className="mt-1.5 text-[11px] text-zinc-400">{hint}</p>}
    </div>
  );
}

export function ColorField({ label, value, fallback, onChange }: { label: string; value: string; fallback: string; onChange: (v: string) => void }) {
  const [text, setText] = useState(value);
  const shown = HEX_RE.test(value) ? value : fallback;
  return (
    <div>
      <Label right={value ? <button type="button" onClick={() => { onChange(''); setText(''); }} className="flex items-center gap-1 font-semibold tracking-normal text-indigo-600 normal-case hover:underline"><RotateCcw size={11} /> Reset</button> : <span className="font-medium tracking-normal text-zinc-400 normal-case">Theme default</span>}>{label}</Label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={HEX_RE.test(shown) ? shown : '#000000'}
          onChange={(e) => { onChange(e.target.value); setText(e.target.value); }}
          className="h-10 w-12 cursor-pointer rounded-lg border border-line bg-white p-1"
          aria-label={`${label} colour`}
        />
        <Input
          value={value ? text : ''}
          placeholder={HEX_RE.test(fallback) ? fallback : '#000000'}
          maxLength={7}
          onChange={(e) => {
            setText(e.target.value);
            if (HEX_RE.test(e.target.value)) onChange(e.target.value);
          }}
          className="h-10 font-mono text-[13px]"
        />
      </div>
    </div>
  );
}

export function SliderField({ label, value, min, max, step, onChange, format }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format?: (v: number) => string }) {
  return (
    <div>
      <Label right={<span className="font-medium tracking-normal text-zinc-500 normal-case">{format ? format(value) : value}</span>}>{label}</Label>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-indigo-600" aria-label={label} />
    </div>
  );
}

/** Image picked from the device. It is uploaded automatically (via /api/upload-image → ImgBB) and the returned link is saved. */
export function ImageField({ ownerId, projectId, url, onChange, compact }: { ownerId: string; projectId: string; url: string; onChange: (url: string) => void; compact?: boolean }) {
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);
  const doneTimer = useRef<number>(0);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => () => window.clearTimeout(doneTimer.current), []);

  const onFile = async (f?: File) => {
    if (!f || busyRef.current) return; // ignore double-taps while an upload is running
    busyRef.current = true;
    setBusy(true);
    setDone(false);
    try {
      const uploaded = await uploadProjectImage(ownerId, projectId, f);
      onChange(uploaded);
      toast.success('Image uploaded.');
      setDone(true);
      window.clearTimeout(doneTimer.current);
      doneTimer.current = window.setTimeout(() => setDone(false), 3000);
    } catch (e) {
      toast.error(friendlyError(e));
    } finally {
      busyRef.current = false;
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <div className={cn('flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-zinc-100', compact ? 'h-14 w-14' : 'h-20 w-20')}>
          {url ? <img src={url} alt="" className="h-full w-full object-cover" loading="lazy" /> : <ImagePlus size={20} className="text-zinc-400" />}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1.5">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
            <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />} {busy ? 'Uploading…' : url ? 'Replace' : 'Upload'}
            </Button>
            {url && <Button variant="ghost" size="sm" onClick={() => onChange('')} disabled={busy} aria-label="Remove image"><X size={14} /></Button>}
          </div>
          {busy && <p className="mt-1.5 text-[11px] text-zinc-500">Uploading your image, please wait…</p>}
          {done && !busy && <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-emerald-600"><Check size={12} /> Uploaded</p>}
        </div>
      </div>
    </div>
  );
}

export function ListEditor({ items, onChange, max = 12, placeholder, addLabel }: { items: string[]; onChange: (items: string[]) => void; max?: number; placeholder?: string; addLabel: string }) {
  const move = (i: number, d: number) => {
    const n = [...items];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
  };
  return (
    <div className="space-y-2">
      {items.map((t, i) => (
        <div key={i} className="flex items-start gap-1.5">
          <span className="mt-2.5 w-5 shrink-0 text-center text-[11px] font-bold text-zinc-400">{i + 1}</span>
          <Textarea value={t} rows={2} maxLength={200} placeholder={placeholder} className="min-h-0 flex-1 py-2 text-[13px]" onChange={(e) => onChange(items.map((x, k) => (k === i ? e.target.value : x)))} />
          <div className="flex flex-col">
            <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded p-1 text-zinc-400 hover:text-ink disabled:opacity-30" aria-label="Move up"><ArrowUp size={13} /></button>
            <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="rounded p-1 text-zinc-400 hover:text-ink disabled:opacity-30" aria-label="Move down"><ArrowDown size={13} /></button>
            <button type="button" onClick={() => onChange(items.filter((_, k) => k !== i))} className="rounded p-1 text-zinc-400 hover:text-rose-600" aria-label="Remove"><Trash2 size={13} /></button>
          </div>
        </div>
      ))}
      {items.length < max && (
        <Button variant="soft" size="sm" onClick={() => onChange([...items, ''])}><Plus size={14} /> {addLabel}</Button>
      )}
    </div>
  );
}

export function GalleryEditor({ ownerId, projectId, images, onChange }: { ownerId: string; projectId: string; images: GalleryImage[]; onChange: (fn: (list: GalleryImage[]) => GalleryImage[]) => void }) {
  return (
    <div className="space-y-3">
      {images.map((im, i) => (
        <div key={i} className="rounded-xl border border-line bg-zinc-50/70 p-2.5">
          <ImageField compact ownerId={ownerId} projectId={projectId} url={im.url} onChange={(url) => onChange((list) => (url ? list.map((x) => (x.url === im.url ? { ...x, url } : x)) : list.filter((x) => x.url !== im.url)))} />
          <Input className="mt-2 h-9 text-[13px]" value={im.caption} maxLength={80} placeholder="Caption (optional)" onChange={(e) => { const caption = e.target.value; onChange((list) => list.map((x, k) => (k === i ? { ...x, caption } : x))); }} />
        </div>
      ))}
      {images.length < 9 && <AddPhoto ownerId={ownerId} projectId={projectId} onAdd={(url) => onChange((list) => [...list, { url, caption: '' }].slice(0, 9))} />}
      <p className="text-[11px] text-zinc-400">Up to 9 photos. Uploads are resized automatically for fast loading.</p>
    </div>
  );
}

function AddPhoto({ ownerId, projectId, onAdd }: { ownerId: string; projectId: string; onAdd: (url: string) => void }) {
  const [key, setKey] = useState(0);
  return (
    <div className="rounded-xl border border-dashed border-zinc-300 p-2.5">
      <p className="mb-2 text-xs font-semibold text-zinc-600">Add a photo</p>
      <ImageField key={key} compact ownerId={ownerId} projectId={projectId} url="" onChange={(url) => { if (url) { onAdd(url); setKey((k) => k + 1); } }} />
    </div>
  );
}
