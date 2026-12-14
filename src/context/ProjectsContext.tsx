import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { subscribeProjects } from '@/lib/projects';
import { friendlyError } from '@/lib/firebase';
import { useAuth } from './AuthContext';
import type { Project } from '@/types';

interface ProjectsState {
  projects: Project[];
  loading: boolean;
  error: string | null;
}

const Ctx = createContext<ProjectsState>({ projects: [], loading: true, error: null });

/** One shared real-time listener for the signed-in user's projects (keeps Firestore reads low). */
export function ProjectsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    return subscribeProjects(
      user.uid,
      (p) => {
        setProjects(p);
        setLoading(false);
        setError(null);
      },
      (e) => {
        setError(friendlyError(e));
        setLoading(false);
      },
    );
  }, [user]);

  const value = useMemo(() => ({ projects, loading, error }), [projects, loading, error]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useProjects = () => useContext(Ctx);
