export type ProjectState = 'importing' | 'pending' | 'running' | 'error';

export interface DatabaoProject {
  id: string;
  title: string;
  sourceRepository: string;
  repositoryUrl: string;
  owner: string;
  createdAt: Date;
  lastActivity: Date;
  state: ProjectState;
  apiCalls: number;
  guardrails?: { active: number; warning: number };
  errorMessage?: string;
}

export interface GitHubRepository {
  id: string;
  name: string;
  fullName: string;
  url: string;
  updatedAt: Date;
  selected: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  githubUsername: string;
  role: string;
}

export type AuthStatus = 'signin' | 'signup';

export type AuthState =
  | { status: 'unauthenticated'; mode: AuthStatus }
  | { status: 'authenticating'; mode: AuthStatus }
  | { status: 'authenticated'; user: User }
  | { status: 'error'; message: string; mode: AuthStatus };

export type SortDirection = 'asc' | 'desc' | null;

export interface SortState {
  column: string | null;
  direction: SortDirection;
}

export interface FilterState {
  search: string;
}

export interface AccessToken {
  id: string;
  title: string;
  token: string;
  createdAt: Date;
  expiresAt: Date | null;
}

export interface ActivityEvent {
  id: string;
  type: 'push' | 'import' | 'feedback' | 'member_added' | 'integration';
  description: string;
  project?: string;
  user: string;
  timestamp: Date;
}

export type ProjectActivitySource = 'cli' | 'slack' | 'github' | 'system';
export type ProjectActivityType = 'push' | 'metric_created' | 'feedback_down';

export interface ProjectActivityEvent {
  id: string;
  type: ProjectActivityType;
  source: ProjectActivitySource;
  title: string;
  description: string;
  timestamp: Date;
  user: string;
  prNumber?: number;
}

export interface GuardrailRule {
  id: string;
  label: string;
}


export interface QueriedModule {
  path: string;
  requests: number;
  percentage: number;
}

export interface IntentCategory {
  category: string;
  count: number;
  percentage: number;
}

export interface UncertainQuery {
  id: string;
  prompt: string;
  project: string;
  confidence: number;
  retries: number;
  timestamp: Date;
}

export interface MissingDocAlert {
  id: string;
  topic: string;
  queryCount: number;
  suggestedPath: string;
}

export interface PruningCandidate {
  id: string;
  filePath: string;
  sizeKb: number;
  tokensCost: number;
  usagePercent: number;
}

export interface PromptVersion {
  id: string;
  version: string;
  label: string;
  thumbsUp: number;
  thumbsDown: number;
  totalQueries: number;
}

export type IntegrationStatus = 'connected' | 'available' | 'coming_soon';

export interface Integration {
  id: string;
  name: string;
  platform: string;
  description: string;
  status: IntegrationStatus;
  icon: string;
}

export type MemberRole = 'admin' | 'contributor' | 'consumer';
export type MemberStatus = 'active' | 'pending';

export interface TeamMember {
  id: string;
  name: string | null;
  email: string;
  role: MemberRole;
  projectIds: string[];
  joinedAt: Date | null;
  status: MemberStatus;
  inviteSentAt?: Date;
}

export type FeedbackStatus = 'solved' | 'partial' | 'failed';

export type FeedbackPriority = 'high' | 'normal' | 'low';

export interface FeedbackEntry {
  id: string;
  query: string;
  project: string;
  status: FeedbackStatus;
  user: string;
  timestamp: Date;
  priority: FeedbackPriority;
}

export type DbtMaterialization = 'table' | 'view' | 'incremental' | 'ephemeral';

export interface DbtModel {
  name: string;
  schema: string;
  materialization: DbtMaterialization;
  description: string;
  columns: number;
  tests: number;
}

export interface DbtSource {
  name: string;
  database: string;
  schema: string;
  tables: string[];
  freshnessStatus: 'pass' | 'warn' | 'error';
}

export interface DbtProjectContext {
  projectName: string;
  dbtVersion: string;
  profile: string;
  target: string;
  lastRunAt: Date;
  lastRunStatus: 'success' | 'error' | 'partial';
  models: DbtModel[];
  sources: DbtSource[];
  testSummary: { passed: number; warned: number; failed: number; skipped: number };
  docCoverage: number;
}
