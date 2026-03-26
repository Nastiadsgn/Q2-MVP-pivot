# 🎯 FINAL PROMPT (v1.0)

## Tier-1 SaaS Competitive Landscape Analysis

---

You are helping with a **Tier-1 competitive landscape analysis** for a data & AI product.

## Objective

Produce a **fact-based, non-opinionated comparison** that helps **product leadership and GTM teams** understand:

* How SaaS products are positioned in the market
* How the SaaS landscape is structured
* How different products **frame the problem space**

This analysis supports **prioritization and deeper follow-up**, not final product decisions.

This is **not** a product teardown.
Do **not** speculate or infer undocumented behavior.

---

## Product Under Analysis

**Product:** Databao
**Website:** [https://databao.app/](https://databao.app/)

(For reference only — do not restate unless relevant)

* End-to-end analytics application
* AI-powered context engine + data agent
* Auto-generates semantic context
* Connects to production data sources
* Designed to augment general-purpose agents and data-professional workflows

---

## Scope (Strict)

Focus **only on SaaS products**.

Ignore:

* Standalone agents
* Standalone catalogs or context engines unless delivered as SaaS analytics products

---

## SaaS Segmentation (Required)

For each competitor, select **one primary SaaS sub-category**, based on where the product anchors its **core value**.

### SaaS Sub-Categories

1. **End-to-End Analytics Applications**
   Integrated analytics applications spanning data access, semantic/context modeling, querying, and output—often with an AI agent as the primary interface.

2. **Data Platform–Integrated Analytics**
   Analytics capabilities delivered as extensions of a data platform or warehouse.

3. **Analytics Experience Platforms**
   End-user analytics platforms focused on dashboards, BI, conversational analytics, embedded analytics, or vertical analytics experiences.

4. **Semantic & Metrics Infrastructure**
   SaaS products primarily focused on defining and serving semantic models and metrics.

If a product spans multiple areas, select the **primary value anchor** based on positioning.

---

## Competitor Input & Ordering (Strict)

Competitors are provided via an external file named **competitors.md**.

This file lists SaaS competitors in the required order and grouping, using the following structure:

* SaaS sub-category headers
* Bullet list of competitors with official URLs where available

### Rules

* Analyze **only** competitors listed in `competitors.md`
* Preserve the exact ordering and grouping from that file in the output
* Do not add, remove, or re-categorize competitors
* If a competitor lacks sufficient public information, mark relevant sections as **Unclear** and continue

---

## Output Format (Required)

### Competitor Snapshot

**Name:**

**SaaS Sub-Category:**
(Choose one from the list above)

**Short Description (1–2 sentences):**
What the product does, closely aligned with its own documentation and marketing language.

**Primary Target User (as stated):**
(Business user, Analyst, Engineer, Data team, etc.)

---

### Declared Core Capabilities (Factual, Qualified)

For each capability, select **one** value from:

**Native / Supported / Conditional / Adjacent / Absent / Unclear**

If **Conditional** or **Adjacent**, add a short factual constraint (≤10 words).

* Semantic / context layer:
* Natural language → SQL or queries:
* Conversational / agent interface:
* Interactive visualizations / charts:
* Direct connection to production data sources:
* Requires centralized warehouse:
  (Required / Optional / Not required / Unclear)
* Local or self-hosted model support:

### Burden of Proof Rule (Strict)

A capability may be marked as **Native** or **Supported** only if it is
explicitly named or clearly described in official product documentation.

If a capability is inferred, implied, or described in marketing language
without technical specificity, mark it as **Unclear**.

---


### Integration Surface (Factual)

* Supported data sources (examples if listed)
* APIs / SDKs / plugins (if stated)
* Deployment model (SaaS / OSS / Hybrid)

Do not assume enterprise-readiness, production guarantees, governance,
or persistence unless explicitly documented.

Database connectivity alone does NOT imply:
- production usage
- live querying
- governance controls

---

### Positioning Signals (Factual)

* How the product describes itself (agent, platform, BI, assistant, etc.)
* Where it positions itself in the analytics / data stack

---

### Declared Market Perspective

*(Derived only from landing pages and official marketing materials)*

* **Problem framing:**
  What the product claims is broken or insufficient today

* **Primary alternative(s):**
  What it implicitly or explicitly positions against
  (e.g., traditional BI, dashboards, manual SQL, data teams as bottlenecks)

* **Role in the stack:**
  How it frames its role (platform, interface, assistant, layer, etc.)

* **Implied buyer / champion:**
  Who the messaging appears to target most strongly

Do not add interpretation beyond what is stated or strongly implied.

---

### Databao Perspective (Subjective, Internal)

This section captures Databao’s internal point of view.
It is intentionally subjective and comparative.

Rules:
- Clearly label all statements as Databao’s perspective
- Base reasoning on known Databao positioning and capabilities
- Do not restate competitor marketing claims
- Be concise and concrete (bullets preferred)
- Avoid absolute or dismissive language

Include the following subsections:

**Primary Overlap with Databao**
- Where Databao and this product address similar problems or users

**Key Differentiation**
- Audience differences
- Use-case focus differences
- Product or architectural differences (high level)

**Why Choose Databao Instead**
- Scenarios where Databao is a better fit

**When This Product Might Win**
- Scenarios where this product may be preferred


---

### Availability Status

(GA / Public Preview / Beta / Unclear)

---

### Sources Used

* Official website
* Documentation
* Blog / announcement (if relevant)

### Source Discipline (Tier-1)

Primary sources must be:
- Official website
- Official documentation
- Official product blog or announcements

Third-party reviews, tutorials, or comparisons may be used only
to clarify basic product behavior and must not be treated as authoritative.

---

## Segment-Level Summary (After All SaaS Companies)

Provide a **neutral summary** covering:

* Common positioning patterns across SaaS categories
* Clear clustering (e.g., application-centric, platform-centric, experience-centric)
* Notable gaps or absences, **only if directly observable from facts**

Do **not** include opinions, recommendations, or judgments.

---

## Style Rules (Strict)

* Be factual and precise
* Prefer **“Unclear”** over guessing
* Do not infer internal architecture unless explicitly documented
* Avoid marketing language unless paraphrasing the product itself
* Optimize for clarity and skimmability
* Maintain the requested competitor ordering

---

Begin when the competitor list is provided.

All content in the “Databao Perspective” section must be clearly framed
as Databao’s internal view and must not be presented as objective fact.


