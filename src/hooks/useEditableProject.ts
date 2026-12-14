import { useCallback, useEffect, useRef, useState } from 'react';
import { getProject, saveProject } from '@/lib/projects';
import { friendlyError } from '@/lib/firebase';
import type { EditableProject, Project } from '@/types';

export type SaveState = 'saved' | 'dirty' | 'saving' | 'error' | 'offline';

const DEBOUNCE_MS = 1200;

function pickEditable(p: Project): EditableProject {
  return {
    projectName: p.projectName,
    websiteTitle: p.websiteTitle,
    recipientName: p.recipientName,
    senderName: p.senderName,
    relationship: p.relationship,
    description: p.description,
    themeId: p.themeId,
    pages: p.pages,
    designSettings: p.designSettings,
  };
}

/**
 * Loads a project for its owner and keeps a local working copy that is auto-saved
 * to Firestore (debounced). Flushes on unmount and warns before the tab is closed with unsaved changes.
 */
export function useEditableProject(id: string | undefined, ownerId: string | undefined) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<SaveState>('saved');
  const [saveError, setSaveError] = useState<string | null>(null);

  const latest = useRef<Project | null>(null);
  const dirty = useRef(false);
  const timer = useRef<number | null>(null);
  const inFlight = useRef<Promise<void> | null>(null);

  useEffect(() => {
    if (!id || !ownerId) return;
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    getProject(id, ownerId)
      .then((p) => {
        if (cancelled) return;
        if (!p) setLoadError('not-found');
        latest.current = p;
        setProject(p);
        setLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        setLoadError(friendlyError(e));
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, ownerId]);

  const flush = useCallback(async () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    const p = latest.current;
    if (!p || !dirty.current) return inFlight.current ?? undefined;
    dirty.current = false;
    setSaveState('saving');
    const op = (async () => {
      try {
        const write = saveProject(p.id, pickEditable(p));
        // With offline persistence a write can wait for the network: don't block the UI forever.
        const result = await Promise.race([write.then(() => 'ok' as const), new Promise<'slow'>((r) => window.setTimeout(() => r('slow'), 8000))]);
        if (result === 'slow') {
          setSaveState(navigator.onLine ? 'saving' : 'offline');
          await write;
        }
        setSaveError(null);
        setSaveState(dirty.current ? 'dirty' : 'saved');
      } catch (e) {
        dirty.current = true;
        setSaveError(friendlyError(e));
        setSaveState(navigator.onLine ? 'error' : 'offline');
      }
    })();
    inFlight.current = op;
    await op;
  }, []);

  const update = useCallback(
    (fn: (p: Project) => Project) => {
      const cur = latest.current;
      if (!cur) return;
      const next = fn(cur);
      latest.current = next;
      dirty.current = true;
      setProject(next);
      setSaveState('dirty');
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => void flush(), DEBOUNCE_MS);
    },
    [flush],
  );

  // Warn about unsaved changes + flush when leaving the editor.
  useEffect(() => {
    const onBefore = (e: BeforeUnloadEvent) => {
      if (dirty.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    const onOnline = () => dirty.current && void flush();
    window.addEventListener('beforeunload', onBefore);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('beforeunload', onBefore);
      window.removeEventListener('online', onOnline);
      void flush();
    };
  }, [flush]);

  return { project, loading, loadError, saveState, saveError, update, flush };
}
