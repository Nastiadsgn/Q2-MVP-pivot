'use client';

import { useState, useEffect, useRef } from 'react';
import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import { DatabaoProject } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils/time';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Copy,
  Check,
  AlertCircle,
  FileCode2,
  ChevronDown,
  EllipsisVertical,
  Trash2,
  KeyRound,
  Pencil,
  Plus,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { mockMembers } from '@/lib/mock-data';
import type { MemberRole } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { toast } from 'sonner';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function CursorIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 466.73 532.09" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z"/>
    </svg>
  );
}

function ClaudeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} overflow="visible" viewBox="0 0 100 101" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50.5" r="36" />
    </svg>
  );
}

const getServerName = (title: string) =>
  `${title.toLowerCase().replace(/\s+/g, '-')}-server`;

const getConfig = (template: string, title: string, token?: string) =>
  template
    .replace('{serverName}', getServerName(title))
    .replace('{token}', token ?? 'YOUR_TOKEN_HERE');

const STATE_DOT_COLORS: Record<string, string> = {
  running: 'bg-green-500',
  importing: 'bg-amber-500',
  pending: 'bg-gray-400',
  error: 'bg-red-500',
};

const TAB_TRIGGER_CLASS =
  'flex-initial rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 pb-3 pt-0 text-sm font-medium text-muted-foreground shadow-none h-auto data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:bg-transparent dark:data-[state=active]:bg-transparent dark:data-[state=active]:border-primary';

const MEMBER_AVATAR_COLORS = [
  'bg-rose-800',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-amber-600',
  'bg-pink-600',
];

function getMemberInitials(name: string | null): string {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const MEMBER_ROLE_BADGE: Record<MemberRole, { className: string }> = {
  admin: { className: 'bg-red-100 text-red-700 border-transparent' },
  contributor: { className: 'bg-blue-100 text-blue-700 border-transparent' },
  consumer: { className: '' },
};

function formatMemberDate(date: Date | null): string {
  if (!date) return '\u2014';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

interface ProjectSecret {
  id: string;
  name: string;
  value: string;
}

const INITIAL_PROJECT_SECRETS: ProjectSecret[] = [
  { id: 'ps-1', name: 'SALES_ANALYTICS_API_KEY', value: 'sk-sa-xxxxxxxxxxxxxxxxxxxx' },
  { id: 'ps-2', name: 'ANTHROPIC_API_KEY', value: 'sk-ant-xxxxxxxxxxxxxxxxxxxx' },
];


interface ProjectDetailPanelProps {
  project: DatabaoProject | null | undefined;
}

export function ProjectDetailPanel({ project }: ProjectDetailPanelProps) {
  const { deleteProject, tokens, createToken, revokeToken } = useAppState();
  const [copiedCursor, setCopiedCursor] = useState(false);
  const [copiedClaude, setCopiedClaude] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('mcp');
  const prevId = useRef<string | null>(null);

  const [projectSecrets, setProjectSecrets] = useState<ProjectSecret[]>(INITIAL_PROJECT_SECRETS);
  const [editingSecretId, setEditingSecretId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editValue, setEditValue] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [guardrailsEnabled, setGuardrailsEnabled] = useState(true);

  useEffect(() => {
    if (project?.id !== prevId.current) {
      setCopiedCursor(false);
      setCopiedClaude(false);
      setActiveTab('mcp');
      prevId.current = project?.id ?? null;
    }
  }, [project?.id]);

  useEffect(() => {
    const handler = (e: Event) => setActiveTab((e as CustomEvent).detail);
    window.addEventListener('switch-project-tab', handler);
    return () => window.removeEventListener('switch-project-tab', handler);
  }, []);

  useEffect(() => {
    if (copiedCursor) { const t = setTimeout(() => setCopiedCursor(false), 2000); return () => clearTimeout(t); }
  }, [copiedCursor]);

  useEffect(() => {
    if (copiedClaude) { const t = setTimeout(() => setCopiedClaude(false), 2000); return () => clearTimeout(t); }
  }, [copiedClaude]);

  if (!project) {
    return (
      <div className="h-full flex flex-col bg-background">
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-xs">
            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
              <FileCode2 className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">{strings.projectDetail.placeholder}</p>
          </div>
        </div>
      </div>
    );
  }

  const personalToken = tokens.length > 0 ? tokens[0] : null;
  const maskedToken = personalToken ? '*****' + personalToken.token.slice(-4) : undefined;

  const handleCopy = async (template: string, setCopied: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(getConfig(template, project.title, personalToken?.token));
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDelete = async () => {
    await deleteProject(project.id);
    setShowDeleteDialog(false);
  };

  const isReady = project.state === 'running';

  const handleStartEdit = (secret: ProjectSecret) => {
    setEditingSecretId(secret.id);
    setEditName(secret.name);
    setEditValue(secret.value);
  };

  const handleStartAdd = () => {
    setEditingSecretId('new');
    setEditName('');
    setEditValue('');
  };

  const handleCancelEdit = () => {
    setEditingSecretId(null);
    setEditName('');
    setEditValue('');
    setConfirmDeleteId(null);
  };

  const handleSaveSecret = () => {
    if (!editName.trim()) return;

    if (editingSecretId === 'new') {
      setProjectSecrets((prev) => [
        ...prev,
        { id: `ps-${Date.now()}`, name: editName.trim(), value: editValue },
      ]);
    } else {
      setProjectSecrets((prev) =>
        prev.map((s) =>
          s.id === editingSecretId
            ? { ...s, name: editName.trim(), value: editValue }
            : s
        )
      );
    }
    handleCancelEdit();
  };

  const handleDeleteProjectSecret = (id: string) => {
    if (confirmDeleteId === id) {
      setProjectSecrets((prev) => prev.filter((s) => s.id !== id));
      setConfirmDeleteId(null);
      if (editingSecretId === id) handleCancelEdit();
    } else {
      setConfirmDeleteId(id);
    }
  };

  const handleGenerateToken = () => {
    createToken('personal-token', null);
    toast.success('Personal token generated');
  };

  const handleRegenerateToken = () => {
    if (personalToken) revokeToken(personalToken.id);
    createToken('personal-token', null);
    toast.success('Personal token regenerated');
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Title + subtitle */}
      <div className="px-6 pt-4 pb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className={`h-2 w-2 rounded-full ${STATE_DOT_COLORS[project.state] ?? 'bg-gray-400'}`} />
          <h1 className="text-xl font-semibold">{project.title}</h1>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <GitHubIcon className="h-3 w-3 shrink-0" />
            <span>{project.sourceRepository}</span>
          </a>
          <span>·</span>
          Created by {project.owner} · Updated {formatRelativeTime(project.lastActivity)}
        </p>
      </div>

      {/* Error notification */}
      {project.state === 'error' && project.errorMessage && (
        <div className="mx-6 mb-4 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
          <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium">{strings.projectDetail.errorTitle}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{project.errorMessage}</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="gap-0 flex-1 flex flex-col min-h-0">
        <TabsList className="bg-transparent rounded-none h-auto w-full justify-start p-0 gap-6 px-6 border-b">
          <TabsTrigger value="mcp" className={TAB_TRIGGER_CLASS}>MCP</TabsTrigger>
          <TabsTrigger value="settings" className={TAB_TRIGGER_CLASS}>Settings</TabsTrigger>
          <TabsTrigger value="members" className={TAB_TRIGGER_CLASS}>Members</TabsTrigger>
        </TabsList>

        <TabsContent value="mcp" className="flex-1 overflow-auto">
          {isReady ? (
            <div className="flex-1 flex flex-col">
              <Tabs defaultValue="cursor" className="gap-1 flex-1 flex flex-col">
                <TabsList className="mx-4 mt-4 w-[calc(100%-2rem)]">
                  <TabsTrigger value="cursor" className="gap-1.5">
                    <CursorIcon className="h-4 w-4" />
                    {strings.distributionTabs.cursor}
                  </TabsTrigger>
                  <TabsTrigger value="claude" className="gap-1.5">
                    <ClaudeIcon className="h-4 w-4" />
                    {strings.distributionTabs.claudeDesktop}
                  </TabsTrigger>
                </TabsList>

                {!personalToken ? (
                  <div className="mx-4 mt-4 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800/50 dark:bg-amber-950/20 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm">
                      <KeyRound className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>Generate a personal token to connect your MCP client.</span>
                    </div>
                    <Button variant="outline" size="sm" className="shrink-0 ml-4" onClick={handleGenerateToken}>
                      Generate token
                    </Button>
                  </div>
                ) : (
                  <div className="mx-4 mt-4 flex items-center justify-between rounded-lg border px-4 py-[12px]">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <KeyRound className="h-4 w-4 shrink-0" />
                      <span>Token</span>
                      <span className="font-mono">{'*****' + personalToken.token.slice(-4)}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleRegenerateToken}>
                      Regenerate
                    </Button>
                  </div>
                )}

                <TabsContent value="cursor" className="flex-1 px-4 pb-4">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2 pt-2">{strings.distributionTabs.mcpJsonSnippet}</p>
                      <div className="relative group">
                        <pre className="p-3 bg-muted rounded-lg text-sm overflow-x-auto">
                          <code>{getConfig(strings.mcpConfig.cursorTemplate, project.title, maskedToken)}</code>
                        </pre>
                        <Button variant="ghost" size="sm" onClick={() => handleCopy(strings.mcpConfig.cursorTemplate, setCopiedCursor)} className="gap-1.5 absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {copiedCursor ? <><Check className="h-4 w-4" />{strings.distributionTabs.copied}</> : <><Copy className="h-4 w-4" />{strings.distributionTabs.copy}</>}
                        </Button>
                      </div>
                    </div>
                    <Collapsible>
                      <CollapsibleTrigger className="flex items-center gap-1.5 text-sm text-muted-foreground group cursor-pointer">
                        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=closed]:-rotate-90" />
                        {strings.distributionTabs.setupInstructions}
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside mt-2 ml-5.5">
                          {strings.distributionTabs.cursorInstructions.map((s, i) => <li key={i}>{s}</li>)}
                        </ol>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                </TabsContent>

                <TabsContent value="claude" className="flex-1 px-4 pb-4">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">{strings.distributionTabs.claudeConfigSnippet}</p>
                      <div className="relative group">
                        <pre className="p-3 bg-muted rounded-lg text-sm overflow-x-auto">
                          <code>{getConfig(strings.mcpConfig.claudeTemplate, project.title, maskedToken)}</code>
                        </pre>
                        <Button variant="ghost" size="sm" onClick={() => handleCopy(strings.mcpConfig.claudeTemplate, setCopiedClaude)} className="gap-1.5 absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {copiedClaude ? <><Check className="h-4 w-4" />{strings.distributionTabs.copied}</> : <><Copy className="h-4 w-4" />{strings.distributionTabs.copy}</>}
                        </Button>
                      </div>
                    </div>
                    <Collapsible>
                      <CollapsibleTrigger className="flex items-center gap-1.5 text-sm text-muted-foreground group cursor-pointer">
                        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=closed]:-rotate-90" />
                        {strings.distributionTabs.setupInstructions}
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside mt-2 ml-5.5">
                          {strings.distributionTabs.claudeInstructions.map((s, i) => <li key={i}>{s}</li>)}
                        </ol>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <div className="p-6">
              <p className="text-sm text-muted-foreground">
                MCP configuration will be available once the project is running.
              </p>
            </div>
          )}

        </TabsContent>

        <TabsContent value="settings" className="flex-1 overflow-auto p-6 space-y-6">
          <div className="space-y-3">
            <CardTitle className="text-[18px] font-semibold">Guardrails</CardTitle>
            <div className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
              guardrailsEnabled
                ? 'border-green-200 bg-green-50/50 dark:border-green-800/40 dark:bg-green-950/20'
                : 'border-amber-200 bg-amber-50/50 dark:border-amber-800/40 dark:bg-amber-950/20'
            }`}>
              <div className="space-y-1">
                <p className="text-sm font-medium">Strict mode</p>
                {guardrailsEnabled ? (
                  <p className="text-sm text-green-700 dark:text-green-400">
                    Only verified, human-approved metrics are used in responses.
                  </p>
                ) : (
                  <>
                    <p className="text-sm text-amber-700 dark:text-amber-400">
                      Responses may include automatically generated metrics.
                    </p>
                    <p className="text-sm text-amber-700 dark:text-amber-400">
                      Auto-generated metrics are not reviewed or approved by a human.
                    </p>
                  </>
                )}
              </div>
              <Switch
                checked={guardrailsEnabled}
                onCheckedChange={setGuardrailsEnabled}
                className="shrink-0 ml-4 data-[state=checked]:bg-green-600 dark:data-[state=checked]:bg-green-500"
              />
            </div>
          </div>

          {/* Secrets */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-[18px] font-semibold">Secrets</CardTitle>
              {editingSecretId !== 'new' && (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={handleStartAdd}
                  disabled={editingSecretId !== null}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add secret
                </Button>
              )}
            </div>

            {projectSecrets.length === 0 && editingSecretId !== 'new' && (
              <p className="text-sm text-muted-foreground">No secrets configured.</p>
            )}

            {projectSecrets.length > 0 && (
              <div className="space-y-2">
                {projectSecrets.map((secret) =>
                  editingSecretId === secret.id ? (
                    <div key={secret.id} className="rounded-lg border px-4 py-3 space-y-3">
                      <div className="space-y-2">
                        <Input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Secret name"
                          className="font-mono text-sm"
                          autoFocus
                        />
                        <Input
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          placeholder="Enter new value"
                          className="font-mono text-sm"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        {confirmDeleteId === secret.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-destructive">Delete this secret?</span>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteProjectSecret(secret.id)}
                            >
                              Confirm
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1.5 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteProjectSecret(secret.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </Button>
                        )}
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                            Cancel
                          </Button>
                          <Button size="sm" onClick={handleSaveSecret} disabled={!editName.trim() || (editName === secret.name && editValue === secret.value)}>
                            Save
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={secret.id}
                      className="flex items-center justify-between rounded-lg border px-4 py-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <code className="text-sm font-mono">{secret.name}</code>
                        <span className="text-sm text-muted-foreground select-none">{'••••••••'}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={() => handleStartEdit(secret)}
                        disabled={editingSecretId !== null}
                        title="Edit secret"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  )
                )}
              </div>
            )}

            {editingSecretId === 'new' && (
              <div className="rounded-lg border px-4 py-3 space-y-3">
                <div className="space-y-2">
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Secret name"
                    className="font-mono text-sm"
                    autoFocus
                  />
                  <Input
                    type="password"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    placeholder="Secret value"
                    className="font-mono text-sm"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSaveSecret} disabled={!editName.trim()}>
                    Add
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div>
            <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
              {strings.projectDetail.deleteProject}
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="members" className="flex-1 overflow-auto p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Project members</h3>
            <Button size="sm" className="gap-1.5">
              Invite
            </Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
                  Member
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
                  Role
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
                  Joined
                </TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockMembers.filter((m) => m.projectIds.includes(project.id)).map((member, index) => {
                const isPending = member.status === 'pending';
                return (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-9 w-9 rounded-full ${
                            isPending ? 'bg-gray-300' : MEMBER_AVATAR_COLORS[index % MEMBER_AVATAR_COLORS.length]
                          } flex items-center justify-center text-white text-xs font-semibold shrink-0`}
                        >
                          {getMemberInitials(member.name)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">
                            {member.name ?? member.email}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {member.name ? member.email : 'Invite pending'}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={MEMBER_ROLE_BADGE[member.role].className}
                      >
                        {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatMemberDate(member.joinedAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <button type="button" className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" title="Actions">
                        <EllipsisVertical className="h-4 w-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{strings.projectDetail.deleteDialogTitle}</DialogTitle>
            <DialogDescription>{strings.projectDetail.deleteDialogConfirm.replace('{title}', project.title)}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>{strings.projectDetail.cancel}</Button>
            <Button variant="destructive" onClick={handleDelete}>{strings.projectDetail.delete}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
