import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Monitor, Rocket, Save, Smartphone } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import GreetingSite from '@/components/greeting/GreetingSite';
import PhoneFrame from '@/components/ui/PhoneFrame';
import { Button, FullScreenLoader, Segmented, buttonClass } from '@/components/ui/primitives';
import { Modal } from '@/components/ui/overlays';
import { friendlyError } from '@/lib/firebase';
import { getProject, publishProject, saveProject, ValidationError } from '@/lib/projects';
import { toSite, validateForPublish } from '@/lib/validation';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Project } from '@/types';

export default function Preview() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading');
  const [device, setDevice] = useState<'phone' | 'desktop'>(window.innerWidth >= 1024 ? 'phone' : 'desktop');
  const [busy, setBusy] = useState<'save' | 'publish' | null>(null);
  const [problems, setProblems] = useState<string[] | null>(null);
  usePageTitle(project ? `Preview · ${project.projectName}` : 'Preview');

  useEffect(() => {
    if (!id || !user) return;
    getProject(id, user.uid)
      .then((p) => {
        setProject(p);
        setState(p ? 'ready' : 'missing');
      })
      .catch(() => setState('error'));
  }, [id, user]);

  const site = useMemo(() => (project ? toSite(project) : null), [project]);

  if (state === 'loading') return <FullScreenLoader label="Preparing preview…" />;
  if (state !== 'ready' || !project || !site)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper p-6 text-center">
        <AlertCircle className="text-rose-500" />
        <h1 className="text-xl font-bold">{state === 'missing' ? 'Project not found' : 'Could not load this project'}</h1>
        <Link to="/projects" className={buttonClass('primary')}>Back to My Projects</Link>
      </div>
    );

  const saveDraft = async () => {
    setBusy('save');
    try {
      await saveProject(project.id, project);
      toast.success('Draft saved');
      navigate('/projects');
    } catch (e) {
      toast.error(friendlyError(e));
      setBusy(null);
    }
  };

  const publish = async () => {
    const errs = validateForPublish(project);
    if (errs.length) return setProblems(errs);
    setBusy('publish');
    try {
      await publishProject(project);
      navigate(`/share/${project.id}`, { state: { justPublished: true } });
    } catch (e) {
      if (e instanceof ValidationError) setProblems(e.errors);
      else toast.error(friendlyError(e));
      setBusy(null);
    }
  };

  const live = project.status === 'published';

  return (
    <div className="flex h-dvh flex-col bg-zinc-950">
      <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-white/10 bg-zinc-900 px-3 py-2.5 sm:px-5">
        <Link to={`/editor/${project.id}`} className={buttonClass('ghost', 'sm', '!text-zinc-200 hover:!bg-white/10')}>
          <ArrowLeft size={15} /> <span className="hidden sm:inline">Back to Editor</span><span className="sm:hidden">Back</span>
        </Link>
        <div className="mx-1 min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-white">{project.projectName}</p>
          <p className="text-[11px] text-zinc-400">Preview · {live ? 'Published — publish again to update the live site' : 'Draft'}</p>
        </div>
        <div className="hidden w-44 lg:block">
          <Segmented value={device} onChange={setDevice} options={[{ value: 'phone', label: <Smartphone size={15} className="mx-auto" /> }, { value: 'desktop', label: <Monitor size={15} className="mx-auto" /> }]} />
        </div>
        <Button variant="secondary" size="sm" onClick={saveDraft} loading={busy === 'save'} disabled={!!busy}>
          <Save size={14} /> <span className="hidden sm:inline">Save Draft</span><span className="sm:hidden">Save</span>
        </Button>
        <Button size="sm" onClick={publish} loading={busy === 'publish'} disabled={!!busy}>
          <Rocket size={14} /> {live ? 'Publish changes' : 'Publish Website'}
        </Button>
      </header>

      <main className="relative min-h-0 flex-1">
        {device === 'phone' && window.innerWidth >= 1024 ? (
          <div className="flex h-full items-center justify-center p-5">
            <PhoneFrame className="h-full max-h-[780px] w-[370px] max-w-full">
              <GreetingSite site={site} />
            </PhoneFrame>
          </div>
        ) : (
          <GreetingSite site={site} />
        )}
      </main>

      <Modal open={!!problems} onClose={() => setProblems(null)} title="Almost there — a few things to fix" size="sm" footer={<Link to={`/editor/${project.id}`} className={buttonClass('primary')}>Go to editor</Link>}>
        <ul className="space-y-2.5">
          {problems?.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-zinc-700">
              <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber-500" /> {p}
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  );
}
