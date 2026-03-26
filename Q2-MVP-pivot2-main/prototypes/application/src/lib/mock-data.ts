import {
  DatabaoProject, GitHubRepository, User, ActivityEvent,
  QueriedModule, IntentCategory, UncertainQuery, MissingDocAlert,
  PruningCandidate, PromptVersion, FeedbackEntry, Integration, TeamMember,
  ProjectActivityEvent, GuardrailRule, DbtProjectContext,
} from './types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Developer',
  email: 'alex@acme-corp.com',
  avatarUrl: 'https://avatars.githubusercontent.com/u/12345678?v=4',
  githubUsername: 'alexdev',
  role: 'Admin',
};

export const mockProjects: DatabaoProject[] = [
  {
    id: '1',
    title: 'Sales Analytics',
    sourceRepository: 'sales-analytics',
    repositoryUrl: 'https://github.com/acme-corp/sales-analytics',
    owner: 'Alex Developer',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    lastActivity: new Date(Date.now() - 2 * 60 * 1000),
    state: 'running',
    apiCalls: 12440,
    guardrails: { active: 4, warning: 0 },
  },
  {
    id: '2',
    title: 'Marketing KPIs',
    sourceRepository: 'marketing-kpis',
    repositoryUrl: 'https://github.com/acme-corp/marketing-kpis',
    owner: 'Alex Developer',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    lastActivity: new Date(Date.now() - 18 * 60 * 1000),
    state: 'running',
    apiCalls: 7218,
    guardrails: { active: 2, warning: 0 },
  },
  {
    id: '3',
    title: 'Ops Dashboard',
    sourceRepository: 'ops-dashboard',
    repositoryUrl: 'https://github.com/acme-corp/ops-dashboard',
    owner: 'Sam Ops',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000),
    state: 'running',
    apiCalls: 4731,
    guardrails: { active: 0, warning: 1 },
  },
  {
    id: '4',
    title: 'Finance Reports',
    sourceRepository: 'finance-reports',
    repositoryUrl: 'https://github.com/acme-corp/finance-reports',
    owner: 'Jordan ML',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    lastActivity: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    state: 'pending',
    apiCalls: 0,
  },
];

export const mockRepositories: GitHubRepository[] = [
  {
    id: '1',
    name: 'new-project',
    fullName: 'acme/new-project',
    url: 'https://github.com/acme/new-project',
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    selected: false,
  },
  {
    id: '2',
    name: 'frontend-app',
    fullName: 'acme/frontend-app',
    url: 'https://github.com/acme/frontend-app',
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    selected: false,
  },
  {
    id: '3',
    name: 'docs-site',
    fullName: 'acme/docs-site',
    url: 'https://github.com/acme/docs-site',
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    selected: false,
  },
  {
    id: '4',
    name: 'mobile-app',
    fullName: 'acme/mobile-app',
    url: 'https://github.com/acme/mobile-app',
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    selected: false,
  },
  {
    id: '5',
    name: 'analytics-service',
    fullName: 'acme/analytics-service',
    url: 'https://github.com/acme/analytics-service',
    updatedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
    selected: false,
  },
];

export const mockActivity: ActivityEvent[] = [
  {
    id: '1',
    type: 'push',
    description: 'Pushed update to Design System',
    project: 'Design System',
    user: 'Alex Developer',
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
  },
  {
    id: '2',
    type: 'feedback',
    description: 'Feedback received on Backend API',
    project: 'Backend API',
    user: 'Jamie Ops',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
  },
  {
    id: '3',
    type: 'import',
    description: 'Imported Data Pipeline from GitHub',
    project: 'Data Pipeline',
    user: 'Sam Ops',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
  },
  {
    id: '4',
    type: 'member_added',
    description: 'Added Jordan ML to workspace',
    user: 'Alex Developer',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '5',
    type: 'integration',
    description: 'Slack integration configured',
    user: 'Alex Developer',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '6',
    type: 'push',
    description: 'Pushed guardrail updates to ML Platform',
    project: 'ML Platform',
    user: 'Jordan ML',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
  },
];


export const mockUsageData = [
  { day: 'Mon', calls: 1120 },
  { day: 'Tue', calls: 980 },
  { day: 'Wed', calls: 1340 },
  { day: 'Thu', calls: 1510 },
  { day: 'Fri', calls: 890 },
  { day: 'Sat', calls: 420 },
  { day: 'Sun', calls: 456 },
];

export const mockQueriedModules: QueriedModule[] = [
  { path: '/src/auth', requests: 482, percentage: 31 },
  { path: '/src/api/routes', requests: 374, percentage: 24 },
  { path: '/src/ui/components', requests: 248, percentage: 16 },
  { path: '/src/db/models', requests: 186, percentage: 12 },
  { path: '/src/utils', requests: 155, percentage: 10 },
  { path: '/src/config', requests: 109, percentage: 7 },
];

export const mockIntentCategories: IntentCategory[] = [
  { category: 'Refactoring', count: 541, percentage: 35 },
  { category: 'Bug Discovery', count: 434, percentage: 28 },
  { category: 'Documentation Generation', count: 341, percentage: 22 },
  { category: 'Feature Planning', count: 232, percentage: 15 },
];

export const mockUncertainQueries: UncertainQuery[] = [
  {
    id: '1',
    prompt: 'How does the OAuth refresh token rotation work with the session store?',
    project: 'Sales Analytics',
    confidence: 0.23,
    retries: 4,
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
  },
  {
    id: '2',
    prompt: 'Explain the rate-limiting middleware chain and its Redis dependency',
    project: 'Ops Dashboard',
    confidence: 0.31,
    retries: 3,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '3',
    prompt: 'What is the retry policy for failed webhook deliveries?',
    project: 'Marketing KPIs',
    confidence: 0.28,
    retries: 3,
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: '4',
    prompt: 'How are database migrations handled in the CI/CD pipeline?',
    project: 'Sales Analytics',
    confidence: 0.39,
    retries: 2,
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
];

export const mockMissingDocAlerts: MissingDocAlert[] = [
  { id: '1', topic: 'OAuth Flow', queryCount: 47, suggestedPath: '/docs/auth/oauth-flow.md' },
  { id: '2', topic: 'Rate Limiting', queryCount: 34, suggestedPath: '/docs/api/rate-limiting.md' },
  { id: '3', topic: 'Webhook Events', queryCount: 28, suggestedPath: '/docs/integrations/webhooks.md' },
];

export const mockPruningCandidates: PruningCandidate[] = [
  { id: '1', filePath: 'src/generated/schema.ts', sizeKb: 342, tokensCost: 18400, usagePercent: 2 },
  { id: '2', filePath: 'src/vendor/legacy-adapter.ts', sizeKb: 187, tokensCost: 9800, usagePercent: 1 },
  { id: '3', filePath: 'src/data/seed-fixtures.json', sizeKb: 256, tokensCost: 14200, usagePercent: 3 },
  { id: '4', filePath: 'src/utils/deprecated-helpers.ts', sizeKb: 94, tokensCost: 4900, usagePercent: 0 },
];

export const mockPromptVersions: PromptVersion[] = [
  { id: '1', version: 'v2.1', label: 'Domain-aware (current)', thumbsUp: 184, thumbsDown: 23, totalQueries: 207 },
  { id: '2', version: 'v1.4', label: 'Generic baseline', thumbsUp: 112, thumbsDown: 67, totalQueries: 179 },
];

export const mockFeedbackEntries: FeedbackEntry[] = [
  {
    id: '1',
    query: 'Generate unit tests for the PaymentService class',
    project: 'Sales Analytics',
    status: 'solved',
    user: 'Alex Developer',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    priority: 'high',
  },
  {
    id: '2',
    query: 'Explain the caching strategy in the API gateway',
    project: 'Ops Dashboard',
    status: 'partial',
    user: 'Sam Ops',
    timestamp: new Date(Date.now() - 35 * 60 * 1000),
    priority: 'normal',
  },
  {
    id: '3',
    query: 'Refactor the legacy billing module to use Stripe SDK v3',
    project: 'Sales Analytics',
    status: 'solved',
    user: 'Alex Developer',
    timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
    priority: 'low',
  },
  {
    id: '4',
    query: 'How does the custom SSO integration handle SAML assertions?',
    project: 'Marketing KPIs',
    status: 'failed',
    user: 'Jamie Ops',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    priority: 'high',
  },
  {
    id: '5',
    query: 'Document the event-driven architecture for order processing',
    project: 'Sales Analytics',
    status: 'partial',
    user: 'Jordan ML',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    priority: 'normal',
  },
  {
    id: '6',
    query: 'Find the root cause of the memory leak in WebSocket handler',
    project: 'Ops Dashboard',
    status: 'failed',
    user: 'Sam Ops',
    timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000),
    priority: 'low',
  },
];

export const mockIntegrations: Integration[] = [
  {
    id: '1',
    name: 'Slack',
    platform: 'Slack',
    description: 'Let your team ask questions and get answers directly in Slack channels.',
    status: 'connected',
    icon: 'slack',
  },
  {
    id: '2',
    name: 'Tableau',
    platform: 'Tableau',
    description: 'Ingest usage data from Tableau dashboards to improve metric relevance.',
    status: 'coming_soon',
    icon: 'tableau',
  },
  {
    id: '3',
    name: 'Snowflake',
    platform: 'Snowflake',
    description: 'Connect directly to Snowflake for custom API-based metric queries.',
    status: 'coming_soon',
    icon: 'snowflake',
  },
];

export const mockMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Lim',
    email: 'sarah@acme.com',
    role: 'admin',
    projectIds: ['1', '2', '3', '4'],
    joinedAt: new Date('2025-01-03'),
    status: 'active',
  },
  {
    id: '2',
    name: 'Krish Patel',
    email: 'krish@acme.com',
    role: 'contributor',
    projectIds: ['1', '2', '3'],
    joinedAt: new Date('2025-01-03'),
    status: 'active',
  },
  {
    id: '3',
    name: 'Marcus Jin',
    email: 'marcus@acme.com',
    role: 'contributor',
    projectIds: ['1', '2'],
    joinedAt: new Date('2025-02-14'),
    status: 'active',
  },
  {
    id: '4',
    name: 'Jamie Torres',
    email: 'jamie@acme.com',
    role: 'consumer',
    projectIds: ['1'],
    joinedAt: new Date('2025-02-20'),
    status: 'active',
  },
  {
    id: '5',
    name: 'Alicia Wu',
    email: 'alicia@acme.com',
    role: 'consumer',
    projectIds: ['1', '2', '3'],
    joinedAt: new Date('2025-03-01'),
    status: 'active',
  },
  {
    id: '6',
    name: null,
    email: 'dan@acme.com',
    role: 'consumer',
    projectIds: ['3'],
    joinedAt: null,
    status: 'pending',
    inviteSentAt: new Date('2025-03-18'),
  },
];

const todayAt = (h: number, m: number) => {
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
};

const yesterdayAt = (h: number, m: number) => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  d.setHours(h, m, 0, 0);
  return d;
};

export const mockProjectActivityEvents: ProjectActivityEvent[] = [
  {
    id: 'pa1',
    type: 'push',
    source: 'cli',
    title: 'databao push',
    description: 'Synced 3 metrics from main branch \u00b7 commit a3f8d21',
    timestamp: todayAt(9, 42),
    user: 'krish@acme.com',
  },
  {
    id: 'pa2',
    type: 'metric_created',
    source: 'slack',
    title: 'Ad-hoc metric created',
    description: '\u201cMonthly churn by segment\u201d \u00b7 requested by jamie@acme.com',
    timestamp: todayAt(9, 24),
    user: 'jamie@acme.com',
    prNumber: 42,
  },
  {
    id: 'pa3',
    type: 'feedback_down',
    source: 'slack',
    title: 'Feedback \u2014 thumbs down',
    description: '\u201cThe revenue number doesn\u2019t match my spreadsheet\u201d \u00b7 jamie@acme.com',
    timestamp: todayAt(8, 51),
    user: 'jamie@acme.com',
  },
  {
    id: 'pa4',
    type: 'push',
    source: 'cli',
    title: 'databao push',
    description: 'Updated guardrail: max rows per query \u00b7 commit e91cc04',
    timestamp: yesterdayAt(16, 17),
    user: 'krish@acme.com',
  },
  {
    id: 'pa5',
    type: 'metric_created',
    source: 'slack',
    title: 'Ad-hoc metric created',
    description: '\u201cQ1 pipeline by owner\u201d \u00b7 requested by sarah@acme.com',
    timestamp: yesterdayAt(14, 3),
    user: 'sarah@acme.com',
    prNumber: 41,
  },
];

export const mockGuardrailRules: GuardrailRule[] = [
  { id: 'g1', label: 'Max 500 rows per query' },
  { id: 'g2', label: 'Revenue metrics require approval' },
  { id: 'g3', label: 'No PII in responses' },
  { id: 'g4', label: 'Scope to sales schema only' },
];

export const mockProjectUsageData = [
  { day: 'M', calls: 480 },
  { day: 'T', calls: 380 },
  { day: 'W', calls: 520 },
  { day: 'T', calls: 490 },
  { day: 'F', calls: 3100 },
  { day: 'S', calls: 250 },
  { day: 'S', calls: 150 },
];

export const mockDbtContext: DbtProjectContext = {
  projectName: 'sales_analytics',
  dbtVersion: '1.9.1',
  profile: 'sales_warehouse',
  target: 'prod',
  lastRunAt: new Date(Date.now() - 35 * 60 * 1000),
  lastRunStatus: 'success',
  models: [
    { name: 'stg_orders', schema: 'staging', materialization: 'view', description: 'Staged orders from source', columns: 12, tests: 4 },
    { name: 'stg_customers', schema: 'staging', materialization: 'view', description: 'Staged customer records', columns: 8, tests: 3 },
    { name: 'stg_payments', schema: 'staging', materialization: 'view', description: 'Staged payment transactions', columns: 9, tests: 2 },
    { name: 'int_order_payments', schema: 'intermediate', materialization: 'ephemeral', description: 'Orders joined with payment totals', columns: 14, tests: 1 },
    { name: 'fct_orders', schema: 'marts', materialization: 'incremental', description: 'Fact table for completed orders', columns: 18, tests: 6 },
    { name: 'fct_revenue', schema: 'marts', materialization: 'incremental', description: 'Daily revenue aggregations', columns: 10, tests: 5 },
    { name: 'dim_customers', schema: 'marts', materialization: 'table', description: 'Customer dimension with lifetime metrics', columns: 22, tests: 7 },
    { name: 'dim_products', schema: 'marts', materialization: 'table', description: 'Product catalog dimension', columns: 15, tests: 3 },
    { name: 'rpt_monthly_revenue', schema: 'reports', materialization: 'table', description: 'Monthly revenue summary for dashboards', columns: 8, tests: 2 },
    { name: 'rpt_churn_analysis', schema: 'reports', materialization: 'table', description: 'Customer churn metrics by segment', columns: 11, tests: 3 },
  ],
  sources: [
    { name: 'stripe', database: 'raw', schema: 'stripe', tables: ['payments', 'charges', 'refunds'], freshnessStatus: 'pass' },
    { name: 'salesforce', database: 'raw', schema: 'salesforce', tables: ['accounts', 'opportunities', 'contacts'], freshnessStatus: 'pass' },
    { name: 'app_db', database: 'raw', schema: 'app', tables: ['orders', 'order_items', 'customers', 'products'], freshnessStatus: 'warn' },
  ],
  testSummary: { passed: 34, warned: 2, failed: 0, skipped: 0 },
  docCoverage: 78,
};
