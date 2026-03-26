'use client';

import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import {
  mockProjects,
  mockFeedbackEntries,
  mockMembers,
} from '@/lib/mock-data';
import { formatRelativeTime } from '@/lib/utils/time';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { FeedbackPriority } from '@/lib/types';

const PRIORITY_CONFIG: Record<FeedbackPriority, { label: string; variant: 'destructive' | 'outline' | 'secondary'; className?: string }> = {
  high: { label: 'High', variant: 'destructive' },
  normal: { label: 'Normal', variant: 'outline', className: 'bg-primary/10 text-primary border-transparent' },
  low: { label: 'Low', variant: 'secondary' },
};

const STATE_DOT_COLORS: Record<string, string> = {
  running: 'bg-green-500',
  importing: 'bg-amber-500',
  pending: 'bg-gray-400',
  error: 'bg-red-500',
};


export function Dashboard() {
  const { setSelectedProjectId } = useAppState();
  const router = useRouter();

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    router.push('/projects');
  };

  return (
    <div className="p-6 space-y-8">
      {/* Projects Table */}
      <Card className="gap-2 pt-4 pb-1">
        <CardHeader>
          <CardTitle className="text-base">{strings.dashboard.projectsTable}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-t text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-6 pb-2 pt-3 text-left font-medium">{strings.dashboard.columnName}</th>
                <th className="px-6 pb-2 pt-3 text-left font-medium">Repository</th>
                <th className="px-6 pb-2 pt-3 text-left font-medium">{strings.dashboard.columnLastActivity}</th>
                <th className="px-6 pb-2 pt-3 text-left font-medium">Members</th>
                <th className="px-6 pb-2 pt-3 text-left font-medium">Guardrails</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {mockProjects.map((project) => {
                const memberCount = mockMembers.filter((m) => m.projectIds.includes(project.id)).length;
                const hasGuardrails = project.guardrails && (project.guardrails.active > 0 || project.guardrails.warning > 0);
                return (
                  <tr key={project.id} className="text-sm cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => handleProjectClick(project.id)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full shrink-0 ${STATE_DOT_COLORS[project.state] ?? 'bg-gray-400'}`} />
                        <span className="font-medium">{project.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-muted-foreground hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
                        <span className="text-sm">{project.sourceRepository}</span>
                      </a>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {formatRelativeTime(project.lastActivity)}
                    </td>
                    <td className="px-6 py-4">
                      {memberCount > 0 ? (
                        <span>{memberCount}</span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {hasGuardrails ? (
                        <span className="font-medium">{project.guardrails!.active} active</span>
                      ) : (
                        <span className="text-muted-foreground">{strings.dashboard.guardrailsNone}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="gap-0">
        <CardHeader>
          <CardTitle className="text-base">Requests</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {mockFeedbackEntries.map((entry) => (
                <div key={entry.id} className="flex items-start gap-3 px-6 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{entry.query}</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.project} · {entry.user} · {formatRelativeTime(entry.timestamp)}
                    </p>
                  </div>
                  <Badge variant={PRIORITY_CONFIG[entry.priority].variant} className={`shrink-0 mt-0.5 ${PRIORITY_CONFIG[entry.priority].className ?? ''}`}>
                    {PRIORITY_CONFIG[entry.priority].label}
                  </Badge>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
