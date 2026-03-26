'use client';

import { useState, useMemo } from 'react';
import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, ExternalLink, Info } from 'lucide-react';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

interface RepositoryPickerProps {
  open: boolean;
  onClose: () => void;
}

export function RepositoryPicker({ open, onClose }: RepositoryPickerProps) {
  const { repositories, setRepositories, importRepositories } = useAppState();
  const [search, setSearch] = useState('');

  const filteredRepositories = useMemo(() => {
    if (!search) return repositories;
    const searchLower = search.toLowerCase();
    return repositories.filter(r =>
      r.name.toLowerCase().includes(searchLower) ||
      r.fullName.toLowerCase().includes(searchLower)
    );
  }, [repositories, search]);

  const toggleRepoSelection = (repoId: string) => {
    setRepositories(repositories.map(r =>
      r.id === repoId ? { ...r, selected: !r.selected } : r
    ));
  };

  const selectedCount = useMemo(() => repositories.filter(r => r.selected).length, [repositories]);

  const handleImport = () => {
    const selectedRepos = repositories.filter(r => r.selected);
    importRepositories(selectedRepos);
    setSearch('');
    onClose();
  };

  const handleClose = () => {
    setRepositories(repositories.map(r => ({ ...r, selected: false })));
    setSearch('');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[640px] max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{strings.repositoryPicker.title}</DialogTitle>
        </DialogHeader>

        <div className="flex items-start gap-2 rounded-md bg-muted/50 px-3 py-2.5 text-sm text-muted-foreground">
          <Info className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{strings.repositoryPicker.description} {strings.repositoryPicker.singleProjectNotice}</span>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={strings.repositoryPicker.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex-1 overflow-auto space-y-2">
          {filteredRepositories.map((repo) => (
            <button
              key={repo.id}
              type="button"
              onClick={() => toggleRepoSelection(repo.id)}
              className={`w-full flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors hover:bg-accent/50 ${
                repo.selected ? 'border-primary bg-accent/30' : 'border-border'
              }`}
            >
              <Checkbox checked={repo.selected} onCheckedChange={() => toggleRepoSelection(repo.id)} />
              <span className="font-medium text-sm">{repo.name}</span>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary hover:underline transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>{repo.fullName}</span>
                <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </button>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>{strings.repositoryPicker.cancel}</Button>
          <Button onClick={handleImport} disabled={selectedCount === 0}>
            {selectedCount <= 1 ? strings.repositoryPicker.importProject : strings.repositoryPicker.importProjects.replace('{count}', String(selectedCount))}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
