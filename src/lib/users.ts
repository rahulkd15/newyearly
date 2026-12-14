import { doc, getDoc, serverTimestamp, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from './firebase';
import { toMillis, str } from './validation';
import type { UserProfile } from '@/types';

export async function fetchProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    uid,
    email: str(d.email, 200),
    displayName: str(d.displayName, 40),
    photoURL: str(d.photoURL, 1000),
    createdAt: toMillis(d.createdAt),
    updatedAt: toMillis(d.updatedAt),
    lastLoginAt: toMillis(d.lastLoginAt),
  };
}

export async function createProfile(user: User, displayName: string): Promise<UserProfile> {
  const name = displayName.trim();
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    email: user.email ?? '',
    displayName: name,
    photoURL: user.photoURL ?? '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  });
  const now = Date.now();
  return { uid: user.uid, email: user.email ?? '', displayName: name, photoURL: user.photoURL ?? '', createdAt: now, updatedAt: now, lastLoginAt: now };
}

export async function touchLogin(user: User) {
  await updateDoc(doc(db, 'users', user.uid), {
    lastLoginAt: serverTimestamp(),
    photoURL: user.photoURL ?? '',
    email: user.email ?? '',
  });
}

export async function updateDisplayName(uid: string, displayName: string) {
  await updateDoc(doc(db, 'users', uid), { displayName: displayName.trim(), updatedAt: serverTimestamp() });
}

export async function deleteProfile(uid: string) {
  await deleteDoc(doc(db, 'users', uid));
}

export function validateDisplayName(name: string): string | null {
  const n = name.trim();
  if (n.length < 2) return 'Please use at least 2 characters.';
  if (n.length > 40) return 'Please keep it under 40 characters.';
  return null;
}
