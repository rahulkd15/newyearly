import { useEffect, useId, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, FolderOpen, LayoutDashboard, LayoutTemplate, LifeBuoy, LogOut, Menu, Plus, PlusCircle, Settings, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useProjects } from '@/context/ProjectsContext';
import { useToast } from '@/context/ToastContext';
import { Avatar, Logo, buttonClass } from '@/components/ui/primitives';
import { Popover } from '@/components/ui/overlays';
import { EASE, PageEnter } from '@/components/ui/motion';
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

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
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
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId={`nav-pill-${pillId}`} className="absolute inset-0 rounded-xl bg-indigo-50" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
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

function Notifications() {
  const { projects } = useProjects();
  const items = projects.slice(0, 6).map((p) => ({
    id: p.id,
    to: p.status === 'published' ? `/share/${p.id}` : `/editor/${p.id}`,
    title: p.status === 'published' ? `“${p.projectName}” is live` : `“${p.projectName}” is a draft`,
    sub: p.status === 'published' ? 'Anyone with the link or QR code can open it.' : 'Finish editing and publish when ready.',
    time: p.updatedAt,
  }));
  return (
    <Popover
      trigger={({ toggle }) => (
        <button onClick={toggle} className="relative rounded-xl border border-line bg-white p-2.5 text-zinc-600 shadow-sm transition hover:text-ink" aria-label="Notifications">
          <Bell size={18} />
          {items.length > 0 && <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-white" />}
        </button>
      )}
    >
      {(close) => (
        <div className="w-[min(20rem,calc(100vw-2rem))]">
          <p className="px-3 pt-2 pb-1 text-xs font-bold tracking-wide text-zinc-400 uppercase">Recent activity</p>
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-zinc-500">Nothing yet. Your project updates will show up here.</p>
          ) : (
            items.map((n) => (
              <Link key={n.id} to={n.to} onClick={close} className="block rounded-xl px-3 py-2.5 transition hover:bg-zinc-100">
                <p className="text-[13px] font-semibold text-ink">{n.title}</p>
                <p className="text-xs text-zinc-500">{n.sub}</p>
                <p className="mt-0.5 text-[11px] text-zinc-400">{timeAgo(n.time)}</p>
              </Link>
            ))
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

  const isHome = loc.pathname === '/dashboard';
  const title = isHome ? `Welcome back, ${profile?.displayName ?? ''}` : (TITLES[loc.pathname] ?? (loc.pathname.startsWith('/share') ? 'Share your website' : 'NEWYEARLY'));

  return (
    <div className="min-h-screen bg-paper">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-paper lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {drawer && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div className="absolute inset-0 bg-ink/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={() => setDrawer(false)} />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'tween', duration: 0.3, ease: EASE }} className="absolute inset-y-0 left-0 w-72 bg-paper shadow-2xl">
              <button onClick={() => setDrawer(false)} className="absolute top-5 right-4 rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100" aria-label="Close menu">
                <X size={18} />
              </button>
              <SidebarContent onNavigate={() => setDrawer(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/95 [transform:translateZ(0)]">
          <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-3 px-4 sm:px-8">
            <button onClick={() => setDrawer(true)} className="rounded-xl border border-line bg-white p-2.5 text-zinc-600 shadow-sm lg:hidden" aria-label="Open menu">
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
