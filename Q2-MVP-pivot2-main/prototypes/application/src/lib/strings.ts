import stringsData from './strings.json';

export interface Strings {
  sidebar: {
    workspace: string;
    navProjects: string;
    navIntegrations: string;
    navMembers: string;
    navSettings: string;
  };
  header: {
    contactUs: string;
    joinDiscord: string;
    emailUs: string;
    accountSettings: string;
    appearance: string;
    light: string;
    dark: string;
    system: string;
    databaoCli: string;
    docs: string;
    termsOfService: string;
    signOut: string;
    environment: string;
  };
  landing: {
    signInTitle: string;
    signUpTitle: string;
    continueWithGitHub: string;
    continuing: string;
    authError: string;
    termsNotice: string;
    termsOfServiceLink: string;
    switchToSignUp: string;
    switchToSignIn: string;
    signUpLink: string;
    signInLink: string;
  };
  dashboard: {
    title: string;
    apiCalls: string;
    cost: string;
    activeProjects: string;
    members: string;
    recentActivity: string;
    usageChart: string;
    last7Days: string;
    last30Days: string;
    noActivity: string;
  };
  projectList: {
    title: string;
    emptyTitle: string;
    addProject: string;
    cliTeaser: string;
    noMatchingProjects: string;
    searchPlaceholder: string;
    columnName: string;
    columnLastActivity: string;
    columnState: string;
    columnApiCalls: string;
  };
  projectDetail: {
    placeholder: string;
    deleteProject: string;
    repository: string;
    owner: string;
    created: string;
    errorTitle: string;
    deleteDialogTitle: string;
    deleteDialogConfirm: string;
    cancel: string;
    delete: string;
  };
  distributionTabs: {
    cursor: string;
    claudeDesktop: string;
    mcpJsonSnippet: string;
    claudeConfigSnippet: string;
    copy: string;
    copied: string;
    setupInstructions: string;
    cursorInstructions: string[];
    claudeInstructions: string[];
  };
  repositoryPicker: {
    title: string;
    description: string;
    searchPlaceholder: string;
    singleProjectNotice: string;
    cancel: string;
    importProject: string;
    importProjects: string;
    importing: string;
  };
  accountSettings: {
    backToProjects: string;
    title: string;
    tabGeneral: string;
    tabTokens: string;
    githubUsername: string;
    tokensTitle: string;
    tokensDescription: string;
    noTokens: string;
    tokenName: string;
    tokenPreview: string;
    tokenCreated: string;
    tokenExpires: string;
    addToken: string;
    addTokenDialogTitle: string;
    addTokenDialogDescription: string;
    addTokenTitle: string;
    addTokenTitlePlaceholder: string;
    addTokenExpiration: string;
    addTokenExpiration7d: string;
    addTokenExpiration30d: string;
    addTokenExpiration1y: string;
    addTokenExpirationNone: string;
    addTokenCreate: string;
    addTokenCreated: string;
    addTokenRevealTitle: string;
    addTokenRevealWarning: string;
    addTokenCopy: string;
    addTokenCopied: string;
    addTokenDone: string;
    tokenNoExpiration: string;
    revokeToken: string;
    revokeTokenDialogTitle: string;
    revokeTokenDialogConfirm: string;
    signOutTitle: string;
    signOutDescription: string;
    signOut: string;
  };
  badges: {
    running: string;
    importing: string;
    pending: string;
    error: string;
  };
  common: {
    cancel: string;
    save: string;
    delete: string;
  };
  mcpConfig: {
    cursorTemplate: string;
    claudeTemplate: string;
  };
  termsOfService: {
    title: string;
    lastUpdated: string;
    content: string;
  };
}

export const strings: Strings = stringsData;
