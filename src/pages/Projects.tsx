import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, SearchX } from 'lucide-react';
import { useProjects } from '@/context/ProjectsContext';
import ProjectCard from '@/components/projects/ProjectCard';
import { useProjectActions } from '@/components/projects/useProjectActions';
import { EmptyState, Input, Segmented, buttonClass } from '@/components/ui/primitives';
import { NoProjects, ProjectSkeletons } from './Dashboard';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Rise } from '@/components/ui/motion';

type Filter = 'all' | 'draft' | 'published';
type Sort = 'updated' | 'oldest' | 'name';

export default function Projects() {
  usePageTitle('My Projects');
  const { projects, loading, error } = useProjects();
  const { actions, dialogs } = useProjectActions();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('updated');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const out = projects.filter((p) => (filter === 'all' || p.status === filter) && (!term || `${p.projectName} ${p.recipientName} ${p.senderName}`.toLowerCase().includes(term)));
    out.sort((a, b) => (sort === 'name' ? a.projectName.localeCompare(b.projectName) : sort === 'oldest' ? a.updatedAt - b.updatedAt : b.updatedAt - a.updatedAt));
    return out;
  }, [projects, q, filter, sort]);

  return (
    <div>
      <div className="mb-7 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-400" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by project or recipient name…" className="pl-10" aria-label="Search projects" />
        </div>
        <Segmented<Filter>
          className="lg:w-72"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All' },
            { value: 'draft', label: 'Draft' },
            { value: 'published', label: 'Published' },
          ]}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-11 rounded-xl border border-line bg-white px-3.5 text-sm font-medium text-ink shadow-sm focus:ring-4 focus:ring-indigo-100 focus:outline-none" aria-label="Sort projects">
          <option value="updated">Recently updated</option>
          <option value="oldest">Least recently updated</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      {error ? (
        <p className="rounded-2xl bg-rose-50 p-4 text-sm font-medium text-rose-700">{error}</p>
      ) : loading ? (
        <ProjectSkeletons count={6} />
      ) : projects.length === 0 ? (
        <NoProjects />
      ) : list.length === 0 ? (
        <EmptyState
          icon={<SearchX size={28} />}
          title="Nothing matches"
          text="Try a different search term or filter."
          action={<button className={buttonClass('secondary')} onClick={() => { setQ(''); setFilter('all'); }}>Clear filters</button>}
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-zinc-500">{list.length} project{list.length === 1 ? '' : 's'}</p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p, i) => (
              <Rise key={p.id} index={i} className="h-full">
                <ProjectCard project={p} actions={actions} />
              </Rise>
            ))}
            <Link to="/create" className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-zinc-300 text-zinc-500 transition hover:border-indigo-400 hover:bg-indigo-50/50 hover:text-indigo-600">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm"><Plus size={22} /></span>
              <span className="text-sm font-bold">Create new website</span>
            </Link>
          </div>
        </>
      )}
      {dialogs}
    </div>
  );
}
