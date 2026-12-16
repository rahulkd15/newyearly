import { useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Wand2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { friendlyError } from '@/lib/firebase';
import { createProject } from '@/lib/projects';
import { RELATIONSHIPS, type Relationship } from '@/types';
import { DEFAULT_THEME_ID, THEMES } from '@/data/themes';
import { defaultDescription, isDefaultDescription } from '@/data/defaults';
import { Button, Field, Input, Textarea } from '@/components/ui/primitives';
import { ThemeGallery, ThemePreviewModal } from '@/components/templates/ThemeGallery';
import { PageEnter } from '@/components/ui/motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { cn } from '@/utils/cn';

const STEPS = ['Project info', 'Theme', 'Content', 'Pages', 'Music & motion', 'Preview & publish'];

interface Form {
  projectName: string;
  websiteTitle: string;
  senderName: string;
  recipientName: string;
  relationship: Relationship;
  description: string;
  pageCount: number;
}

export default function Create() {
  usePageTitle('Create a website');
  const { user, profile } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialTheme = THEMES.some((t) => t.id === params.get('theme')) ? (params.get('theme') as string) : DEFAULT_THEME_ID;

  const [step, setStep] = useState<1 | 2>(1);
  const [themeId, setThemeId] = useState(initialTheme);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const touched = useRef(new Set<string>());
  const [form, setForm] = useState<Form>({
    projectName: '',
    websiteTitle: '',
    senderName: profile?.displayName ?? '',
    recipientName: '',
    relationship: 'Friend',
    description: defaultDescription('Friend'),
    pageCount: 5,
  });

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    touched.current.add(k);
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === 'recipientName') {
        const n = String(v).trim();
        if (!touched.current.has('projectName')) next.projectName = n ? `New Year wish for ${n}` : '';
        if (!touched.current.has('websiteTitle')) next.websiteTitle = n ? `Happy New Year, ${n}!` : '';
      }
      if (k === 'relationship' && (!touched.current.has('description') || isDefaultDescription(f.description))) {
        next.description = defaultDescription(v as Relationship);
        touched.current.delete('description');
      }
      return next;
    });
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const previewOpts = useMemo(
    () => ({ recipient: form.recipientName, sender: form.senderName, relationship: form.relationship, description: form.description, pages: form.pageCount }),
    [form.recipientName, form.senderName, form.relationship, form.description, form.pageCount],
  );

  const validate = () => {
    const e: typeof errors = {};
    if (!form.projectName.trim()) e.projectName = 'Give your project a name.';
    if (!form.websiteTitle.trim()) e.websiteTitle = 'Add a title for the website.';
    if (!form.senderName.trim()) e.senderName = 'Who is this from?';
    if (!form.recipientName.trim()) e.recipientName = 'Who is this for?';
    if (form.description.length > 400) e.description = 'Please keep it under 400 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const create = async () => {
    if (!user) return;
    setBusy(true);
    try {
      const id = await createProject(user.uid, { ...form, themeId });
      toast.success('Website created - let’s make it yours');
      navigate(`/editor/${id}`, { replace: true });
    } catch (e) {
      toast.error(friendlyError(e));
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* stepper */}
      <ol className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar" aria-label="Progress">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const done = n < step;
          const active = n === step;
          return (
            <li key={s} className="flex shrink-0 items-center gap-2">
              <span className={cn('flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold', done ? 'bg-indigo-600 text-white' : active ? 'bg-ink text-white' : 'bg-zinc-200 text-zinc-500')}>
                {done ? <Check size={14} strokeWidth={3} /> : n}
              </span>
              <span className={cn('text-[13px] font-semibold', active ? 'text-ink' : 'text-zinc-400', !active && 'hidden sm:inline')}>{s}</span>
              {i < STEPS.length - 1 && <span className="mx-1 hidden h-px w-5 bg-zinc-300 sm:block" />}
            </li>
          );
        })}
      </ol>

      <PageEnter key={step}>
      {step === 1 && (
        <form
          className="rounded-3xl border border-line bg-white p-6 sm:p-9"
          onSubmit={(e) => {
            e.preventDefault();
            if (validate()) setStep(2);
          }}
        >
          <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Tell us about this greeting</h2>
          <p className="mt-2 text-sm text-zinc-500">These details personalise every page. You can change any of them later.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Field label="Recipient name" error={errors.recipientName}>
              <Input value={form.recipientName} onChange={(e) => set('recipientName', e.target.value)} maxLength={60} placeholder="e.g. Rahul" invalid={!!errors.recipientName} autoFocus />
            </Field>
            <Field label="Sender name (you)" error={errors.senderName}>
              <Input value={form.senderName} onChange={(e) => set('senderName', e.target.value)} maxLength={60} placeholder="e.g. Aarav" invalid={!!errors.senderName} />
            </Field>
            <Field label="Project name" hint="Only you see this." error={errors.projectName}>
              <Input value={form.projectName} onChange={(e) => set('projectName', e.target.value)} maxLength={80} placeholder="New Year wish for Rahul" invalid={!!errors.projectName} />
            </Field>
            <Field label="Website title" hint="Shown in the browser tab." error={errors.websiteTitle}>
              <Input value={form.websiteTitle} onChange={(e) => set('websiteTitle', e.target.value)} maxLength={120} placeholder="Happy New Year, Rahul!" invalid={!!errors.websiteTitle} />
            </Field>
          </div>

          <div className="mt-6">
            <span className="mb-2 block text-[13px] font-semibold text-zinc-700">Relationship</span>
            <div className="flex flex-wrap gap-2">
              {RELATIONSHIPS.map((r) => (
                <button key={r} type="button" onClick={() => set('relationship', r)} className={cn('rounded-full border px-4 py-2 text-sm font-semibold transition', form.relationship === r ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-line bg-white text-zinc-600 hover:border-zinc-400')}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          <Field label="Short description" className="mt-6" hint={`${form.description.length}/400 - this becomes the welcome message. We wrote a starter you can edit.`} error={errors.description}>
            <Textarea value={form.description} onChange={(e) => set('description', e.target.value)} maxLength={400} rows={3} />
          </Field>

          <div className="mt-6">
            <span className="mb-2 block text-[13px] font-semibold text-zinc-700">How many pages?</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { n: 2, t: 'Quick', d: 'Welcome · Finale' },
                { n: 3, t: 'Short', d: '+ Message' },
                { n: 4, t: 'Classic', d: '+ Wishes' },
                { n: 5, t: 'Full', d: '+ Memories' },
              ].map((o) => (
                <button key={o.n} type="button" onClick={() => set('pageCount', o.n)} className={cn('rounded-2xl border p-3.5 text-left transition', form.pageCount === o.n ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-100' : 'border-line bg-white hover:border-zinc-400')}>
                  <p className="text-sm font-bold text-ink">{o.n} pages · {o.t}</p>
                  <p className="mt-0.5 text-xs text-zinc-500">{o.d}</p>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-zinc-500">You can add, remove and reorder pages any time in the editor.</p>
          </div>

          <div className="mt-9 flex justify-end">
            <Button type="submit" size="lg">Choose a theme <ArrowRight size={18} /></Button>
          </div>
        </form>
      )}

      {step === 2 && (
        <div>
          <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Pick a theme</h2>
          <p className="mt-2 mb-7 text-sm text-zinc-500">Previews use {form.recipientName.trim() ? `${form.recipientName.trim()}’s` : 'your'} details. You can switch themes later - your content always stays.</p>
          <ThemeGallery selectedId={themeId} onSelect={setThemeId} onPreview={setPreview} recipient={form.recipientName} />
          <div className="sticky bottom-0 z-10 mt-8 -mx-4 flex items-center justify-between gap-3 border-t border-line bg-paper/95 px-4 py-4 sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
            <Button variant="secondary" onClick={() => setStep(1)} disabled={busy}><ArrowLeft size={16} /> Back</Button>
            <Button size="lg" onClick={create} loading={busy}><Wand2 size={17} /> Create website</Button>
          </div>
          <ThemePreviewModal
            themeId={preview}
            opts={previewOpts}
            onClose={() => setPreview(null)}
            onSelect={(id) => {
              setThemeId(id);
              setPreview(null);
            }}
          />
        </div>
      )}
      </PageEnter>
    </div>
  );
}
