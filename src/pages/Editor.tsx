import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Check, CloudOff, Eye, FileText, Layers, Loader2, Monitor, Palette, Rocket, Settings2, Smartphone, SwatchBook } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import GreetingSite from '@/components/greeting/GreetingSite';
import PhoneFrame from '@/components/ui/PhoneFrame';
import { Button, FullScreenLoader, Segmented, buttonClass } from '@/components/ui/primitives';
import { ContentPanel, DesignPanel, PagesPanel, SettingsPanel, ThemePanel } from '@/components/editor/Panels';
import { ElementPanel } from '@/components/editor/FieldEditor';
import type { EditorCtx, Tab } from '@/components/editor/ctx';
import { FIELD_LABELS } from '@/components/editor/ctx';
import { useEditableProject, type SaveState } from '@/hooks/useEditableProject';
import { PageEnter } from '@/components/ui/motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useToast } from '@/context/ToastContext';
import { toSite } from '@/lib/validation';
import type { DesignSettings, EditableProject, SitePage } from '@/types';
import { cn } from '@/utils/cn';

function useMediaQuery(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

const TABS: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: 'pages', label: 'Pages', icon: Layers },
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'design', label: 'Design', icon: Palette },
  { id: 'theme', label: 'Theme', icon: SwatchBook },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

function SaveBadge({ state, error, onRetry }: { state: SaveState; error: string | null; onRetry: () => void }) {
  const map: Record<SaveState, { icon: React.ReactNode; text: string; cls: string }> = {
    saved: { icon: <Check size={13} />, text: 'Saved', cls: 'text-emerald-600' },
    dirty: { icon: <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />, text: 'Unsaved changes', cls: 'text-amber-600' },
    saving: { icon: <Loader2 size={13} className="animate-spin" />, text: 'Saving…', cls: 'text-zinc-500' },
    offline: { icon: <CloudOff size={13} />, text: 'Offline - will sync', cls: 'text-amber-600' },
    error: { icon: <AlertCircle size={13} />, text: 'Save failed', cls: 'text-rose-600' },
  };
  const s = map[state];
  return (
    <span className={cn('flex items-center gap-1.5 text-xs font-semibold', s.cls)} role="status" title={error ?? undefined}>
      {s.icon}
      <span className="hidden sm:inline">{s.text}</span>
      {state === 'error' && <button onClick={onRetry} className="underline">Retry</button>}
    </span>
  );
}

export default function Editor() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { project, loading, loadError, saveState, saveError, update, flush } = useEditableProject(id, user?.uid);
  usePageTitle(project ? `Editing · ${project.projectName}` : 'Editor');

  const isDesktop = useMediaQuery('(min-width: 1280px)');
  const isTablet = useMediaQuery('(min-width: 1024px)');
  const [tab, setTab] = useState<Tab>('content');
  const [pageIndex, setPageIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [device, setDevice] = useState<'phone' | 'desktop'>('phone');
  const [opening, setOpening] = useState(false);
  const toast = useToast();

  const pageCount = project?.pages.length ?? 0;
  const safeIndex = Math.min(pageIndex, Math.max(0, pageCount - 1));
  const page = project?.pages[safeIndex];

  const ctx: EditorCtx | null = useMemo(() => {
    if (!project || !page || !user) return null;
    return {
      project,
      uid: user.uid,
      page,
      pageIndex: safeIndex,
      selected,
      patch: (p: Partial<EditableProject>) => update((x) => ({ ...x, ...p })),
      patchPage: (fn: (p: SitePage) => SitePage) => update((x) => ({ ...x, pages: x.pages.map((p) => (p.id === page.id ? fn(p) : p)) })),
      patchDesign: (fn: (d: DesignSettings) => DesignSettings) => update((x) => ({ ...x, designSettings: fn(x.designSettings) })),
      setPages: (fn, selectIndex) => {
        update((x) => ({ ...x, pages: fn(x.pages).map((p, i) => ({ ...p, order: i })) }));
        if (selectIndex !== undefined) setPageIndex(selectIndex);
      },
      setPageIndex: (i: number) => {
        setPageIndex(i);
        setSelected(null);
      },
      select: setSelected,
      goTab: setTab,
    };
  }, [project, page, user, safeIndex, selected, update]);

  const site = useMemo(() => (project ? toSite(project) : null), [project]);

  const onPageChange = useCallback((i: number) => {
    setPageIndex(i);
    setSelected(null);
  }, []);

  const goPublish = async () => {
    const offline = 'You are offline. Connect to the internet to publish.';
    if (!navigator.onLine) return toast.error(offline);
    setOpening(true);
    const saved = await Promise.race([flush().then(() => true), new Promise<boolean>((r) => window.setTimeout(() => r(false), 10000))]);
    setOpening(false);
    if (!saved) return toast.error('Saving is taking too long. Check your connection and try again.');
    navigate(`/preview/${id}`);
  };

  if (loading) return <FullScreenLoader label="Opening editor…" />;
  if (loadError || !project || !ctx || !site)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper p-6 text-center">
        <AlertCircle className="text-rose-500" />
        <h1 className="text-xl font-bold">{loadError === 'not-found' || !loadError ? 'Project not found' : 'Could not open this project'}</h1>
        <p className="max-w-sm text-sm text-zinc-500">{loadError && loadError !== 'not-found' ? loadError : 'It may have been deleted, or it belongs to a different account.'}</p>
        <Link to="/projects" className={buttonClass('primary')}>Back to My Projects</Link>
      </div>
    );

  const live = project.status === 'published';
  const panel = (
    <>
      {tab === 'pages' && <PagesPanel ctx={ctx} />}
      {tab === 'content' && <ContentPanel ctx={ctx} />}
      {tab === 'design' && <DesignPanel ctx={ctx} />}
      {tab === 'theme' && <ThemePanel ctx={ctx} />}
      {tab === 'settings' && <SettingsPanel ctx={ctx} />}
    </>
  );

  const preview = (
    <GreetingSite site={site} pageIndex={safeIndex} onPageChange={onPageChange} editable selectedField={selected} onSelectField={(f) => { setSelected(f); }} />
  );

  const showSheet = !isDesktop && !!selected && (isTablet || mobileView === 'preview');

  return (
    <div className="flex h-dvh flex-col bg-zinc-100">
      {/* ---------------------------------------------------------- header */}
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line bg-white px-2.5 sm:gap-3 sm:px-4">
        <Link to="/projects" onClick={() => void flush()} className="rounded-xl p-2 text-zinc-600 transition hover:bg-zinc-100" aria-label="Back to projects">
          <ArrowLeft size={18} />
        </Link>
        <input
          value={project.projectName}
          maxLength={80}
          onChange={(e) => update((x) => ({ ...x, projectName: e.target.value }))}
          className="min-w-0 flex-1 truncate rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-sm font-extrabold text-ink transition hover:border-line focus:border-indigo-300 focus:bg-white focus:outline-none sm:max-w-xs sm:flex-none"
          aria-label="Project name"
        />
        <SaveBadge state={saveState} error={saveError} onRetry={() => void flush()} />
        <div className="ml-auto flex items-center gap-2">
          {isTablet && (
            <div className="hidden w-28 lg:block">
              <Segmented value={device} onChange={setDevice} options={[{ value: 'phone', label: <Smartphone size={15} className="mx-auto" /> }, { value: 'desktop', label: <Monitor size={15} className="mx-auto" /> }]} />
            </div>
          )}
          <Button size="sm" onClick={goPublish} loading={opening}>
            {opening ? null : live ? <Eye size={15} /> : <Rocket size={15} />}
            <span className="hidden sm:inline">{live ? 'Preview & publish changes' : 'Preview & Publish'}</span>
            <span className="sm:hidden">{live ? 'Update' : 'Publish'}</span>
          </Button>
        </div>
      </header>

      {!isTablet && (
        <div className="shrink-0 border-b border-line bg-white px-3 py-2">
          <Segmented value={mobileView} onChange={setMobileView} options={[{ value: 'edit', label: 'Edit' }, { value: 'preview', label: 'Live preview' }]} />
        </div>
      )}

      {/* ------------------------------------------------------------ body */}
      <div className="flex min-h-0 flex-1">
        {/* left rail + panel */}
        {(isTablet || mobileView === 'edit') && (
          <div className={cn('flex min-h-0 bg-white', isTablet ? 'w-[372px] shrink-0 border-r border-line' : 'w-full flex-col-reverse')}>
            <nav className={cn('flex shrink-0 bg-white', isTablet ? 'w-[72px] flex-col gap-1 border-r border-line p-2' : 'justify-around border-t border-line px-1 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]')} aria-label="Editor sections">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn('flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10.5px] font-bold transition', isTablet ? 'w-full' : 'flex-1', tab === t.id ? 'bg-indigo-50 text-indigo-700' : 'text-zinc-500 hover:bg-zinc-100 hover:text-ink')}
                  aria-current={tab === t.id}
                >
                  <t.icon size={19} />
                  {t.label}
                </button>
              ))}
            </nav>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain"><PageEnter key={tab}>{panel}</PageEnter></div>
          </div>
        )}

        {/* center preview */}
        {(isTablet || mobileView === 'preview') && (
          <main className="relative flex min-w-0 flex-1 flex-col">
            <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-line bg-white/80 px-3 py-2 no-scrollbar">
              {project.pages.map((p, i) => (
                <button key={p.id} onClick={() => ctx.setPageIndex(i)} className={cn('shrink-0 rounded-full px-3 py-1 text-xs font-bold transition', i === safeIndex ? 'bg-ink text-white' : 'bg-white text-zinc-600 ring-1 ring-line hover:ring-zinc-300')}>
                  {i + 1}. {p.title}
                </button>
              ))}
            </div>
            <div className="min-h-0 flex-1">
              {isTablet && device === 'phone' ? (
                <div className="flex h-full items-center justify-center p-5">
                  <PhoneFrame className="aspect-[9/18.6] h-full max-h-[820px] max-w-full">{preview}</PhoneFrame>
                </div>
              ) : isTablet ? (
                <div className="h-full p-5">
                  <div className="h-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/10">{preview}</div>
                </div>
              ) : (
                <div className="h-full">{preview}</div>
              )}
            </div>
          </main>
        )}

        {/* right: selected element (desktop) */}
        {isDesktop && (
          <aside className="w-[320px] shrink-0 overflow-y-auto overscroll-contain border-l border-line bg-white" aria-label="Selected element settings">
            <ElementPanel ctx={ctx} />
          </aside>
        )}
      </div>

      {/* element settings as bottom sheet on smaller screens */}
      <AnimatePresence>
        {showSheet && (
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'tween', duration: 0.22 }}
            className="fixed inset-x-0 bottom-0 z-40 max-h-[62dvh] overflow-y-auto rounded-t-3xl border-t border-line bg-white shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.35)] lg:left-auto lg:right-4 lg:bottom-4 lg:w-[340px] lg:rounded-3xl lg:border"
            role="dialog"
            aria-label={`Edit ${selected ? (FIELD_LABELS[selected] ?? selected) : ''}`}
          >
            <ElementPanel ctx={ctx} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
