import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AlertTriangle, ExternalLink, KeyRound, Terminal } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ProjectsProvider } from '@/context/ProjectsContext';
import { Button, FullScreenLoader, Logo, buttonClass } from '@/components/ui/primitives';

export function SetupNotice({ compact }: { compact?: boolean }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-5">
      <div className="w-full max-w-xl rounded-3xl border border-line bg-white p-7 shadow-[0_30px_80px_-30px_rgba(28,26,36,0.25)] sm:p-9">
        <Logo />
        <div className="mt-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <KeyRound size={22} />
        </div>
        <h1 className="mt-4 font-display text-4xl font-semibold text-ink">Connect Firebase to continue</h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          NEWYEARLY uses real Firebase Authentication and Firestore. No Firebase credentials were found in this build, so sign-in and saved projects are switched off. Nothing is mocked.
        </p>
        <ol className="mt-5 space-y-3 text-sm text-zinc-700">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">1</span>
            <span>Create a Firebase project, enable <b>Google</b> sign-in, <b>Firestore</b> and (optionally) <b>Storage</b>.</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">2</span>
            <span>
              Copy <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-[12px]">.env.example</code> to <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-[12px]">.env</code> and paste your web-app config values.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">3</span>
            <span className="flex flex-wrap items-center gap-1.5">
              Deploy the rules, then rebuild: <Terminal size={14} className="text-zinc-400" />
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-[12px]">firebase deploy --only firestore:rules,storage</code>
            </span>
          </li>
        </ol>
        <p className="mt-5 text-xs text-zinc-500">The full walkthrough is in README.md.</p>
        {!compact && (
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/" className={buttonClass('secondary')}>Back to home</Link>
            <Link to="/demo/midnight-gold" className={buttonClass('soft')}>
              <ExternalLink size={16} /> See a template demo
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/** Wraps every signed-in page: auth + profile checks, then shares one projects listener. */
export function ProtectedLayout() {
  const { configured, loading, user, profile, profileStatus, retryProfile, logout } = useAuth();
  const loc = useLocation();
  if (!configured) return <SetupNotice />;
  if (loading) return <FullScreenLoader label="Checking your session…" />;
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname + loc.search }} />;
  if (profileStatus === 'error')
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper p-5">
        <div className="max-w-sm rounded-3xl border border-line bg-white p-8 text-center shadow-lg">
          <AlertTriangle className="mx-auto text-amber-500" />
          <h1 className="mt-3 text-lg font-bold">We couldn’t load your profile</h1>
          <p className="mt-1 text-sm text-zinc-500">Please check your connection and try again.</p>
          <div className="mt-5 flex justify-center gap-2">
            <Button onClick={retryProfile}>Try again</Button>
            <Button variant="secondary" onClick={() => void logout()}>Log out</Button>
          </div>
        </div>
      </div>
    );
  if (!profile) return <Navigate to="/onboarding" replace state={{ from: loc.pathname + loc.search }} />;
  return (
    <ProjectsProvider>
      <Outlet />
    </ProjectsProvider>
  );
}
