import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import { deleteProjectFiles } from './upload';
import {
  clean,
  makeSlug,
  parseProject,
  parsePublished,
  sanitizeEditable,
  validateForPublish,
} from './validation';
import { buildDefaultPages, defaultDesignSettings, uid } from '@/data/defaults';
import { getTheme } from '@/data/themes';
import type { EditableProject, Project, PublishedSite, Relationship } from '@/types';

export class ValidationError extends Error {
  errors: string[];
  constructor(errors: string[]) {
    super(errors[0] ?? 'Please complete the required fields.');
    this.errors = errors;
  }
}
class SlugTakenError extends Error {}

export interface NewProjectInput {
  projectName: string;
  websiteTitle: string;
  senderName: string;
  recipientName: string;
  relationship: Relationship;
  description: string;
  themeId: string;
  pageCount: number;
}

export function subscribeProjects(ownerId: string, onData: (p: Project[]) => void, onError: (e: Error) => void): Unsubscribe {
  // Single-field query: no composite index needed. Sorting happens client side.
  const q = query(collection(db, 'projects'), where('ownerId', '==', ownerId));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => parseProject(d.id, d.data())).sort((a, b) => b.updatedAt - a.updatedAt)),
    onError,
  );
}

export async function getProject(id: string, ownerId: string): Promise<Project | null> {
  try {
    const snap = await getDoc(doc(db, 'projects', id));
    if (!snap.exists()) return null;
    const p = parseProject(snap.id, snap.data());
    return p.ownerId === ownerId ? p : null;
  } catch (e) {
    if ((e as { code?: string }).code === 'permission-denied') return null; // missing or not yours
    throw e;
  }
}

export async function createProject(ownerId: string, input: NewProjectInput): Promise<string> {
  const ref = doc(collection(db, 'projects'));
  const editable = sanitizeEditable({
    projectName: input.projectName,
    websiteTitle: input.websiteTitle,
    recipientName: input.recipientName,
    senderName: input.senderName,
    relationship: input.relationship,
    description: input.description,
    themeId: input.themeId,
    pages: buildDefaultPages(input.relationship, input.description, input.pageCount),
    designSettings: defaultDesignSettings(input.themeId),
  });
  await setDoc(ref, {
    ...editable,
    ownerId,
    slug: null,
    status: 'draft',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    publishedAt: null,
  });
  return ref.id;
}

export async function saveProject(id: string, data: EditableProject) {
  await updateDoc(doc(db, 'projects', id), { ...sanitizeEditable(data), updatedAt: serverTimestamp() });
}

export async function duplicateProject(p: Project): Promise<string> {
  const ref = doc(collection(db, 'projects'));
  const editable = sanitizeEditable({
    projectName: `${p.projectName} (copy)`.slice(0, 80),
    websiteTitle: p.websiteTitle,
    recipientName: p.recipientName,
    senderName: p.senderName,
    relationship: p.relationship,
    description: p.description,
    themeId: p.themeId,
    pages: p.pages.map((pg) => ({ ...pg, id: uid('p') })),
    designSettings: p.designSettings,
  });
  await setDoc(ref, {
    ...editable,
    ownerId: p.ownerId,
    slug: null,
    status: 'draft',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    publishedAt: null,
  });
  return ref.id;
}

function publicPayload(p: Project, slug: string, e: EditableProject) {
  return {
    slug,
    projectId: p.id,
    ownerId: p.ownerId,
    websiteTitle: e.websiteTitle,
    recipientName: e.recipientName,
    senderName: e.senderName,
    themeId: e.themeId,
    pages: e.pages,
    designSettings: e.designSettings,
  };
}

/**
 * Publishes (or re-publishes) a project:
 * validates → writes a public snapshot at published/{slug} → marks the private project as published.
 * The slug is created once and stays stable, so QR codes keep working after edits.
 */
export async function publishProject(p: Project): Promise<string> {
  const errors = validateForPublish(p);
  if (errors.length) throw new ValidationError(errors);
  const e = sanitizeEditable(p);
  const projRef = doc(db, 'projects', p.id);
  let slug = p.slug;

  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = slug ?? makeSlug(e.recipientName);
    try {
      await runTransaction(db, async (tx) => {
        const pubRef = doc(db, 'published', candidate);
        const existing = await tx.get(pubRef);
        if (existing.exists() && existing.data().projectId !== p.id) throw new SlugTakenError();
        tx.set(pubRef, {
          ...clean(publicPayload(p, candidate, e)),
          publishedAt: existing.exists() ? existing.data().publishedAt : serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        tx.update(projRef, {
          ...e,
          slug: candidate,
          status: 'published',
          ...(p.status === 'published' && p.publishedAt ? {} : { publishedAt: serverTimestamp() }),
          updatedAt: serverTimestamp(),
        });
      });
      return candidate;
    } catch (err) {
      if (err instanceof SlugTakenError) {
        slug = null;
        continue;
      }
      throw err;
    }
  }
  throw new Error('Could not generate a unique link. Please try again.');
}

/**
 * Content-free placeholder kept at published/{slug}. The link stays owned by this user,
 * so nobody else can publish their own page on an old link or QR code.
 */
function placeholder(p: Project, slug: string, websiteTitle: string) {
  return {
    slug,
    projectId: p.id,
    ownerId: p.ownerId,
    websiteTitle,
    recipientName: '',
    senderName: '',
    themeId: p.themeId,
    pages: [{ id: 'removed', type: 'welcome' }],
    designSettings: {},
  };
}

/** Immediately removes public access. The private project stays with its owner as a draft. */
export async function unpublishProject(p: Project) {
  const projRef = doc(db, 'projects', p.id);
  await runTransaction(db, async (tx) => {
    if (p.slug) {
      const pubRef = doc(db, 'published', p.slug);
      const existing = await tx.get(pubRef);
      if (existing.exists() && existing.data().projectId === p.id) {
        tx.set(pubRef, {
          ...placeholder(p, p.slug, 'Unavailable website'),
          unpublished: true,
          publishedAt: existing.data().publishedAt ?? serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    tx.update(projRef, { status: 'draft', updatedAt: serverTimestamp() });
  });
}

/**
 * Deletes a project for good.
 * leaveNotice (default): the public link is NOT erased. Its content is wiped and replaced by a tiny
 * "deleted" notice that only remembers the theme, so anyone opening the old link sees a themed
 * "this website was deleted" page instead of a blank error. Nothing of the greeting itself is kept.
 */
export async function deleteProject(p: Project, opts: { leaveNotice?: boolean } = {}) {
  const leaveNotice = opts.leaveNotice ?? true;
  const projRef = doc(db, 'projects', p.id);
  await runTransaction(db, async (tx) => {
    if (p.slug) {
      const pubRef = doc(db, 'published', p.slug);
      const existing = await tx.get(pubRef);
      // Never touch a link that now belongs to someone else (it would block the delete).
      const mine = !existing.exists() || existing.data().projectId === p.id;
      // Account deletion (leaveNotice false) only reserves a link that is still stored.
      if (mine && (leaveNotice || existing.exists())) {
        tx.set(pubRef, {
          ...placeholder(p, p.slug, leaveNotice ? 'Deleted website' : 'Unavailable website'),
          ...(leaveNotice ? { deleted: true, deletedAt: serverTimestamp() } : { unpublished: true }),
          publishedAt: (existing.exists() ? existing.data().publishedAt : null) ?? serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    tx.delete(projRef);
  });
  void deleteProjectFiles(p.ownerId, p.id);
}

export type PublishedState = { kind: 'site'; site: PublishedSite } | { kind: 'deleted'; themeId: string } | { kind: 'missing' };

/** Public, login-free read of a link: a live greeting, a deleted one (with its theme), or nothing. */
export async function getPublishedState(slug: string): Promise<PublishedState> {
  if (!/^[a-z0-9-]{3,48}$/.test(slug)) return { kind: 'missing' };
  try {
    const snap = await getDoc(doc(db, 'published', slug));
    if (!snap.exists()) return { kind: 'missing' };
    const data = snap.data();
    if (data.unpublished === true) return { kind: 'missing' };
    if (data.deleted === true) return { kind: 'deleted', themeId: getTheme(String(data.themeId ?? '')).id };
    return { kind: 'site', site: parsePublished(slug, data) };
  } catch (e) {
    if ((e as { code?: string }).code === 'permission-denied') return { kind: 'missing' };
    throw e;
  }
}

/** Public, login-free read of a published greeting. Returns null when it does not exist (or was deleted). */
export async function getPublishedSite(slug: string): Promise<PublishedSite | null> {
  const state = await getPublishedState(slug);
  return state.kind === 'site' ? state.site : null;
}

/** Used by account deletion: removes every project (and public snapshot) of a user. */
export async function deleteAllProjects(ownerId: string) {
  const snap = await getDocs(query(collection(db, 'projects'), where('ownerId', '==', ownerId)));
  for (const d of snap.docs) {
    await deleteProject(parseProject(d.id, d.data()), { leaveNotice: false });
  }
}
