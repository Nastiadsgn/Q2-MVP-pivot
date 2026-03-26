# Where we are coming from

1. **Q4**: Built core technical solution components to evaluate the problem space.
2. **Q4**: Learned that customers' main priority is having an end-to-end (e2e) solution for business users. Building the semantic layer is the initial bottleneck.
3. **Q1**: Integrated solution components.
4. **Q1**: Did not pursue a full e2e product because of time constraints

**Next steps:**  
In Q2, our goal is to build and deliver complete e2e user flows.

# Take-off: project readiness

### The vision

Data professionals go from zero to ready (reliable, accurate) databao project in the shortest amount of time via automated benchmark & semantic layer generation, and assisted project configuration. Because time to readiness is shorter than other ecosystems (e.g. dbt cloud, snowflake semantic views) data teams want to try our solution.

### Why it matters

- Companies don't have a semantic layer
- Data teams don't have the experience and interest to build and maintain a high quality benchmark (yet)
- Data teams will be as restrictive with data access as possible
- Data teams will resist manual effort given high degree of uncertainty (or will gravitate towards established vendors)

### Who

Data engineer/Analytics engineer/Data team leads preparing a project

### Happy Flow

1. Extract knowledge from data assets (DCE): mostly stable. Might need to improve efficiency.
2. Create a benchmark with human in the loop
3. Generate semantic layer based on extracted knowledge to fit benchmark
4. Ensure provided credentials can be used to answer questions
5. Test agent locally
6. Import project from git and configure secrets to run on Web service

### Where it happens

1. Mostly on Local machine
2. Some in Web service

### First iteration

1. AI assisted project preparation where possible, documentation/samples/tools where automation complexity is too high to deliver in Q2.
2. Keep it mostly local inside CLI. Test agent with streamlit app (optimized for data professional but simple)
3. Ensure flow from project managed via CLI to Web service is smooth (including service credentials)

### Strategic notes

1. Data professional afraid of banking on the wrong solution, not willing to go through high effort
2. Established ecosystems might have an edge (established data access, trust, partial data context, pre-existing semantic layer) so we need to over-invest on semantic layer generation to be competitive
3. The DCE (context extraction) is not done/finished but not a game changer for Q2. There's still potential for improving performance, adding new types of data sources, improving search. However, instead of working on these at the expense of having e2e journeys we'll work on them as they become blockers.
4. Adding collectors to DCE is a "infinite game". Customers need document/text ingestion, BI dashboards/semantic layers ingestion, and then each has a different vendor. We need a method to avoid playing the inifite game: 1. Start with MCP server 2. Wait for OSI conversors 3. When demand proven, and accuracy proven, and value of custom collector clear, then build it.

# Data analysis: databao project add daily value

### The vision

Business users stay where they are (Slack) and interact with agents in private chats, channels. Once they inevitably hit limitations (question cannot be answered by semantic layer) it triggers the self-improving flow (more on it later).

### Why it matters

1. Value of Databao is only realized once business users questions are answered by agent. This is the main use case.
2. A poor agent interaction due to bad experience design (on the agent or consumer UI) might likely be indistiguishable from a poor semantic layer toolset from a perception perspective
3. The business user usage is critical to create the feedback loop (statistics and individual gaps in semantic layer)

### Who

Stakeholders of data engineers/analytical engineers. Most often end operators but could also be analysts.

### Happy Flow

1. Ask question to agent (Drill question, Explain question, Deep analysis question, Monitor something, Build recurrent report for me ask)
2. Iterate through answers (Explore visually, Follow-up in Thread)
3. Get desired outcome or flag
4. Save (as trusted answer) and Share

### Where it happens

1. Slack: focus on usage in team workflows.
2. ChatGPT/Claude: focus on recall. Bring users back.

### What first iteration could look like

1. Add bot in Slack connected to Databao project
2. Ask a question in channel or private message to bot
3. Get answer and drill inside Slack UI boundaries and limitations
4. Use Slack as a foundation for collaboration shortcuts (sharing, notifications)

### Strategic aspects

1. Trying to compete with establish analytics products on UI (e.g. BI solutions) is a losing proposition. The gap is huge and the future is not there.
2. Instead of we focus on building a very simple chat-first experience leveraging Slack as a collaboration platform
3. Eventually explore OpenClaw like workflows to answer Deep analysis/Monitor/Recurrent report questions; and analytics to action
4. We might want to extend beyond metric based semantic layer definitions to add dashboard/report as code as a tool to document approved answers that can be created collaboratively between humans and agents.

# Self-improving experience

### The vision

The semantic layer continuously improves through real usage. When business users ask questions that the agent cannot answer confidently, these gaps are surfaced to data professionals who can review, prioritize, and extend the semantic layer with minimal effort. Over time, the system learns what matters to the organization and the semantic layer converges toward complete coverage of actual business needs.

### Why it matters

1. No semantic layer is complete on day one. Real value comes from incremental improvement driven by actual demand.
2. Without a feedback loop, data teams work blind—building metrics no one needs while missing the ones they do.
3. A visible queue of unanswered questions provides clear ROI justification for semantic layer maintenance.
4. Self-improving systems compound: each fix makes the next interaction better, building trust and adoption.

### Who

1. **Data engineers/Analytics engineers**: Review gaps, prioritize, and extend semantic layer definitions.
2. **Business users**: Implicitly signal gaps through their questions; explicitly validate generated answers.
3. **Data team leads**: Monitor improvement velocity and coverage metrics.

### Happy Flow

Triggers (signal collection)

a. Statistical aggregation of usage (question volume, success rate, topic clustering)
b. Questions without corresponding metrics (explicit gap detection)
c. Validated answers and dashboards (positive signal for what's working)

Actions (improvement mechanisms)

a. Generate metric suggestion from question pattern + extracted knowledge
b. Create a validated answer with human-in-the-loop approval
c. Surface coverage dashboard showing semantic layer "fit" over time

Example based of trigger of "question that cannot be confidently answered"

1. Business user asks a question that cannot be confidently answered (no matching metric, ambiguous mapping, or missing dimension)
2. Agent responds with best effort but flags the gap (if alloweed by guardrails) or hit guardrail
3. Gap is logged with context: original question, attempted interpretation, frequency of similar questions
4. System suggests metric definition or semantic layer extension based on question pattern
5. Data professional accepts, modifies, or rejects suggestion via git-based workflow OR automatically via web service
6. Semantic layer is updated automatically via web service (latest main branch)
7. Future similar questions are now answered confidently

### Where it happens

1. **Gap detection**: Automatically during agent interactions (Slack now, ChatGPT/Claude later); Statistical via web service UI data aggregation.
2. **Semantic layer updates**: Local CLI with git-based workflow (same as initial setup)
3. **Web service**: Web service allows automatic metric acceptance and reactive agent response in Slack once semantic layer is updated.

### What first iteration could look like

1. Focus only on self-improving triggered by business user questions that cannot be answered with semantic layer (With or without guardrail). No need to track usage statistics or other signals.
2. "Suggest metric" that generates a draft PR definition using extracted knowledge but also include context of the question and the answer (so manual edits are possible) OR Manual copy-paste workflow to add approved definitions to local project
3. Auto-recognize metric pushed as PR to semantic layer and update agent response in Slack once semantic layer is updated.

### Strategic notes:

1. There are many signals to trigger theself-improving flow. We need to focus on the simplest right now.
2. The most critical now is to ensure the metric definition generation is as useful as possible, and the approval process is easy. Once that is proven, then we can add more signals.

# What matters now

1. Keep it simple. Minimal feature that work e2e. We need a baseline for delivering e2e value and improving upon later.
2. Take shortcuts on technology, and aggresive segmentation choice. Add complexity later.
   E.g. customers must have slack, provide an anthropic key, and more to be discussed later today.
3. We won't be able to focus on everything for production adoption now (e.g. RBAC, SSO, etc.) This will likely the next step.
