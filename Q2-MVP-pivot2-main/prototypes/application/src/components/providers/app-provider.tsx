'use client';

import { useState, useCallback, ReactNode } from 'react';
import { AppContext, AppState } from '@/lib/store';
import { AccessToken, AuthState, DatabaoProject, FilterState, GitHubRepository, SortState } from '@/lib/types';
import { mockProjects, mockRepositories, mockUser } from '@/lib/mock-data';

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [auth, setAuth] = useState<AuthState>({ status: 'unauthenticated', mode: 'signin' });
  const [projects, setProjects] = useState<DatabaoProject[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [repositories, setRepositories] = useState<GitHubRepository[]>(mockRepositories);
  const [filters, setFilters] = useState<FilterState>({ search: '' });
  const [sort, setSort] = useState<SortState>({ column: 'lastActivity', direction: 'desc' });
  const [tokens, setTokens] = useState<AccessToken[]>([]);
  const [showRepositoryPicker, setShowRepositoryPicker] = useState(false);

  const deleteProject = useCallback(async (projectId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setProjects(prev => prev.filter(p => p.id !== projectId));
    setSelectedProjectId(prev => prev === projectId ? null : prev);
  }, []);

  const importRepositories = useCallback(async (repos: GitHubRepository[]) => {
    const newProjects: DatabaoProject[] = repos.map((repo) => ({
      id: crypto.randomUUID(),
      title: repo.name,
      sourceRepository: repo.name,
      repositoryUrl: repo.url,
      owner: mockUser.name,
      createdAt: new Date(),
      lastActivity: new Date(),
      state: 'importing' as const,
      apiCalls: 0,
    }));

    setProjects(prev => [...prev, ...newProjects]);
    setShowRepositoryPicker(false);
    setRepositories(prev => prev.map(r => ({ ...r, selected: false })));

    const ids = newProjects.map(p => p.id);

    setTimeout(() => {
      setProjects(prev => prev.map(p =>
        ids.includes(p.id) ? { ...p, state: 'pending' as const } : p
      ));
    }, 2000);

    setTimeout(() => {
      setProjects(prev => prev.map(p =>
        ids.includes(p.id) ? { ...p, state: 'running' as const } : p
      ));
    }, 5000);
  }, []);

  const generateTokenString = () => {
    const chars = 'abcdef0123456789';
    return Array.from({ length: 40 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };

  const createToken = useCallback((title: string, expiresAt: Date | null): AccessToken => {
    const token: AccessToken = {
      id: crypto.randomUUID(),
      title,
      token: generateTokenString(),
      createdAt: new Date(),
      expiresAt,
    };
    setTokens(prev => [...prev, token]);
    return token;
  }, []);

  const revokeToken = useCallback((tokenId: string) => {
    setTokens(prev => prev.filter(t => t.id !== tokenId));
  }, []);

  const signIn = useCallback(async () => {
    const currentMode = (auth.status === 'unauthenticated' || auth.status === 'error') ? auth.mode : 'signin';
    setAuth({ status: 'authenticating', mode: currentMode });
    await new Promise(resolve => setTimeout(resolve, 1500));
    setAuth({ status: 'authenticated', user: mockUser });

    if (currentMode === 'signin') {
      setProjects(mockProjects);
    }
  }, [auth]);

  const signOut = useCallback(() => {
    setAuth({ status: 'unauthenticated', mode: 'signin' });
    setProjects([]);
    setSelectedProjectId(null);
    setTokens([]);
  }, []);

  const value: AppState = {
    auth,
    setAuth,
    projects,
    setProjects,
    selectedProjectId,
    setSelectedProjectId,
    repositories,
    setRepositories,
    filters,
    setFilters,
    sort,
    setSort,
    showRepositoryPicker,
    setShowRepositoryPicker,
    tokens,
    createToken,
    revokeToken,
    deleteProject,
    importRepositories,
    signIn,
    signOut,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
