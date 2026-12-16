import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, EyeOff, Pencil, PartyPopper, Rocket, Trash2 } from 'lucide-react';
import { useProjects } from '@/context/ProjectsContext';
import { useToast } from '@/context/ToastContext';
import SharePanel from '@/components/share/SharePanel';
import { useProjectActions } from '@/components/projects/useProjectActions';
import { Badge, Button, Skeleton, buttonClass } from '@/components/ui/primitives';
import { friendlyError } from '@/lib/firebase';
import { publishProject, ValidationError } from '@/lib/projects';
import { formatDate } from '@/lib/share';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Share() {
  usePageTitle('Share your website');
  const { id } = useParams();
  const loc = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const { projects, loading } = useProjects();
  const { actions, dialogs } = useProjectActions();
  const [busy, setBusy] = useState(false);
  const project = projects.find((p) => p.id === id);
  const justPublished = (loc.state as { justPublished?: boolean } | null)?.justPublished;
  // right after publishing, give the real-time listener a moment to deliver the new status
  const [grace, setGrace] = useState(!!justPublished);
  useEffect(() => {
    if (!grace) return;
    const t = window.setTimeout(() => setGrace(false), 4000);
    return () => window.clearTimeout(t);
  }, [grace]);

  if (loading || (grace && project && project.status !== 'published')) return <Skeleton className="mx-auto h-96 max-w-3xl" />;
  if (!project)
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-line bg-white p-10 text-center">
        <h2 className="text-xl font-bold">Project not found</h2>
        <p className="mt-1 text-sm text-zinc-500">It may have been deleted, or it belongs to another account.</p>
        <Link to="/projects" className={buttonClass('primary', 'md', 'mt-6')}>Go to My Projects</Link>
      </div>
    );

  const live = project.status === 'published' && !!project.slug;

  const publishNow = async () => {
    setBusy(true);
    try {
      await publishProject(project);
      toast.success('Your website is live!');
    } catch (e) {
      if (e instanceof ValidationError) {
        toast.error(e.errors[0]);
        navigate(`/editor/${project.id}`);
      } else toast.error(friendlyError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/projects" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-ink">
        <ArrowLeft size={15} /> My Projects
      </Link>

      {justPublished && live && (
        <div className="mb-6 flex items-center gap-4 rounded-3xl bg-indigo-600 p-6 text-white">
          <PartyPopper size={34} className="shrink-0 text-[#f6d98a]" />
          <div>
            <h2 className="font-display text-3xl leading-tight font-semibold">Your website is live!</h2>
            <p className="mt-0.5 text-sm text-indigo-100">Share the link or QR code below - {project.recipientName || 'your recipient'} can open it instantly, no sign-in needed.</p>
          </div>
        </div>
      )}

      <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-extrabold text-ink">{project.projectName}</h1>
            <p className="mt-0.5 text-sm text-zinc-500">For {project.recipientName || '-'}{project.publishedAt && live ? ` · Published ${formatDate(project.publishedAt)}` : ''}</p>
          </div>
          <Badge tone={live ? 'green' : 'amber'}>{live ? 'Published' : 'Draft'}</Badge>
        </div>

        {live && project.slug ? (
          <div className="mt-7">
            <SharePanel slug={project.slug} title={project.websiteTitle} recipient={project.recipientName} />
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              <Link to={`/editor/${project.id}`} className={buttonClass('secondary', 'sm')}><Pencil size={14} /> Edit website</Link>
              <Button variant="secondary" size="sm" onClick={() => actions.askUnpublish(project)}><EyeOff size={14} /> Unpublish</Button>
              <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50 hover:text-rose-700" onClick={() => actions.askDelete(project)}><Trash2 size={14} /> Delete</Button>
              <p className="basis-full text-xs text-zinc-500 sm:ml-auto sm:basis-auto">Changed something? Open the editor and press “Publish changes”. The link stays the same.</p>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
            <CheckCircle2 className="mx-auto text-zinc-300" size={34} />
            <h2 className="mt-3 text-lg font-bold text-ink">This website isn’t published yet</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-zinc-500">
              {project.slug ? 'It was unpublished, so its link currently shows an “unavailable” page. Publish again to bring the same link back.' : 'Publish to get a unique link and QR code that anyone can open - no login required.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link to={`/preview/${project.id}`} className={buttonClass('secondary')}>Preview first</Link>
              <Button onClick={publishNow} loading={busy}><Rocket size={16} /> Publish now</Button>
            </div>
          </div>
        )}
      </section>
      {dialogs}
    </div>
  );
}
