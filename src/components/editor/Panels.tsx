import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Copy, GripVertical, Pause, Pencil, Play, Plus, Trash2 } from 'lucide-react';
import { Button, Input, Segmented, SwitchRow, Textarea } from '@/components/ui/primitives';
import { ConfirmDialog } from '@/components/ui/overlays';
import ThemeThumb from '@/components/greeting/ThemeThumb';
import { useToast } from '@/context/ToastContext';
import { FONT_OPTIONS, THEMES, resolveTheme } from '@/data/themes';
import { PAGE_TYPE_META, createPage, uid } from '@/data/defaults';
import { TRACKS, music, useMusicState } from '@/lib/music';
import { RELATIONSHIPS, type PageType, type SitePage, type TransitionKind } from '@/types';
import { cn } from '@/utils/cn';
import { ColorField, Label, Section, TextField } from './fields';
import { FieldEditor, PageDesignControls } from './FieldEditor';
import { FIELDS_BY_TYPE, type EditorCtx } from './ctx';

const MAX_PAGES = 20;

/* ------------------------------------------------------------------- pages */
export function PagesPanel({ ctx }: { ctx: EditorCtx }) {
  const pages = ctx.project.pages;
  const [renaming, setRenaming] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= pages.length) return;
    ctx.setPages((ps) => {
      const n = [...ps];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    }, ctx.pageIndex === i ? j : ctx.pageIndex === j ? i : ctx.pageIndex);
  };
  const duplicate = (i: number) =>
    ctx.setPages((ps) => {
      const copy: SitePage = { ...(JSON.parse(JSON.stringify(ps[i])) as SitePage), id: uid('p'), title: `${ps[i].title} copy`.slice(0, 40) };
      const n = [...ps];
      n.splice(i + 1, 0, copy);
      return n;
    }, i + 1);
  const remove = (i: number) => {
    const cur = ctx.pageIndex;
    const next = i < cur ? cur - 1 : Math.min(cur, pages.length - 2);
    ctx.setPages((ps) => ps.filter((_, k) => k !== i), Math.max(0, next));
  };
  const add = (type: PageType) => {
    ctx.setPages((ps) => [...ps, createPage(type, ctx.project.relationship, ctx.project.description)], pages.length);
    setAdding(false);
  };
  const rename = (id: string, title: string) => ctx.setPages((ps) => ps.map((p) => (p.id === id ? { ...p, title: title.trim().slice(0, 40) || p.title } : p)));

  return (
    <div className="p-4">
      <p className="mb-3 text-xs leading-relaxed text-zinc-500">Visitors move through your pages in this order. Tap a page to edit it.</p>
      <ol className="space-y-2">
        {pages.map((p, i) => (
          <li key={p.id} className={cn('rounded-2xl border p-2.5 transition', i === ctx.pageIndex ? 'border-indigo-400 bg-indigo-50/60' : 'border-line bg-white hover:border-zinc-300')}>
            <div className="flex items-center gap-2">
              <GripVertical size={14} className="shrink-0 text-zinc-300" aria-hidden />
              <button className="flex min-w-0 flex-1 items-center gap-2.5 text-left" onClick={() => ctx.setPageIndex(i)}>
                <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold', i === ctx.pageIndex ? 'bg-indigo-600 text-white' : 'bg-zinc-100 text-zinc-500')}>{i + 1}</span>
                {renaming === p.id ? (
                  <Input
                    autoFocus
                    defaultValue={p.title}
                    maxLength={40}
                    className="h-8 text-[13px]"
                    onClick={(e) => e.stopPropagation()}
                    onBlur={(e) => { rename(p.id, e.target.value); setRenaming(null); }}
                    onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); if (e.key === 'Escape') setRenaming(null); }}
                  />
                ) : (
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-bold text-ink">{p.title}</span>
                    <span className="block truncate text-[11px] text-zinc-500">{PAGE_TYPE_META[p.type].label}</span>
                  </span>
                )}
              </button>
            </div>
            <div className="mt-2 flex items-center justify-end gap-0.5 pl-6">
              <IconBtn label="Rename page" onClick={() => setRenaming(p.id)}><Pencil size={13} /></IconBtn>
              <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}><ArrowUp size={13} /></IconBtn>
              <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === pages.length - 1}><ArrowDown size={13} /></IconBtn>
              <IconBtn label="Duplicate page" onClick={() => duplicate(i)} disabled={pages.length >= MAX_PAGES}><Copy size={13} /></IconBtn>
              <IconBtn label="Delete page" onClick={() => setToDelete(i)} disabled={pages.length <= 1} danger><Trash2 size={13} /></IconBtn>
            </div>
          </li>
        ))}
      </ol>

      {pages.length < MAX_PAGES &&
        (adding ? (
          <div className="mt-3 rounded-2xl border border-line bg-white p-2">
            <p className="px-2 pt-1 pb-2 text-xs font-bold text-zinc-500 uppercase">Choose a page type</p>
            {(Object.keys(PAGE_TYPE_META) as PageType[]).map((t) => (
              <button key={t} onClick={() => add(t)} className="block w-full rounded-xl px-3 py-2 text-left transition hover:bg-zinc-100">
                <span className="block text-[13px] font-bold text-ink">{PAGE_TYPE_META[t].label}</span>
                <span className="block text-[11px] text-zinc-500">{PAGE_TYPE_META[t].hint}</span>
              </button>
            ))}
            <Button variant="ghost" size="sm" className="mt-1 w-full" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        ) : (
          <Button variant="soft" className="mt-3 w-full" onClick={() => setAdding(true)}><Plus size={16} /> Add page</Button>
        ))}

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete this page?"
        danger
        confirmLabel="Delete page"
        message={<>“{toDelete !== null ? pages[toDelete]?.title : ''}” and everything on it will be removed from this website.</>}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete !== null) remove(toDelete);
          setToDelete(null);
        }}
      />
    </div>
  );
}

function IconBtn({ children, label, onClick, disabled, danger }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled} className={cn('rounded-lg p-1.5 transition disabled:opacity-30', danger ? 'text-zinc-400 hover:bg-rose-50 hover:text-rose-600' : 'text-zinc-400 hover:bg-zinc-100 hover:text-ink')}>
      {children}
    </button>
  );
}

/* ----------------------------------------------------------------- content */
export function ContentPanel({ ctx }: { ctx: EditorCtx }) {
  const { page } = ctx;
  const fields = FIELDS_BY_TYPE[page.type];
  return (
    <div>
      <Section title={`Page: ${page.title}`} hint="Everything visitors read on this page.">
        {page.type === 'welcome' && (
          <button onClick={() => ctx.goTab('settings')} className="w-full rounded-xl bg-zinc-50 px-3 py-2.5 text-left text-xs text-zinc-600 transition hover:bg-zinc-100">
            Recipient: <b className="text-ink">{ctx.project.recipientName || '-'}</b> · Sender: <b className="text-ink">{ctx.project.senderName || '-'}</b> <span className="font-semibold text-indigo-600">· Edit</span>
          </button>
        )}
        {fields.map((f) => (
          <FieldEditor key={`${page.id}-${f}`} ctx={ctx} field={f} />
        ))}
      </Section>
      <Section title="Navigation buttons" hint="Optional labels for this page. Leave empty to use the site-wide labels.">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Previous</Label>
            <Input maxLength={24} value={page.content.prevLabel} placeholder={ctx.project.designSettings.nav.prev} onChange={(e) => ctx.patchPage((p) => ({ ...p, content: { ...p.content, prevLabel: e.target.value } }))} />
          </div>
          <div>
            <Label>Next</Label>
            <Input maxLength={24} value={page.content.nextLabel} placeholder={ctx.project.designSettings.nav.next} onChange={(e) => ctx.patchPage((p) => ({ ...p, content: { ...p.content, nextLabel: e.target.value } }))} />
          </div>
        </div>
      </Section>
    </div>
  );
}

/* ------------------------------------------------------------------ design */
export function DesignPanel({ ctx }: { ctx: EditorCtx }) {
  const d = ctx.project.designSettings;
  const base = resolveTheme(ctx.project.themeId, { ...d, colors: { primary: '', accent: '', background: '', text: '' } }).colors;
  const setColor = (k: keyof typeof d.colors, v: string) => ctx.patchDesign((x) => ({ ...x, colors: { ...x.colors, [k]: v } }));
  return (
    <div>
      <Section title={`This page · ${ctx.page.title}`}>
        <PageDesignControls ctx={ctx} />
      </Section>
      <Section title="Colors" hint="Applies to the whole website. Reset to return to the theme’s colours.">
        <ColorField label="Main colour (buttons, names)" value={d.colors.primary} fallback={base.primary} onChange={(v) => setColor('primary', v)} />
        <ColorField label="Accent colour" value={d.colors.accent} fallback={base.accent} onChange={(v) => setColor('accent', v)} />
        <ColorField label="Background colour" value={d.colors.background} fallback={base.bg} onChange={(v) => setColor('background', v)} />
        <ColorField label="Text colour" value={d.colors.text} fallback={base.text} onChange={(v) => setColor('text', v)} />
      </Section>
      <Section title="Heading style">
        <div className="grid grid-cols-2 gap-2">
          {FONT_OPTIONS.map((f) => (
            <button
              key={f.id}
              onClick={() => ctx.patchDesign((x) => ({ ...x, headingFont: f.id }))}
              className={cn('rounded-xl border px-3 py-2.5 text-left transition', d.headingFont === f.id ? 'border-indigo-500 bg-indigo-50' : 'border-line hover:border-zinc-300')}
            >
              <span className="block text-lg leading-tight text-ink" style={{ fontFamily: f.stack || undefined }}>Aa Happy</span>
              <span className="text-[11px] font-semibold text-zinc-500">{f.label}</span>
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}

/* ------------------------------------------------------------------- theme */
export function ThemePanel({ ctx }: { ctx: EditorCtx }) {
  const toast = useToast();
  const choose = (id: string) => {
    if (id === ctx.project.themeId) return;
    ctx.patch({
      themeId: id,
      designSettings: { ...ctx.project.designSettings, colors: { primary: '', accent: '', background: '', text: '' }, headingFont: '' },
    });
    toast.success('Theme changed - all your content is kept');
  };
  return (
    <div className="p-4">
      <p className="mb-4 text-xs leading-relaxed text-zinc-500">Switch themes any time. Your words, photos and pages never change - only the look. (Custom colours are reset to the new theme.)</p>
      <div className="grid grid-cols-2 gap-3">
        {THEMES.map((t) => {
          const on = t.id === ctx.project.themeId;
          return (
            <button key={t.id} onClick={() => choose(t.id)} className={cn('overflow-hidden rounded-2xl border bg-white text-left transition', on ? 'border-indigo-500 ring-4 ring-indigo-100' : 'border-line hover:border-zinc-300')} aria-pressed={on}>
              <div className="relative">
                <ThemeThumb themeId={t.id} name={ctx.project.recipientName} />
                {on && <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white"><Check size={12} strokeWidth={3} /></span>}
              </div>
              <div className="px-2.5 py-2">
                <p className="truncate text-xs font-bold text-ink">{t.name}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- settings */
export function SettingsPanel({ ctx }: { ctx: EditorCtx }) {
  const p = ctx.project;
  const a = p.designSettings.animations;
  const nowPlaying = useMusicState();
  const previewed = useRef(false);
  useEffect(() => () => {
    if (previewed.current) music.pause(); // leaving the panel stops a track the owner was auditioning
  }, []);
  const preview = (id: string) => {
    previewed.current = true;
    if (nowPlaying.playing && nowPlaying.trackId === id) music.pause();
    else void music.play(id);
  };
  const setAnim = (patch: Partial<typeof a>) => ctx.patchDesign((d) => ({ ...d, animations: { ...d.animations, ...patch } }));
  const transitions: { value: TransitionKind; label: string }[] = [
    { value: 'slide', label: 'Slide' },
    { value: 'fade', label: 'Fade' },
    { value: 'zoom', label: 'Zoom' },
    { value: 'none', label: 'None' },
  ];
  return (
    <div>
      <Section title="Project details">
        <TextField label="Project name (private)" value={p.projectName} maxLength={80} tokens={false} onChange={(v) => ctx.patch({ projectName: v })} />
        <TextField label="Website title (browser tab)" value={p.websiteTitle} maxLength={120} tokens={false} onChange={(v) => ctx.patch({ websiteTitle: v })} />
        <TextField label="Recipient name" value={p.recipientName} maxLength={60} tokens={false} onChange={(v) => ctx.patch({ recipientName: v })} />
        <TextField label="Sender name" value={p.senderName} maxLength={60} tokens={false} onChange={(v) => ctx.patch({ senderName: v })} />
        <div>
          <Label>Relationship</Label>
          <div className="flex flex-wrap gap-1.5">
            {RELATIONSHIPS.map((r) => (
              <button key={r} onClick={() => ctx.patch({ relationship: r })} className={cn('rounded-full border px-3 py-1 text-xs font-semibold transition', p.relationship === r ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-line text-zinc-600 hover:border-zinc-400')}>{r}</button>
            ))}
          </div>
        </div>
        <div>
          <Label right={<span className="font-medium tracking-normal text-zinc-400 normal-case">{p.description.length}/400</span>}>Short description</Label>
          <Textarea rows={3} maxLength={400} value={p.description} onChange={(e) => ctx.patch({ description: e.target.value })} />
          <p className="mt-1 text-[11px] text-zinc-400">Starter text for the welcome message. Edit the welcome page itself to change what visitors see.</p>
        </div>
      </Section>

      <Section title="Sound" hint="Nothing ever autoplays: visitors tap a sound button first.">
        <SwitchRow label="Background music" checked={p.designSettings.music.enabled} onChange={(v) => ctx.patchDesign((d) => ({ ...d, music: { ...d.music, enabled: v } }))} />
        {p.designSettings.music.enabled && (
          <div className="space-y-2">
            {TRACKS.map((t) => {
              const selected = p.designSettings.music.track === t.id;
              const playingThis = nowPlaying.playing && nowPlaying.trackId === t.id;
              return (
                <div key={t.id} className={cn('flex items-stretch overflow-hidden rounded-xl border transition-colors duration-200', selected ? 'border-indigo-500 bg-indigo-50' : 'border-line hover:border-zinc-300')}>
                  <button onClick={() => ctx.patchDesign((d) => ({ ...d, music: { ...d.music, track: t.id } }))} className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3.5 py-2.5 text-left">
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-ink">{t.name}</span>
                      <span className="block truncate text-[11px] text-zinc-500">{t.mood}</span>
                    </span>
                    {selected && <Check size={16} className="shrink-0 text-indigo-600" />}
                  </button>
                  <button
                    onClick={() => preview(t.id)}
                    aria-label={playingThis ? `Stop previewing ${t.name}` : `Preview ${t.name}`}
                    className={cn('flex w-12 shrink-0 items-center justify-center border-l transition-colors duration-200 active:scale-95', playingThis ? 'border-indigo-200 bg-indigo-600 text-white' : 'border-line/70 text-zinc-500 hover:bg-white hover:text-indigo-600')}
                  >
                    {playingThis ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                </div>
              );
            })}
            <p className="text-[11px] text-zinc-400">Original music made in the browser, so there are no licensing worries. Tap the play button on a track to hear it.</p>
          </div>
        )}
        <SwitchRow
          label="Sound effects"
          hint="Firework bangs timed to each burst, confetti pops, soft page sounds and chimes."
          checked={p.designSettings.music.sfx}
          onChange={(v) => ctx.patchDesign((d) => ({ ...d, music: { ...d.music, sfx: v } }))}
        />
      </Section>

      <Section title="Animations" hint="Turn everything off for the fastest loading on older phones.">
        <SwitchRow label="Enable animations" checked={a.enabled} onChange={(v) => setAnim({ enabled: v })} />
        <div className="-mt-2 divide-y divide-line">
          <SwitchRow label="Fireworks" checked={a.fireworks} disabled={!a.enabled} onChange={(v) => setAnim({ fireworks: v })} />
          <SwitchRow label="Falling particles" hint="Hearts, petals, sparkles - matches the theme" checked={a.particles} disabled={!a.enabled} onChange={(v) => setAnim({ particles: v })} />
          <SwitchRow label="Floating stars" checked={a.stars} disabled={!a.enabled} onChange={(v) => setAnim({ stars: v })} />
          <SwitchRow label="Confetti" hint="Bursts on the final page" checked={a.confetti} disabled={!a.enabled} onChange={(v) => setAnim({ confetti: v })} />
          <SwitchRow label="Typing headline" checked={a.typing} disabled={!a.enabled} onChange={(v) => setAnim({ typing: v })} />
        </div>
        <div>
          <Label>Page transition</Label>
          <Segmented value={a.transition} onChange={(v) => setAnim({ transition: v })} options={transitions} />
        </div>
      </Section>

      <Section title="Navigation">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Previous label</Label>
            <Input maxLength={24} value={p.designSettings.nav.prev} onChange={(e) => ctx.patchDesign((d) => ({ ...d, nav: { ...d.nav, prev: e.target.value } }))} />
          </div>
          <div>
            <Label>Next label</Label>
            <Input maxLength={24} value={p.designSettings.nav.next} onChange={(e) => ctx.patchDesign((d) => ({ ...d, nav: { ...d.nav, next: e.target.value } }))} />
          </div>
        </div>
        <SwitchRow label="Show page progress" checked={p.designSettings.nav.showProgress} onChange={(v) => ctx.patchDesign((d) => ({ ...d, nav: { ...d.nav, showProgress: v } }))} />
      </Section>
    </div>
  );
}
