# Solution experience strategy

# Decision topic 1: Monetization ambiguity is distorting product decisions

We committed to a "free and open source local version" without validating the monetization model. This unproven position creates two problems:

- It forces every feature conversation into "what justifies the managed service?" rather than "what creates the most value for customers?"
- It sets a hard-to-reverse expectation of free. Backpedaling from open source is nearly impossible.

Examples of impact:

- **Feature X placement.** We debate whether feature X (e.g. guardrails) should be gated behind the managed service, rather than asking where they deliver the best user experience.
- **Web service justification.** The web service must constantly earn its place against the free local alternative. Value should dictate where features live — CLI, web, Slack — and monetization should follow the experience, not constrain it.
- **CLI vs. managed service lifecycle.** Framing the product as two competing offerings rather than one coherent experience is a direct symptom of this ambiguity.
- **Not discussing thinking from a business first perspective.** If the local experience is where value lives then it should not be free and open source.

## Recommendation: Defer the monetization decision

We lack the customer understanding to define pricing or monetization now. Defer the decision fully. That means:

### Do not ship an open source version of the product

The core product (CLI + web service) is not open source. Open-sourcing creates an implicit "free forever" promise that constrains future business models and is extremely difficult to reverse. The difficulty is not technical — it is accumulated user expectations and experience design decisions made, sales motions, and organizational structure built around a free model.

### Frame all pieces as one single product that is free during beta, not permanently

The product, including CLI, web service, and anything else is available at no cost during the current development phase. This is temporary, not a pricing decision. What we do commit to:

- No vendor lock-in. (Though we will need some retention effect later.)
- Open standards: dbt, OpenTelemetry, Git, eventually OSI.
- Portable semantic layers — customers keep everything they built if they leave.

This preserves optionality. In 9–12 months, we could decide between:

- Everything is paid. CLI and web service are one managed service (see Decision 3).
- CLI becomes free and open source to drive growth toward a paid managed service.
- Under either path, usage-based pricing, per-seat licensing, or any other model remains viable.

### Only open source the benchmark-leading agents, not the product

The barebone agents that top Spider2 should be open source. They serve brand recognition, community trust, and technical proof. The product agents can diverge from open source ones — tuned and optimized for the product experience. This gives us:

- Open source credibility without giving away the commercial product.
- Freedom to evolve product agents independently of public benchmarks.

### What changes

We stop asking "what justifies the managed service?" and start asking: **where is the best experience for customers to generate semantic layer & configure, deploy, and manage their agents?**

Features live where they create the best experience. Guardrails might be configured in the project and enforced by the web service. Benchmarks live in the CLI but runs on web service. RBAC lives in the web console. The monetization model follows the value map, not the other way around.

---

# Decision topic 2: Defer building a self-service experience (in SaaS/managed service) that abstract aways the underlying technology

We discussed making the managed experience fully self-serve with no local counterpart — abstracting away technical primitives entirely.

| Technical primitive we skip | What the user does instead |
|---|---|
| dbt/semantic layer YAML files | Connect database and knowledge sources, then go |
| Technical benchmarks with golden queries | Agent answers user-mined questions; domain experts mark correct answers |
| Git-based human-in-the-loop workflow | Agent suggests answers; approved answers silently added to the semantic layer |
| Slack and integration setup | Same |
| Monitoring via benchmarks/tracing technical tools | System auto-schedules benchmarks, tracks drift, suggests queries for benchmark. Users review summaries only. |
| Usage metrics guiding semantic generation by CLI based flow | Simple dashboards — no manual analytics setup required |

This vision aligns with the previous Lighthouse concept, but it is a different product position from where we are focused now:

- It targets a fundamentally different market: low-tech data teams and business departments.
- It requires abstraction and sophistication (chart generation, Teams integration, vertical features) we are not ready to deliver.
- It shifts the competitive landscape from data infrastructure (Snowflake, dbt) to off-the-shelf BI (PowerBI, Tableau, vertical SaaS).
- It renders most of what we've built — CLI, Git-based collaboration, semantic layer management — unnecessary.
- It needs different marketing, sales, pricing, and UX.

This is a totally different product experience. It’s a valid market option, but we can’t chase both at once — our focus must stay single-threaded for now.

## Recommendation: Keep focused on high-skilled data teams

We may abstract the technology later when the toolset stabilizes. If we pursue this, it should be a deliberate effort aligning GTM, Product, and Engineering. For now, this is a future expansion. Likely for 2027 or a pivot based on PoCs feedback.

---

# Decision topic 3: Product toolkit vs. managed service

Assuming both decisions above follow the recommendations, the central question is how customers experience and deploy the product. Both options target advanced data teams but differ in delivery, customer relationship, and business trajectory.

## The product toolkit

The product is packaged as tools — CLI, agents, observability integrations, a thin headless service — that customers deploy and manage on their own infrastructure. No managed web service. The customer buys a license and operates everything themselves.

The toolkit would include:

- CLI for semantic layer generation and benchmarking
- Agents for question answering and self-improvement. Slack bot ready to deploy.
- OpenTelemetry-based observability connected to the customer's tracing infrastructure
- A thin headless service for usage collection, triggering self-improvement flow, and serving agents to surfaces
- No or minimal web UI deployed and managed by customer

**Pros:**

- **Speed to market.** Most components already exist. Fastest path to PoCs.
- **Lower operational burden.** No infrastructure, SREs, or customer success for a managed service.
- **Fits engineering culture.** Aligns with current org strengths and open-source DNA/mindset.
- **PoC learning.** Rapid experimentation with customers to find gaps.
- **On-premise friendly.** Some customers may require running everything on their own infrastructure.

**Cons:**

- **No clear monetization path.** Toolkits rarely generate significant revenue. Companies that monetize usually turn toolkits into managed services.
- **Does not test willingness to pay for a service.** Toolkit PoCs test whether customers can self-manage, not whether they would pay for a managed product. Those learnings do not transfer.
- **Valley between toolkit and service.** Transitioning is not just a technology gap — it is a business, organizational, experience design, and customer-expectation gap.
- **Customer migration risk.** Customers who deploy on their own infrastructure build processes around self-management and resist moving to a managed service.
- **Weak board position.** "We ran 10 PoCs with a toolkit but have no managed service or monetization path" is not a strong position for a funding round.

## The managed service

The product is one coherent managed experience. An agent on the engineer's machine, the web console, and the Slack bot are all part of the same offering. No component needs to justify its existence in isolation. The value is the sum of all parts working together.

The customer authenticates against the managed platform from the first CLI interaction. Everything after that — generating a semantic layer, deploying an agent, configuring guardrails, receiving Slack notifications — is part of the same gated, eventually paid, not-open-source product.

Components include:

- Agent on the analytics engineer's machine for semantic layer creation and iteration
- Web console for deployment, guardrails, RBAC, tracing, usage stats, and self-improvement orchestration
- Slack and other integrations for business user interaction
- Git-based collaboration with the dbt project as source of truth
- Secrets, database connections, and API key management

**Pros:**

- **Tests willingness to pay early.** From day one, customers interact with a managed service. We learn about deployment comfort, operational needs, and buying objections directly.
- **Clear monetization trajectory.** Per-seat, per-usage, tiered plans — the infrastructure for charging is in place even if we don't charge yet.
- **Richer feature surface.** RBAC, tracing dashboards, usage stats, guardrails UI, secrets management. Table stakes for production deployment.
- **Easier customer migration.** Customers who start managed can be upgraded to upper tiers automatically.
- **Organizational alignment.** Building a managed service forces the team structure we need: reliable service, customer success, SRE.
- **Stronger board position.** "We have a managed service, N non-paid customers with usage, usage data, and a monetization plan."
- **Experience freedom.** Features live wherever they create the best experience without justification gymnastics.
- **Usage statistics.** Comprehensive data on real usage and adoption patterns.

**Cons:**

- **Slower to market.** A minimal managed service takes months longer than a toolkit PoC. The team must scope ruthlessly.
- **Operational complexity.** Uptime, security, compliance, and customer data handling from day one.
- **Sign-up friction.** Requiring authentication before evaluation adds friction. But it also filters low-intent users but may slow initial adoption.
- **Engineering pushback risk.** The team has a local-first, open-source mindset. The pivot needs careful communication.
- **Risk of over-building.** The service must start minimal and grow based on customer demand.

## Recommendation: Start with a minimal managed service

Start with a super-minimal version scoped for customer PoCs in late Q2/Q3.

Based on customer feedback, we layer in granular RBAC (beyond projects), agent tracing, usage statistics, multi-agent per project support, and self-improvement automation. The CLI remains the primary tool for data engineers. The managed service is where they deploy, configure, and operationalize.

If we choose the toolkit path instead, we need to migrate to a managed service in Q3/Q4 to avoid entering 2027 without a monetization strategy and a growoth story for "fundraising".
