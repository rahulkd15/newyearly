import { MousePointerClick, X } from 'lucide-react';
import { Segmented } from '@/components/ui/primitives';
import { resolveTheme } from '@/data/themes';
import type { BackgroundKind, FieldStyle, PageContent } from '@/types';
import { ColorField, GalleryEditor, ImageField, Label, ListEditor, Section, SliderField, TextField } from './fields';
import { FIELD_LABELS, type EditorCtx } from './ctx';

const TEXT_LIMITS: Record<string, { max: number; multiline?: boolean; rows?: number; placeholder?: string }> = {
  heading: { max: 140, placeholder: 'Happy New Year {{year}}' },
  subheading: { max: 160 },
  body: { max: 2400, multiline: true, rows: 7 },
  signature: { max: 120, multiline: true, rows: 2 },
  button: { max: 40 },
  recipient: { max: 60 },
};

export function FieldEditor({ ctx, field, withStyle }: { ctx: EditorCtx; field: string; withStyle?: boolean }) {
  const { page, project } = ctx;
  const c = page.content;
  const setContent = (patch: Partial<PageContent>) => ctx.patchPage((p) => ({ ...p, content: { ...p.content, ...patch } }));
  const { colors } = resolveTheme(project.themeId, project.designSettings);
  const style: FieldStyle = page.design.fieldStyles[field] ?? {};

  const setStyle = (patch: Partial<FieldStyle>) =>
    ctx.patchPage((p) => {
      const next: FieldStyle = { ...(p.design.fieldStyles[field] ?? {}), ...patch };
      if (!next.size || Math.abs(next.size - 1) < 0.001) delete next.size;
      if (!next.color) delete next.color;
      const fs = { ...p.design.fieldStyles };
      if (Object.keys(next).length) fs[field] = next;
      else delete fs[field];
      return { ...p, design: { ...p.design, fieldStyles: fs } };
    });

  let body: React.ReactNode = null;
  if (field in TEXT_LIMITS) {
    const lim = TEXT_LIMITS[field];
    const value = field === 'recipient' ? project.recipientName : field === 'button' ? c.buttonText : (c[field as keyof PageContent] as string);
    const onChange = (v: string) => {
      if (field === 'recipient') ctx.patch({ recipientName: v });
      else if (field === 'button') setContent({ buttonText: v });
      else setContent({ [field]: v } as Partial<PageContent>);
    };
    body = (
      <TextField
        label={FIELD_LABELS[field]}
        value={value}
        onChange={onChange}
        multiline={lim.multiline}
        rows={lim.rows}
        maxLength={lim.max}
        placeholder={lim.placeholder}
        tokens={field !== 'recipient'}
        hint={field === 'body' ? 'Press Enter to start a new paragraph.' : field === 'button' ? 'Leave empty to hide the button.' : field === 'recipient' ? 'Changing this updates every page.' : undefined}
      />
    );
  } else if (field === 'items') {
    body = (
      <div>
        <Label>{FIELD_LABELS.items}</Label>
        <ListEditor items={c.items} onChange={(items) => setContent({ items })} addLabel="Add a wish" placeholder="Write a wish…" />
      </div>
    );
  } else if (field === 'images') {
    body = (
      <div>
        <Label>{FIELD_LABELS.images}</Label>
        <GalleryEditor ownerId={ctx.uid} projectId={project.id} images={c.images} onChange={(fn) => ctx.patchPage((p) => ({ ...p, content: { ...p.content, images: fn(p.content.images) } }))} />
      </div>
    );
  }

  const styleable = withStyle && field !== 'images';
  return (
    <div className="space-y-4">
      {body}
      {styleable && (
        <div className="space-y-4 rounded-xl bg-zinc-50 p-3.5">
          <SliderField label="Text size" value={style.size ?? 1} min={0.6} max={1.8} step={0.05} onChange={(v) => setStyle({ size: v })} format={(v) => `${Math.round(v * 100)}%`} />
          {field !== 'items' && field !== 'button' && <ColorField label="Text colour" value={style.color ?? ''} fallback={colors.text} onChange={(v) => setStyle({ color: v })} />}
        </div>
      )}
    </div>
  );
}

/** Page background + alignment controls. */
export function PageDesignControls({ ctx }: { ctx: EditorCtx }) {
  const d = ctx.page.design;
  const set = (patch: Partial<typeof d>) => ctx.patchPage((p) => ({ ...p, design: { ...p.design, ...patch } }));
  const bgs: { value: BackgroundKind; label: string }[] = [
    { value: 'theme', label: 'Theme' },
    { value: 'solid', label: 'Solid' },
    { value: 'gradient', label: 'Gradient' },
    { value: 'image', label: 'Image' },
  ];
  return (
    <>
      <div>
        <Label>Page background</Label>
        <Segmented value={d.background} onChange={(v) => set({ background: v })} options={bgs} />
      </div>
      {d.background === 'solid' && <ColorField label="Background colour" value={d.color} fallback="#1e1b4b" onChange={(v) => v && set({ color: v })} />}
      {d.background === 'gradient' && (
        <div className="grid grid-cols-2 gap-3">
          <ColorField label="From" value={d.color} fallback="#1e1b4b" onChange={(v) => v && set({ color: v })} />
          <ColorField label="To" value={d.color2} fallback="#4338ca" onChange={(v) => v && set({ color2: v })} />
        </div>
      )}
      {d.background === 'image' && (
        <>
          <ImageField ownerId={ctx.uid} projectId={ctx.project.id} url={d.imageUrl} onChange={(imageUrl) => set({ imageUrl })} />
          <SliderField label="Dark overlay (for readable text)" value={d.overlay} min={0} max={0.85} step={0.05} onChange={(v) => set({ overlay: v })} format={(v) => `${Math.round(v * 100)}%`} />
        </>
      )}
      {d.background !== 'theme' && <p className="text-[11px] leading-relaxed text-zinc-400">Tip: pick a text colour in the Colors section so words stay readable on your background.</p>}
      <div>
        <Label>Text alignment</Label>
        <Segmented value={d.align} onChange={(v) => set({ align: v })} options={[{ value: 'center', label: 'Centered' }, { value: 'left', label: 'Left' }]} />
      </div>
    </>
  );
}

/** Right-hand “selected element” panel. */
export function ElementPanel({ ctx }: { ctx: EditorCtx }) {
  const sel = ctx.selected;
  if (!sel) {
    return (
      <div>
        <div className="m-4 flex items-start gap-3 rounded-2xl bg-indigo-50 p-4 text-[13px] leading-relaxed text-indigo-900">
          <MousePointerClick size={18} className="mt-0.5 shrink-0 text-indigo-600" />
          <span>Click any text, button or photo in the preview to edit it here. Showing settings for <b>{ctx.page.title}</b>.</span>
        </div>
        <Section title="Page background & layout">
          <PageDesignControls ctx={ctx} />
        </Section>
      </div>
    );
  }
  return (
    <div>
      <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-indigo-600 uppercase">Selected element</p>
          <h3 className="text-sm font-extrabold text-ink">{FIELD_LABELS[sel] ?? sel}</h3>
        </div>
        <button onClick={() => ctx.select(null)} className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100" aria-label="Deselect"><X size={16} /></button>
      </div>
      <div className="p-4">
        <FieldEditor ctx={ctx} field={sel} withStyle />
      </div>
    </div>
  );
}
