import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { friendlyError } from '@/lib/firebase';
import { Button, FullScreenLoader, Logo } from '@/components/ui/primitives';
import { SetupNotice } from '@/components/routing/Guards';
import ThemeThumb from '@/components/greeting/ThemeThumb';
import { usePageTitle } from '@/hooks/usePageTitle';

export function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

const STARS = Array.from({ length: 22 }, (_, i) => ({
  l: (i * 47) % 100,
  t: (i * 31 + 7) % 100,
  s: 6 + ((i * 7) % 14),
  d: (i % 7) * 0.7,
}));

export default function Login() {
  usePageTitle('Sign in');
  const { configured, loading, user, profile, signIn } = useAuth();
  const loc = useLocation();
  const from = (loc.state as { from?: string } | null)?.from;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) setBusy(false);
  }, [user]);

  if (!configured) return <SetupNotice />;
  if (loading) return <FullScreenLoader />;
  if (user && profile) return <Navigate to={from && from !== '/login' ? from : '/dashboard'} replace />;
  if (user && !profile) return <Navigate to="/onboarding" replace state={{ from }} />;

  const go = async () => {
    setBusy(true);
    setError(null);
    try {
      await signIn();
    } catch (e) {
      setError(friendlyError(e));
      setBusy(false);
    }
  };

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#13103a]">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_10%,rgba(99,102,241,0.35),transparent),radial-gradient(60%_50%_at_90%_90%,rgba(246,217,138,0.14),transparent)]" />
      {STARS.map((s, i) => (
        <span key={i} className="pointer-events-none absolute text-[#f6d98a]" style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: s.s, opacity: 0.35, animation: `drift ${6 + (i % 5)}s ease-in-out ${s.d}s infinite` }} aria-hidden>
          ✦
        </span>
      ))}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:px-10">
        <div className="hidden lg:block">
          <Logo light />
          <h2 className="mt-10 font-display text-6xl leading-[1.02] font-semibold text-white">
            Create Something Special.
            <br />
            <em className="text-[#f6d98a]">Share Something Beautiful.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-indigo-100/80">
            Build a personal, multi-page New Year 2027 greeting website for someone you love — no code, no designer, just your words.
          </p>
          <div className="mt-9 grid max-w-md grid-cols-2 gap-4">
            <div className="-rotate-2 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <ThemeThumb themeId="midnight-gold" />
            </div>
            <div className="mt-6 rotate-2 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <ThemeThumb themeId="romantic-hearts" name="Ananya" />
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="rounded-[28px] bg-white p-7 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] sm:p-9">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 lg:mt-0">
              <Sparkles size={13} /> New Year 2027
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink">Welcome to NEWYEARLY</h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">Sign in to create, edit and share your greeting websites. It takes one click.</p>

            <Button variant="secondary" size="lg" className="mt-7 w-full gap-3 !border-zinc-300" onClick={go} loading={busy}>
              {!busy && <GoogleIcon />}
              Continue with Google
            </Button>
            {error && <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">{error}</p>}

            <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-zinc-50 p-3.5 text-xs leading-relaxed text-zinc-500">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
              <span>We only use your Google name, email and photo to set up your account. The people you send greetings to never need to sign in.</span>
            </div>
            <p className="mt-6 text-center text-xs text-zinc-500">
              By continuing you agree to our{' '}
              <Link to="/terms" className="font-semibold text-indigo-600 hover:underline">Terms</Link> and{' '}
              <Link to="/privacy" className="font-semibold text-indigo-600 hover:underline">Privacy Policy</Link>.
            </p>
          </div>
          <p className="mt-5 text-center text-sm text-indigo-100/70">
            <Link to="/" className="hover:text-white">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
