import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { friendlyError } from '@/lib/firebase';
import { validateDisplayName } from '@/lib/users';
import { Avatar, Button, Field, FullScreenLoader, Input, Logo } from '@/components/ui/primitives';
import { SetupNotice } from '@/components/routing/Guards';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Onboarding() {
  usePageTitle('Set up your profile');
  const { configured, loading, user, profile, completeOnboarding, logout } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const toast = useToast();
  const from = (loc.state as { from?: string } | null)?.from;
  const [name, setName] = useState((user?.displayName ?? '').slice(0, 40));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!configured) return <SetupNotice />;
  if (loading) return <FullScreenLoader />;
  if (!user) return <Navigate to="/login" replace />;
  if (profile) return <Navigate to={from && from !== '/onboarding' ? from : '/dashboard'} replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validateDisplayName(name);
    if (v) return setError(v);
    setBusy(true);
    try {
      await completeOnboarding(name);
      toast.success(`Welcome aboard, ${name.trim()}!`);
      navigate(from && from !== '/onboarding' ? from : '/dashboard', { replace: true });
    } catch (err) {
      setError(friendlyError(err));
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-[28px] border border-line bg-white p-8 shadow-[0_30px_80px_-30px_rgba(28,26,36,0.25)]">
        <Logo />
        <div className="mt-8 flex items-center gap-4">
          <Avatar name={name} src={user.photoURL ?? undefined} size={64} className="ring-4 ring-indigo-50" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{user.email}</p>
            <p className="text-xs text-zinc-500">Signed in with Google</p>
          </div>
        </div>
        <h1 className="mt-6 font-display text-4xl font-semibold text-ink">What should we call you?</h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500">This is the name shown across your dashboard. You can change it any time in settings.</p>
        <Field label="Display name" error={error} className="mt-6">
          <Input
            autoFocus
            value={name}
            maxLength={40}
            invalid={!!error}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="e.g. Aarav"
            autoComplete="nickname"
          />
        </Field>
        <Button type="submit" size="lg" className="mt-6 w-full" loading={busy}>
          Continue to dashboard <ArrowRight size={18} />
        </Button>
        <button type="button" onClick={() => void logout()} className="mt-4 w-full text-center text-xs font-medium text-zinc-500 hover:text-ink">
          Not you? Sign out
        </button>
      </form>
    </div>
  );
}
