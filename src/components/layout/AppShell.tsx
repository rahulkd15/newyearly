import { useEffect, useId, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, FolderOpen, LayoutDashboard, LayoutTemplate, LifeBuoy, LogOut, Menu, Pencil, Plus, PlusCircle, Rocket, Settings, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useProjects } from '@/context/ProjectsContext';
import { useToast } from '@/context/ToastContext';
import { Avatar, Logo, buttonClass } from '@/components/ui/primitives';
import { Popover } from '@/components/ui/overlays';
import { PageEnter } from '@/components/ui/motion';
import { timeAgo } from '@/lib/share';
import { cn } from '@/utils/cn';

const NAV = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/projects', label: 'My Projects', icon: FolderOpen },
  { to: '/create', label: 'Create New', icon: PlusCircle },
  { to: '/templates', label: 'Templates', icon: LayoutTemplate },
  { to: '/settings', label: 'Account Settings', icon: Settings },
  { to: '/help', label: 'Help & Support', icon: LifeBuoy },
];

const TITLES: Record<string, string> = {
  '/projects': 'My Projects',
  '/create': 'Create a website',
  '/templates': 'Templates',
  '/settings': 'Account Settings',
  '/help': 'Help & Support',
};

function SidebarContent({ onNavigate, slidingPill = false }: { onNavigate?: () => void; slidingPill?: boolean }) {
  const { profile, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const pillId = useId(); // separate id for the desktop sidebar and the phone drawer
  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pt-6 pb-8">
        <Link to="/dashboard" onClick={onNavigate} aria-label="NEWYEARLY home">
          <Logo />
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Main">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 active:scale-[0.98]',
                isActive ? 'text-indigo-700' : 'text-zinc-600 hover:bg-zinc-100 hover:text-ink',
                isActive && !slidingPill && 'bg-indigo-50',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && slidingPill && <motion.span layoutId={`nav-pill-${pillId}`} className="absolute inset-0 rounded-xl bg-indigo-50" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <Icon size={18} strokeWidth={2} className="relative" />
                <span className="relative">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="m-3 rounded-2xl border border-line bg-white p-3">
        <div className="flex items-center gap-3">
          <Avatar name={profile?.displayName ?? ''} src={profile?.photoURL} size={38} />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">{profile?.displayName}</p>
            <p className="truncate text-xs text-zinc-500">{profile?.email}</p>
          </div>
        </div>
        <button
          onClick={async () => {
            try {
              await logout();
              navigate('/', { replace: true });
            } catch {
              toast.error('Could not log out. Please try again.');
            }
          }}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-[13px] font-semibold text-zinc-600 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut size={15} /> Logout
        </button>
      </div>
    </div>
  );
}

const SEEN_KEY = 'newyearly:notifications-seen';
const readSeen = () => {
  try {
    return Number(localStorage.getItem(SEEN_KEY)) || 0;
  } catch {
    return 0;
  }
};

/** Bell: a short "recent activity" list built from your own projects. A dot means something changed since you last opened it. */
function Notifications() {
  const { projects } = useProjects();
  const [seen, setSeen] = useState(readSeen);
  const [since, setSince] = useState(seen); // what counted as "new" when the panel was opened
  const items = projects.slice(0, 6).map((p) => ({
    id: p.id,
    live: p.status === 'published',
    to: p.status === 'published' ? `/share/${p.id}` : `/editor/${p.id}`,
    title: p.status === 'published' ? `“${p.projectName}” is live` : `“${p.projectName}” is a draft`,
    sub: p.status === 'published' ? 'Anyone with the link or QR code can open it.' : 'Finish editing and publish when ready.',
    time: p.updatedAt,
  }));
  const unread = items.filter((n) => n.time > seen).length;

  const markSeen = () => {
    const now = Date.now();
    setSince(seen);
    setSeen(now);
    try {
      localStorage.setItem(SEEN_KEY, String(now));
    } catch {
      /* storage blocked: the dot just stays */
    }
  };

  return (
    <Popover
      flip={false}
      /* phones: the panel spans the screen under the header, so it can never be cut off at the edge */
      wrapperClassName="max-sm:static"
      className="max-sm:right-3 max-sm:left-3 max-sm:top-full max-sm:mt-2 sm:w-[23rem]"
      trigger={({ open, toggle }) => (
        <button
          onClick={() => {
            if (!open) markSeen();
            toggle();
          }}
          className="relative rounded-xl border border-line bg-white p-2.5 text-zinc-600 shadow-sm transition duration-200 hover:text-ink active:scale-95"
          aria-label={unread > 0 ? `Notifications, ${unread} new` : 'Notifications'}
          aria-expanded={open}
        >
          <Bell size={18} className={cn('origin-top transition-transform duration-300', open && 'rotate-12')} />
          {unread > 0 && <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-white" />}
        </button>
      )}
    >
      {(close) => (
        <div className="w-full">
          <div className="flex items-center justify-between px-3 pt-2.5 pb-2">
            <p className="text-sm font-extrabold text-ink">Recent activity</p>
            <Link to="/projects" onClick={close} className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View all</Link>
          </div>
          {items.length === 0 ? (
            <p className="px-3 pt-4 pb-6 text-center text-sm text-zinc-600">Nothing yet. Your project updates will show up here.</p>
          ) : (
            <div className="max-h-[min(22rem,60dvh)] overflow-y-auto overscroll-contain pb-1">
              {items.map((n) => (
                <Link key={n.id} to={n.to} onClick={close} className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-zinc-100 active:bg-zinc-100">
                  <span className={cn('mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full', n.live ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')}>
                    {n.live ? <Rocket size={16} /> : <Pencil size={16} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold text-ink">{n.title}</span>
                      {n.time > since && <span className="shrink-0 rounded-full bg-indigo-600 px-1.5 py-px text-[10px] font-bold text-white">NEW</span>}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-zinc-600">{n.sub}</span>
                    <span className="mt-1 block text-xs font-medium text-zinc-500">{timeAgo(n.time)}</span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </Popover>
  );
}

export default function AppShell() {
  const { profile } = useAuth();
  const loc = useLocation();
  const [drawer, setDrawer] = useState(false);
  useEffect(() => setDrawer(false), [loc.pathname]);
  // while the phone menu is open: Esc closes it and the page behind it does not scroll
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [drawer]);

  const isHome = loc.pathname === '/dashboard';
  const title = isHome ? `Welcome back, ${profile?.displayName ?? ''}` : (TITLES[loc.pathname] ?? (loc.pathname.startsWith('/share') ? 'Share your website' : 'NEWYEARLY'));

  return (
    <div className="min-h-screen bg-paper">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-paper lg:block">
        <SidebarContent slidingPill />
      </aside>

      {/* phone menu: always mounted and animated with CSS transforms, so opening / closing never waits on React */}
      <div
        aria-hidden={!drawer}
        className={cn(
          'fixed inset-0 z-50 transition-[visibility] duration-300 lg:hidden',
          drawer ? 'visible' : 'invisible pointer-events-none',
        )}
      >
        <div
          className={cn('absolute inset-0 bg-ink/40 transition-opacity duration-300 ease-out motion-reduce:transition-none', drawer ? 'opacity-100' : 'opacity-0')}
          onClick={() => setDrawer(false)}
        />
        <aside
          className={cn(
            'absolute inset-y-0 left-0 w-72 bg-paper shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none',
            drawer ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <button onClick={() => setDrawer(false)} className="absolute top-5 right-4 rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-100 active:scale-90" aria-label="Close menu">
            <X size={18} />
          </button>
          <SidebarContent onNavigate={() => setDrawer(false)} />
        </aside>
      </div>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/95 [transform:translateZ(0)]">
          <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-3 px-4 sm:px-8">
            <button onClick={() => setDrawer(true)} className="rounded-xl border border-line bg-white p-2.5 text-zinc-600 shadow-sm transition duration-200 active:scale-95 lg:hidden" aria-label="Open menu" aria-expanded={drawer}>
              <Menu size={18} />
            </button>
            <h1 className="min-w-0 flex-1 truncate text-lg font-extrabold tracking-tight text-ink sm:text-2xl">{title}</h1>
            <Notifications />
            {loc.pathname !== '/create' && (
              <Link to="/create" className={buttonClass('primary', 'md', 'px-3 sm:px-5')}>
                <Plus size={18} />
                <span className="hidden sm:inline">Create New Website</span>
              </Link>
            )}
            <Link to="/settings" aria-label="Account settings" className="hidden sm:block">
              <Avatar name={profile?.displayName ?? ''} src={profile?.photoURL} size={40} className="ring-2 ring-white" />
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-9">
          <PageEnter key={loc.pathname}>
            <Outlet />
          </PageEnter>
        </main>
      </div>
    </div>
  );
}
