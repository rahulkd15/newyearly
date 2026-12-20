import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import {
  GoogleAuthProvider,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '@/lib/firebase';
import { createProfile, deleteProfile, fetchProfile, touchLogin, updateDisplayName } from '@/lib/users';
import { deleteAllProjects } from '@/lib/projects';
import { deleteUserFiles } from '@/lib/upload';
import type { UserProfile } from '@/types';

type ProfileStatus = 'idle' | 'loading' | 'ready' | 'error';

interface AuthState {
  configured: boolean;
  /** true until Firebase has told us whether someone is signed in AND (if so) the profile lookup finished */
  loading: boolean;
  user: User | null;
  profile: UserProfile | null;
  profileStatus: ProfileStatus;
  signIn: () => Promise<void>;
  logout: () => Promise<void>;
  completeOnboarding: (displayName: string) => Promise<void>;
  renameProfile: (displayName: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
  retryProfile: () => void;
}

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileStatus, setProfileStatus] = useState<ProfileStatus>('idle');
  const touched = useRef<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) {
        setProfile(null);
        setProfileStatus('idle');
      } else {
        setProfileStatus('loading');
        // Ask the browser to keep this site's saved data (including the sign-in) even when the phone is low on storage.
        void navigator.storage?.persist?.().catch(() => undefined);
      }
      setAuthReady(true);
    });
  }, []);

  const loadProfile = useCallback(async (u: User) => {
    setProfileStatus('loading');
    try {
      const p = await fetchProfile(u.uid);
      setProfile(p);
      setProfileStatus('ready');
      if (p && touched.current !== u.uid) {
        touched.current = u.uid;
        touchLogin(u).catch(() => undefined);
      }
    } catch {
      setProfileStatus('error');
    }
  }, []);

  useEffect(() => {
    if (user && profileStatus === 'loading') void loadProfile(user);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const signIn = useCallback(async () => {
  const provider = new GoogleAuthProvider();

  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if ((e as { code?: string }).code === 'auth/popup-blocked') {
      await signInWithRedirect(auth, provider);
      return;
    }
    throw e;
  }
}, []);

  const logout = useCallback(async () => {
    touched.current = null;
    await signOut(auth);
  }, []);

  const completeOnboarding = useCallback(
    async (displayName: string) => {
      if (!user) throw new Error('Please sign in first.');
      const p = await createProfile(user, displayName);
      setProfile(p);
      setProfileStatus('ready');
    },
    [user],
  );

  const renameProfile = useCallback(
    async (displayName: string) => {
      if (!user) return;
      await updateDisplayName(user.uid, displayName);
      setProfile((p) => (p ? { ...p, displayName: displayName.trim(), updatedAt: Date.now() } : p));
    },
    [user],
  );

  const deleteAccount = useCallback(async () => {
    if (!user) return;
    // Fresh credentials are required by Firebase for account deletion - do it first so we never half-delete.
    await reauthenticateWithPopup(user, new GoogleAuthProvider());
    await deleteAllProjects(user.uid);
    await deleteUserFiles(user.uid);
    await deleteProfile(user.uid);
    await deleteUser(user);
    setProfile(null);
  }, [user]);

  const value = useMemo<AuthState>(
    () => ({
      configured: isFirebaseConfigured,
      loading: !authReady || (!!user && profileStatus === 'loading'),
      user,
      profile,
      profileStatus,
      signIn,
      logout,
      completeOnboarding,
      renameProfile,
      deleteAccount,
      retryProfile: () => user && void loadProfile(user),
    }),
    [authReady, user, profile, profileStatus, signIn, logout, completeOnboarding, renameProfile, deleteAccount, loadProfile],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside <AuthProvider>');
  return v;
}
