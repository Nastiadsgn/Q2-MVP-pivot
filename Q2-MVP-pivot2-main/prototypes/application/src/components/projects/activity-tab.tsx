'use client';

import { useMemo } from 'react';
import { DatabaoProject, ProjectActivityEvent, ProjectActivityType, FeedbackPriority } from '@/lib/types';
import {
  mockProjectActivityEvents,
  mockProjectUsageData,
} from '@/lib/mock-data';
import { formatRelativeTime } from '@/lib/utils/time';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowUp,
  ArrowDown,
  Equal,
  ExternalLink,
} from 'lucide-react';

const PRIORITY_CONFIG: Record<FeedbackPriority, { label: string; variant: 'destructive' | 'outline' | 'secondary'; className?: string }> = {
  high: { label: 'High', variant: 'destructive' },
  normal: { label: 'Normal', variant: 'outline', className: 'bg-primary/10 text-primary border-transparent' },
  low: { label: 'Low', variant: 'secondary' },
};

const mockProjectRequests: { id: string; query: string; user: string; timestamp: Date; priority: FeedbackPriority }[] = [
  { id: '1', query: 'What was the total revenue for Q4 last year?', user: 'Sarah PM', timestamp: new Date(Date.now() - 12 * 60 * 1000), priority: 'high' },
  { id: '2', query: 'Show top 10 customers by lifetime value', user: 'Mike Analyst', timestamp: new Date(Date.now() - 45 * 60 * 1000), priority: 'normal' },
  { id: '3', query: 'Compare conversion rates across regions', user: 'Lisa Sales', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), priority: 'normal' },
  { id: '4', query: 'Which products had declining sales this month?', user: 'Sarah PM', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), priority: 'low' },
];

const EVENT_CONFIG: Record<
  ProjectActivityType,
  { icon: typeof Equal; bg: string }
> = {
  push: { icon: Equal, bg: 'bg-emerald-500' },
  metric_created: { icon: ArrowUp, bg: 'bg-blue-500' },
  feedback_down: { icon: ArrowDown, bg: 'bg-red-400' },
};

const SOURCE_LABEL: Record<string, string> = {
  cli: 'CLI',
  slack: 'Slack',
  github: 'GitHub',
  system: 'System',
};

const SUCCESS_BREAKDOWN: { label: string; value: string; count: number; color: string }[] = [
  { label: 'Resolved', value: '1,842', count: 1842, color: 'bg-emerald-500' },
  { label: 'Partial', value: '204', count: 204, color: 'bg-amber-400' },
  { label: 'Failed', value: '73', count: 73, color: 'bg-red-400' },
];

const KNOWLEDGE_GAPS: { topic: string; coverage: number }[] = [
  { topic: 'Customer churn drivers', coverage: 18 },
  { topic: 'Regional pricing impact', coverage: 34 },
  { topic: 'Product return reasons', coverage: 45 },
  { topic: 'Cross-sell conversion', coverage: 52 },
  { topic: 'Seasonal demand patterns', coverage: 71 },
];

function formatActivityTime(date: Date): string {
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (date.toDateString() === now.toDateString()) return `Today, ${time}`;
  if (date.toDateString() === yesterday.toDateString())
    return `Yesterday, ${time}`;
  return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${time}`;
}

function groupByDate(events: ProjectActivityEvent[]) {
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: { label: string; events: ProjectActivityEvent[] }[] = [];
  const map = new Map<string, ProjectActivityEvent[]>();

  for (const ev of events) {
    const key =
      ev.timestamp.toDateString() === now.toDateString()
        ? 'Today'
        : ev.timestamp.toDateString() === yesterday.toDateString()
          ? 'Yesterday'
          : ev.timestamp.toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
            });
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(ev);
  }

  for (const [label, evts] of map) groups.push({ label, events: evts });
  return groups;
}

interface ActivityTabProps {
  project: DatabaoProject;
}

export function ActivityTab({ project }: ActivityTabProps) {
  const dateGroups = useMemo(() => groupByDate(mockProjectActivityEvents), []);
  const maxCalls = Math.max(...mockProjectUsageData.map((d) => d.calls));

  return (
    <div className="space-y-6">
      {/* 2×2 dashboard grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Requests */}
        <Card className="gap-0">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Requests</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {mockProjectRequests.map((entry) => (
                <div key={entry.id} className="flex items-start gap-3 px-6 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{entry.query}</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.user} &middot; {formatRelativeTime(entry.timestamp)}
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

        {/* Success Rate */}
        <Card className="gap-3 py-4 h-full">
          <CardHeader className="pb-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <span className="text-xs text-muted-foreground">Last 7 days</span>
            </div>
            <p className="text-xs text-muted-foreground">Context reliability</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {SUCCESS_BREAKDOWN.map((item) => {
              const total = SUCCESS_BREAKDOWN.reduce((s, i) => s + i.count, 0);
              const pct = Math.round((item.count / total) * 100);
              return (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate">{item.label}</span>
                    <span className="text-xs text-muted-foreground tabular-nums shrink-0 ml-2">
                      {item.value}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Usage */}
        <Card className="gap-3 py-4 h-full">
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-medium">
              Usage &middot; 7 days
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-10">
              <div>
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  API Calls
                </p>
                <p className="text-2xl font-bold">
                  {project.apiCalls.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-end gap-2 h-40">
              {mockProjectUsageData.map((d, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group"
                >
                  <span className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                    {d.calls.toLocaleString()}
                  </span>
                  <div
                    className={`w-full rounded-md transition-colors ${d.calls === maxCalls ? 'bg-primary' : 'bg-muted group-hover:bg-muted-foreground/20'}`}
                    style={{
                      height: `${Math.max((d.calls / maxCalls) * 100, 4)}%`,
                    }}
                  />
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {d.day}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Knowledge Gaps */}
        <Card className="gap-3 py-4">
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-medium">
              Top Knowledge Gaps
            </CardTitle>
            <p className="text-xs text-muted-foreground">Topics that need more data</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {KNOWLEDGE_GAPS.map((gap) => (
              <div key={gap.topic} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="truncate">{gap.topic}</span>
                  <span className="text-xs text-muted-foreground tabular-nums shrink-0 ml-2">
                    {gap.coverage}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${gap.coverage < 30 ? 'bg-red-400' : gap.coverage < 60 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                    style={{ width: `${gap.coverage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        {dateGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-semibold mb-4">{group.label}</h3>

            <div className="relative ml-[11px]">
              <div className="absolute left-0 top-3 bottom-3 w-px bg-border" />

              {group.events.map((event) => {
                const cfg = EVENT_CONFIG[event.type];
                const Icon = cfg.icon;
                return (
                  <div
                    key={event.id}
                    className="relative flex items-start gap-3 pb-6 pl-6"
                  >
                    <div
                      className={`absolute left-0 top-1 -translate-x-1/2 h-[22px] w-[22px] rounded-full ${cfg.bg} flex items-center justify-center ring-[3px] ring-background z-10`}
                    >
                      <Icon className="h-3 w-3 text-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold">
                          {event.title}
                        </span>
                        <Badge
                          variant="outline"
                          className="text-[10px] leading-none px-1.5 py-0 h-[18px] font-normal rounded-md"
                        >
                          {SOURCE_LABEL[event.source] ?? event.source}
                        </Badge>
                        {event.prNumber != null && (
                          <a
                            href="#"
                            className="inline-flex items-center gap-0.5"
                          >
                            <Badge
                              variant="outline"
                              className="text-[10px] leading-none px-1.5 py-0 h-[18px] font-medium rounded-md text-blue-600 border-blue-200 bg-blue-50 dark:text-blue-400 dark:border-blue-800 dark:bg-blue-950"
                            >
                              PR #{event.prNumber}
                              <ExternalLink className="h-2.5 w-2.5 ml-0.5" />
                            </Badge>
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {event.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatActivityTime(event.timestamp)}
                        {event.type === 'push' && ` \u00b7 ${event.user}`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
