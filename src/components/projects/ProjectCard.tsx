import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Copy, CopyPlus, Eye, MoreHorizontal, Pencil, QrCode, Share2, Trash2, EyeOff } from 'lucide-react';
import ThemeThumb from '@/components/greeting/ThemeThumb';
import { Badge, buttonClass } from '@/components/ui/primitives';
import { MenuList, Popover } from '@/components/ui/overlays';
import { getTheme } from '@/data/themes';
import { timeAgo } from '@/lib/share';
import type { Project } from '@/types';
import type { ProjectActions } from './useProjectActions';

function ProjectCard({ project: p, actions }: { project: Project; actions: ProjectActions }) {
  const theme = getTheme(p.themeId);
  const live = p.status === 'published';
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-white shadow-[0_1px_2px_rgba(28,26,36,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-22px_rgba(28,26,36,0.3)]">
      <Link to={`/editor/${p.id}`} className="relative block overflow-hidden rounded-t-3xl" aria-label={`Edit ${p.projectName}`}>
        <ThemeThumb themeId={p.themeId} name={p.recipientName} className="transition duration-500 group-hover:scale-[1.03]" />
        <Badge tone={live ? 'green' : 'amber'} className="absolute top-3 left-3 bg-white/95 shadow-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          {live ? 'Published' : 'Draft'}
        </Badge>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-ink">{p.projectName}</h3>
            <p className="mt-0.5 truncate text-sm text-zinc-500">For {p.recipientName || '-'}</p>
          </div>
          <Popover
            trigger={({ toggle }) => (
              <button onClick={toggle} className="-mr-2 rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-ink" aria-label={`More options for ${p.projectName}`}>
                <MoreHorizontal size={18} />
              </button>
            )}
          >
            {(close) => (
              <MenuList
                close={close}
                items={[
                  { label: 'Duplicate', icon: <CopyPlus size={15} />, onClick: () => void actions.duplicate(p) },
                  { label: 'Copy share link', icon: <Copy size={15} />, hidden: !live, onClick: () => void actions.copyLink(p) },
                  { label: 'View QR code', icon: <QrCode size={15} />, hidden: !live, onClick: () => actions.showQr(p) },
                  { label: 'Unpublish', icon: <EyeOff size={15} />, hidden: !live, onClick: () => actions.askUnpublish(p) },
                  { label: 'Delete', icon: <Trash2 size={15} />, danger: true, onClick: () => actions.askDelete(p) },
                ]}
              />
            )}
          </Popover>
        </div>
        <dl className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
          <dt className="sr-only">Theme</dt>
          <dd className="font-semibold text-zinc-600">{theme.name}</dd>
          <dd aria-hidden>·</dd>
          <dt className="sr-only">Last edited</dt>
          <dd>Edited {timeAgo(p.updatedAt)}</dd>
        </dl>
        <div className="mt-5 flex items-center gap-2">
          <Link to={`/editor/${p.id}`} className={buttonClass('dark', 'sm', 'flex-1')}>
            <Pencil size={14} /> Edit
          </Link>
          <Link to={`/preview/${p.id}`} className={buttonClass('secondary', 'sm')} aria-label="Preview">
            <Eye size={14} /> Preview
          </Link>
          <Link to={`/share/${p.id}`} className={buttonClass('soft', 'sm', 'px-3')} aria-label="Share">
            <Share2 size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default memo(ProjectCard);
