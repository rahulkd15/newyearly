import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, LogOut, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { friendlyError } from '@/lib/firebase';
import { validateDisplayName } from '@/lib/users';
import { formatDate } from '@/lib/share';
import { Avatar, Button, Field, Input } from '@/components/ui/primitives';
import { Modal } from '@/components/ui/overlays';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Settings() {
  usePageTitle('Account Settings');
  const { profile, renameProfile, logout, deleteAccount } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [name, setName] = useState(profile?.displayName ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [delOpen, setDelOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);
  if (!profile) return null;

  const dirty = name.trim() !== profile.displayName;
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validateDisplayName(name);
    if (v) return setError(v);
    setSaving(true);
    try {
      await renameProfile(name);
      toast.success('Display name updated');
    } catch (err) {
      toast.error(friendlyError(err));
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      toast.success('Your account and data have been deleted.');
      navigate('/', { replace: true });
    } catch (e) {
      toast.error(friendlyError(e));
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <form onSubmit={save} className="rounded-3xl border border-line bg-white p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-ink">Profile</h2>
        <div className="mt-6 flex items-center gap-5">
          <Avatar name={profile.displayName} src={profile.photoURL} size={80} className="ring-4 ring-indigo-50" />
          <div>
            <p className="text-sm font-semibold text-ink">Profile photo</p>
            <p className="mt-0.5 max-w-xs text-xs leading-relaxed text-zinc-500">Synced from your Google account. Change it there and it updates here the next time you sign in.</p>
          </div>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="Display name" error={error} className="sm:col-span-2">
            <Input value={name} maxLength={40} invalid={!!error} onChange={(e) => { setName(e.target.value); setError(null); }} />
          </Field>
          <Field label="Google email" hint="Read-only - managed by Google.">
            <Input value={profile.email} readOnly disabled />
          </Field>
          <Field label="Account created">
            <Input value={formatDate(profile.createdAt)} readOnly disabled />
          </Field>
        </div>
        <div className="mt-6 flex justify-end">
          <Button type="submit" loading={saving} disabled={!dirty}><Save size={16} /> Save changes</Button>
        </div>
      </form>

      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-lg font-extrabold text-ink">Session</h2>
          <p className="mt-1 text-sm text-zinc-500">Sign out of NEWYEARLY on this device.</p>
        </div>
        <Button variant="secondary" onClick={async () => { await logout(); navigate('/', { replace: true }); }}><LogOut size={16} /> Logout</Button>
      </div>

      <div className="rounded-3xl border border-rose-200 bg-rose-50/40 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={20} />
          <div className="flex-1">
            <h2 className="text-lg font-extrabold text-rose-700">Delete account</h2>
            <p className="mt-1 text-sm leading-relaxed text-rose-900/70">Permanently deletes your profile, every project, and all published websites (their links and QR codes stop working). Photos you uploaded are kept by our image host and may stay reachable by their direct link. This can’t be undone.</p>
            <Button variant="danger" className="mt-4" onClick={() => { setConfirmText(''); setDelOpen(true); }}>Delete my account</Button>
          </div>
        </div>
      </div>

      <Modal
        open={delOpen}
        onClose={() => !deleting && setDelOpen(false)}
        title="Delete your account?"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDelOpen(false)} disabled={deleting}>Cancel</Button>
            <Button variant="danger" disabled={confirmText !== 'DELETE'} loading={deleting} onClick={remove}>Delete everything</Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-zinc-600">
          For security, Google will ask you to confirm it’s you in a popup. Then your data is deleted. Type <b className="text-ink">DELETE</b> to continue.
        </p>
        <Input className="mt-4" value={confirmText} onChange={(e) => setConfirmText(e.target.value)} placeholder="DELETE" aria-label="Type DELETE to confirm" autoComplete="off" />
      </Modal>
    </div>
  );
}
