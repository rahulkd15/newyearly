import { Link } from 'react-router-dom';
import { ArrowRight, FileEdit, FolderOpen, Globe2, Plus, Sparkles } from 'lucide-react';
import { useProjects } from '@/context/ProjectsContext';
import ProjectCard from '@/components/projects/ProjectCard';
import { useProjectActions } from '@/components/projects/useProjectActions';
import { EmptyState, Skeleton, buttonClass } from '@/components/ui/primitives';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Rise } from '@/components/ui/motion';

export function ProjectSkeletons({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-line bg-white">
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="mt-4 h-9 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function NoProjects() {
  return (
    <EmptyState
      icon={<Sparkles size={28} />}
      title="No wishes created yet."
      text="Create your first New Year website and make someone's day special."
      action={
        <Link to="/create" className={buttonClass('primary', 'lg')}>
          <Plus size={18} /> Create Your First Website
        </Link>
      }
    />
  );
}

export default function Dashboard() {
  usePageTitle('Dashboard');
  const { projects, loading, error } = useProjects();
  const { actions, dialogs } = useProjectActions();
  const published = projects.filter((p) => p.status === 'published').length;
  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FolderOpen, tone: 'bg-indigo-50 text-indigo-600' },
    { label: 'Published Websites', value: published, icon: Globe2, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'Draft Projects', value: projects.length - published, icon: FileEdit, tone: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-10">
      <section aria-label="Statistics" className="grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Rise key={s.label} index={i}>
          <div className="flex items-center gap-4 rounded-3xl border border-line bg-white p-5">
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.tone}`}>
              <s.icon size={22} />
            </span>
            <div>
              {loading ? <Skeleton className="h-8 w-10" /> : <p className="text-3xl leading-none font-extrabold tracking-tight text-ink">{s.value}</p>}
              <p className="mt-1.5 text-sm font-medium text-zinc-500">{s.label}</p>
            </div>
          </div>
          </Rise>
        ))}
      </section>

      <section aria-labelledby="recent">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 id="recent" className="text-xl font-extrabold tracking-tight text-ink">Recent projects</h2>
          {projects.length > 6 && (
            <Link to="/projects" className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View all {projects.length} <ArrowRight size={15} />
            </Link>
          )}
        </div>
        {error ? (
          <p className="rounded-2xl bg-rose-50 p-4 text-sm font-medium text-rose-700">{error}</p>
        ) : loading ? (
          <ProjectSkeletons />
        ) : projects.length === 0 ? (
          <NoProjects />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 6).map((p, i) => (
              <Rise key={p.id} index={i} className="h-full">
                <ProjectCard project={p} actions={actions} />
              </Rise>
            ))}
          </div>
        )}
      </section>
      {dialogs}
    </div>
  );
}
