# Databao Cloud — Blueprint

## First Platform Flow (Single Source of Truth)

You are implementing the **Databao Cloud web application prototype**.

This document defines the **entire allowed UI, behavior, and flow surface** for the *First Platform Flow*.
Treat it as **authoritative and exhaustive**.

---

## 1. GLOBAL RULES (NON-NEGOTIABLE)

* This document is the **only source of truth**
* Anything **not explicitly described must not be implemented**
* There is **exactly one supported end-to-end flow**
* Product, design, and prototype code must remain aligned
* Prefer clarity and correctness over interpretation
* If something is unclear, **do not invent behavior**
* **GitHub links** must always display a **GitHub icon + text label** — external link icon appears on hover only
* Authenticate via **GitHub OAuth**
* Select an existing GitHub repository
* Create **one Databao Project per Repository**
* Expose each project as an **MCP server**

### Structural Characteristics
* Projects are **flat** (no hierarchy)
* MCP is **enabled by default**
* Projects can be removed
* Personal revokable tokens make MCP available to clients with that token
* All configuration lives in **Git**
* New projects can be added later via the header button

---

## 2. USER TYPES (STRICT)

### 2.1 Builder (Primary, Full UI)

**Capabilities**

* GitHub authentication
* Repository browsing and eligibility detection
* Import repositories as projects
* Add projects later
* View and manage projects
* Distribute project context
* Manage MCP access via personal revokable tokens
* Open account settings
* Set appearance preference (Light / Dark / System) via avatar menu in sidebar
* View dashboard with workspace-level metrics
* View project MCP configuration, members, and settings
* Manage integrations

**Restrictions**

* No inviting users (button present but not wired)
* No role management
* No UI configuration (except theme)

---

### 2.2 Consumer (Read-Only)

Read-only access to view/copy MCP configs and download static context. No project management capabilities. (Not the focus of this prototype.)

---

## 3. CORE ENTITIES

**GitHub Repository**: 
Creates a Project, maps 1:1 to Project

**Databao Project**: 
Serves context. 
Properties: 
- title
- source repo
- owner
- date created
- last activity
- API calls count
- guardrails (strict mode toggle)
- states
 - import states:
   - Pending
   - Error (Not a Databao project, No context folder, Actions: Remove Project)
   - Success (MCP is started)
 - MCP states:
    - Starting (shown as "Importing" badge with spinner)
    - Running (default mode, green dot)
    - Error (MCP stopped, MCP not available, Actions: Try again)

**Access token**: 
Manages client access to project MCPs
Owned by a user, created per project in MCP tab
Triggers a toast notification once created
Properties:
  - Title
  - Token (displayed only once during creation, with copy action; thereafter shown as *****1234)
  - Expiration date (7 days / 30 days / 1 year / No expiration)
  - Actions:
    - Revoke token (with confirmation dialog)

---

## 4. OUT OF SCOPE

* No CLI (link only) · No billing/quotas · No background sync · No project hierarchy
* No real-time sync · No notifications outside app
* No mobile layouts · No offline mode

---

## 5. CANONICAL FLOW

1. **Landing** GitHub OAuth → Sign up / Sign in → Dashboard (Home)
2. **Dashboard** (Home) → Overview of workspace metrics, projects, requests
3. **Sidebar** Projects → hover flyout → Select project → Project Detail
4. **Project Detail** → Tabs: MCP, Settings, Members
5. **MCP Tab** → Copy MCP configuration for Client (Cursor / Claude Desktop)
6. **Header** Add project button → Repository Selection → Import → Project Detail
7. **Account Settings** → Accessible via avatar menu in sidebar → breadcrumb navigates to Home
8. **Members** page → Team members overview
9. **Integrations** page → Integration cards and configuration
10. **Terms of Service** → Accessible via link on Landing and link in avatar menu

---

## 6. GLOBAL UI ELEMENTS

### App Shell Layout

- **Sidebar** (left, fixed `w-56`, full height, border-right)
- **Header** (top, sticky, within main content area)
- **Main content** (fills remaining space)

### Sidebar

**Top section:**
- Databao wordmark logo (links to Home)

**Navigation:**
- Home
- Projects (hover flyout with project list, state dots, click selects project and navigates to `/projects`)
- Integrations
- Members

**Footer (border-top):**
- Avatar menu trigger: user avatar, email, role
  - User name + email (static header)
  - Account settings (links to `/account`)
  - Appearance (Light / Dark / System flyout)
  - Databao CLI (external link to GitHub)
  - Docs (external link)
  - Terms of Service (links to `/terms`)
  - Sign out (destructive)

### Header

- Sticky top bar with blur backdrop
- Left: Workspace avatar (primary-colored initials) + breadcrumb
  - On `/projects/:id` with selected project: `workspace / project-title`
  - On `/account`: `workspace / Account settings`
  - Otherwise: workspace name only
- Right (context-sensitive):
  - `/`, `/projects`, `/projects/:id`: "Add project" button (Plus icon) — opens repository picker
  - `/integrations`: "Integration request" button
  - `/members`: "Invite members" button


---

## 7. SCREENS

### 7.1 Dashboard (Home `/`)

Shown when authenticated. Landing page when not authenticated.

**Projects table:**
- Columns: Name (with state dot), Repository (GitHub icon + repo name), Last activity, Members (count), Guardrails (N active / None)
- Row click selects project and navigates to `/projects`

**Requests:**
- Feedback entries with query, project, user, time, priority badge (High / Normal / Low)

### 7.2 Project List (`/projects`)

Projects are accessed via the **sidebar flyout dropdown** on the Projects nav item, or by navigating to `/projects`.

**Flyout behavior:**
- Opens on hover
- Lists all projects with state dots (green=running, amber=importing, gray=pending, red=error)
- Click selects project and navigates to `/projects/:id`
- Empty state: "No projects yet" text

**Project list page (`/projects`):**
- Heading: "All projects"
- Responsive card grid (1/2/3 columns)
- Each card: project title, last activity (relative time), state badge (with spinner for importing/pending), repository name, guardrails indicator
- Selected card: ring highlight
- Click navigates to `/projects/:id`
- Empty state: CLI teaser + Import CTA button

### 7.3 Project Detail Panel (`/projects`)

- Full-width panel (no split view — project selection is via sidebar)
- Shows a placeholder if no project is selected (muted icon + text teasing MCP details)

**Title area:**
- State dot (colored by project state)
- Project title (`h1`)
- Subtitle: "Updated {relative time} · {repository URL}"

**Error banner** (when `project.state === 'error'` and `errorMessage` set):
- Bordered destructive banner with AlertCircle icon, error title, error message
- Displayed between title area and tabs (does not replace tabs)

**Tabs** (no gap between tab bar and content):

#### MCP tab
Shown only when `project.state === 'running'`. Otherwise displays: "MCP configuration will be available once the project is running."

**Nested tabs** (each with product icon):
- **Cursor** (mcp.json)
- **Claude Desktop** (claude_desktop_config.json)

**Each sub-tab shows:**
- Header row: snippet label (e.g. "mcp.json")
- Config snippet (JSON template with `{serverName}` derived from project title) with **Copy** / **Copied!** button overlaid on hover (top-right, resets after 2 seconds)
- **Collapsible "Setup Instructions"** with numbered steps

**Access Tokens section** (below config tabs, separated by border-top):
- Header: "Access Tokens" + **"Create token"** button (outline, small, Plus icon) — opens add token dialog inline
- Empty state: key icon + "no tokens" message
- Token table: Name, Preview (*****1234 mono), Expires (or "No expiration"), Revoke action
- **Add token flow:** dialog with name input, expiration select (7 days / 30 days / 1 year / No expiration), Cancel / Create → toast success → reveal state with copy
- **Revoke flow:** confirmation dialog with token name, Cancel / Revoke (destructive)

**Behavior:**
- Copy state resets when project selection changes
- Active main tab resets to `mcp` on project change

#### Settings tab
- **Secrets** section: heading, list of masked secret names (first 6 chars + dots) with Delete button each. Initial mock entries: `SALES_ANALYTICS_API_KEY`, `ANTHROPIC_API_KEY`.
- **Details** section: GitHub repo link (with GitHub icon), created time, owner
- **Guardrails** section (no top border separator): heading + "Strict mode" toggle (Switch). On: "If a requested metric is unavailable, no answer will be generated." Off: "An answer will still be provided, and a metric may be generated automatically." with amber warning note about unreviewed metrics. Default: on.
- **Delete project** (top border separator): destructive button → confirmation dialog with project title

#### Members tab
- **"Project members"** heading + **"Invite"** button (not wired)
- **Table** from mock data: avatar initials, name/email ("Invite pending" for pending invites), role badge (Admin / Contributor / Consumer), joined date, actions (ellipsis, not wired)

### 7.4 Repository Selection

Modal dialog with search. Max width 640px, max height 80vh.

**Info strip:** muted background with Info icon, description text + single-project notice.

**Search:** Input with search icon, filters by repo name or full name.

**Row content:**
- Full-width selectable button per repo
- Checkbox + repository name
- GitHub link (icon + full name, external link on hover)
- Selected state: primary border + accent background

**Behavior:**
- Checkbox selection (multi-select supported)
- Import enabled when at least one repository selected
- Import button label: singular/plural based on selection count
- On Import: dialog closes, repos added to project list with state "Importing"
- On close/cancel: all selections cleared, search cleared

### 7.5 Account Settings (`/account`)

**Layout**
- Centered (`max-w-4xl`), single-page (no tabs)
- Header breadcrumb: `workspace / Account settings` (workspace links to `/`)
- Page title

**User information:**
- User icon + name, Mail icon + email, GitHub icon + linked username (external link on hover)
- User avatar image (circular, right side)
- Sign out button (outline) + Delete account button (destructive)

### 7.6 Members (`/members`)

**Summary tiles (4):** Total members, Admins, Contributors, Consumers (counts)

**Members table:**
- Avatar/initials (gray if invite pending)
- Display name or email
- Role badge (admin / contributor / consumer)
- Access column (admins: "All projects"; others: project name chips)
- Joined date
- Actions menu button (visual only, not wired)

### 7.7 Integrations (`/integrations`)

**Layout:** Single-column stack of large self-contained cards. No detail panel — each card is self-contained.

**Card structure:**
- Large icon (`h-14 w-14`, brand-colored rounded square; real SVG for Slack, letter fallback for others)
- Integration name + status badge inline on the same line
- Description below the name
- Primary action button right-aligned

**Card states:**
- **Connected:** green "Connected" badge inline after name, "Disconnect" button on the right
- **Available:** "Connect to {platform}" button with external-link icon on the right (setup happens inside the external platform, e.g. Slack)
- **Coming soon:** "Coming soon" badge (secondary) inline after name, card at reduced opacity, no action button

**Slack-specific behavior:**
- Primary action is install / connect — redirects to Slack OAuth
- After the Slack app is approved, the UI is only "turn it on for the company" — no settings form
- Rest of the setup is managed inside Slack

### 7.8 Landing

**Layout:**
- Centered, full height
- Sign-in / sign-up toggle (switches copy, same CTA)
- **Continue with GitHub** button (with GitHub icon)
- Terms of Service notice (footer link to `/terms`)

**States:**
- Loading (spinner + "Continuing..." on button, disabled)
- Error (destructive text under button — wired but not exercised by mock flow)
- Success → Dashboard (sign-in with existing projects) or Dashboard (sign-up without projects)

### 7.9 Terms of Service (`/terms`)

- Back button linking to `/`
- Title + last updated date
- Body text from strings, split into paragraphs

---

## 8. IMPLEMENTATION NOTES

**Tech:**
- Next.js (App Router)
- shadcn/ui (Radix primitives)
- Tailwind CSS (v4, CSS-first theme tokens)
- next-themes (class-based dark mode, default: system)
- Sonner (toast notifications)

**Style:**
- Text links underline on hover
- Clear, concise, technical copy
- Action-oriented labels

**UI**
- Inter font (Google Fonts, 400–700)
- Blue primary color (oklch hue 255)
- Desktop-first
- Dark mode supported (`.dark` class variant)
- Optimized for high density information
- Sidebar navigation (`w-56`, fixed left)
- No gap between tab bar and tab content in project detail panel

**Copy**: Managed in `src/lib/strings.json` (TypeScript wrapper at `src/lib/strings.ts`)
