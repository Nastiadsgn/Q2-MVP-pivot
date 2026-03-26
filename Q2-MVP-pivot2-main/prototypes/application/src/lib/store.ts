'use client';

import { createContext, useContext } from 'react';
import { AccessToken, AuthState, DatabaoProject, FilterState, GitHubRepository, SortState } from './types';

export interface AppState {
  auth: AuthState;
  setAuth: (auth: AuthState) => void;

  projects: DatabaoProject[];
  setProjects: (projects: DatabaoProject[]) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;

  repositories: GitHubRepository[];
  setRepositories: (repos: GitHubRepository[]) => void;

  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  sort: SortState;
  setSort: (sort: SortState) => void;

  showRepositoryPicker: boolean;
  setShowRepositoryPicker: (show: boolean) => void;

  tokens: AccessToken[];
  createToken: (title: string, expiresAt: Date | null) => AccessToken;
  revokeToken: (tokenId: string) => void;

  deleteProject: (projectId: string) => Promise<void>;
  importRepositories: (repos: GitHubRepository[]) => Promise<void>;
  signIn: () => Promise<void>;
  signOut: () => void;
}

export const AppContext = createContext<AppState | null>(null);

export function useAppState(): AppState {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within AppProvider');
  }
  return context;
}
