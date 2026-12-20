import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserPopupRedirectResolver,
  browserSessionPersistence,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
  type Auth,
} from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';

const env = import.meta.env;

const config = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const isFirebaseConfigured = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);

const app = isFirebaseConfigured ? initializeApp(config) : null;

// App Check (optional): protects Firestore/Storage from abuse by non-genuine clients.
const appCheckKey = env.VITE_FIREBASE_APPCHECK_SITE_KEY as string | undefined;
if (app && appCheckKey) {
  try {
    if (env.DEV) (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    initializeAppCheck(app, { provider: new ReCaptchaV3Provider(appCheckKey), isTokenAutoRefreshEnabled: true });
  } catch (e) {
    console.warn('App Check could not be initialised', e);
  }
}

function createDb(): Firestore {
  if (!app) return null as unknown as Firestore;
  try {
    // Offline-tolerant cache that also works with several open tabs.
    return initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  } catch {
    return getFirestore(app);
  }
}

/**
 * Sign-in is remembered until the user presses Logout. The session is saved in the most durable storage the
 * browser offers (IndexedDB, then localStorage, and only as a last resort the current tab).
 */
function createAuth(): Auth {
  if (!app) return null as unknown as Auth;
  try {
    return initializeAuth(app, {
      persistence: [indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence],
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  } catch {
    return getAuth(app); // already initialised (hot reload)
  }
}

export const auth: Auth = createAuth();
export const db: Firestore = createDb();
export const storage: FirebaseStorage = app ? getStorage(app) : (null as unknown as FirebaseStorage);

export function friendlyError(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  const msg = (e as { message?: string })?.message ?? '';
  if (code.includes('permission-denied')) return 'You don’t have permission to do that.';
  if (code.includes('unavailable') || code.includes('network') || /offline|network/i.test(msg)) return 'Network problem - please check your connection and try again.';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return 'Sign-in was cancelled.';
  if (code === 'auth/popup-blocked') return 'Your browser blocked the sign-in popup.';
  if (code === 'auth/unauthorized-domain') return 'This domain is not authorised in Firebase Authentication settings.';
  if (code.includes('storage/unauthorized')) return 'Upload was not allowed. Check your Storage rules.';
  if (code.includes('storage/retry-limit')) return 'Upload timed out. Try a smaller image.';
  if (msg) return msg;
  return 'Something went wrong. Please try again.';
}
