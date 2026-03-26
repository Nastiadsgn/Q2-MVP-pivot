'use client';

import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Plus,
  ChevronRight,
  Loader2,
  Users,
  ShieldCheck,
  Shield,
} from 'lucide-react';
import { mockMembers } from '@/lib/mock-data';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const STATE_BADGE: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' }> = {
  running: { label: 'running', variant: 'default' },
  importing: { label: 'importing', variant: 'secondary' },
  pending: { label: 'pending', variant: 'secondary' },
  error: { label: 'error', variant: 'destructive' },
};

interface ProjectListProps {
  onSelectProject: (projectId: string) => void;
}

export function ProjectList({ onSelectProject }: ProjectListProps) {
  const {
    projects,
    setShowRepositoryPicker,
  } = useAppState();

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4">
        <div className="text-center space-y-6 max-w-md">
          <h2 className="text-xl font-semibold">{strings.projectList.emptyTitle}</h2>
          <p className="text-muted-foreground">
            Use{' '}
            <a
              href="https://github.com/databao/databao-cli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:underline"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Databao CLI</span>
            </a>
            {' '}{strings.projectList.cliTeaser}
          </p>
          <Button onClick={() => setShowRepositoryPicker(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            {strings.projectList.addProject}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => {
            const badge = STATE_BADGE[project.state];
            return (
              <Card
                key={project.id}
                className="relative group cursor-pointer p-4 transition-colors hover:bg-muted/50"
                onClick={() => onSelectProject(project.id)}
              >
                <ChevronRight className="absolute top-4 right-4 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex flex-col items-start justify-between gap-2">
                  <h3 className="font-medium truncate">{project.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3 shrink-0" />
                      <span>{Math.max(1, mockMembers.filter((m) => m.projectIds.includes(project.id)).length)}</span>
                    </span>
                    <span>·</span>
                    <GitHubIcon className="h-3 w-3 shrink-0" />
                    <span className="truncate">{project.sourceRepository}</span>
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <Badge
                    variant={badge.variant}
                    className="gap-1"
                  >
                    {(project.state === 'importing' || project.state === 'pending') && (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    )}
                    {strings.badges[badge.label as keyof typeof strings.badges]}
                  </Badge>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="text-muted-foreground" onClick={(e) => e.stopPropagation()}>
                        {project.guardrails && project.guardrails.active > 0
                          ? <ShieldCheck className="h-4 w-4 fill-current text-green-600 dark:text-green-500" />
                          : <Shield className="h-4 w-4" />}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      {project.guardrails && project.guardrails.active > 0
                        ? 'Guardrails on'
                        : 'Guardrails off'}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </Card>
            );
          })}
      </div>
    </div>
  );
}
