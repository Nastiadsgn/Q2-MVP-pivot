# Holistics

## Competitor Snapshot

**Name:** Holistics

**SaaS Sub-Category:** Analytics Experience Platforms

**Short Description (1–2 sentences):**
Holistics is a self-service BI platform that combines business intelligence with software development best practices through Analytics-as-Code, Git integration, and semantic modeling. It features Holistics AI for natural language data exploration with transparent, verifiable results.

**Primary Target User (as stated):**
Data teams, analytics engineers, business analysts, non-technical stakeholders

---

## Declared Core Capabilities (Factual, Qualified)

* **Semantic / context layer:** Native — Centralized semantic modeling layer
* **Natural language → SQL or queries:** Native — Holistics AI for conversational queries
* **Conversational / agent interface:** Native — Holistics AI with transparent results
* **Interactive visualizations / charts:** Native — Canvas Dashboard for flexible visualizations
* **Direct connection to production data sources:** Native — Connects to major cloud data warehouses
* **Requires centralized warehouse:** Required
* **Local or self-hosted model support:** Unclear — Model hosting details not specified

---

## Integration Surface (Factual)

**Supported data sources:**
* Amazon Redshift
* Google BigQuery
* Snowflake
* PostgreSQL
* MySQL
* Microsoft SQL Server
* Databricks SQL

**APIs / SDKs / plugins:**
* Git integration for version control
* dbt integration for modern data stack
* Analytics-as-Code approach
* Documentation at docs.holistics.io

**Deployment model:**
* SaaS — Cloud-based platform

---

## Positioning Signals (Factual)

**How the product describes itself:**
* "Self-service BI platform"
* "Analytics as-Code"
* "Looker alternative"
* Software development best practices for analytics

**Where it positions itself in the analytics / data stack:**
* Self-service BI layer above cloud data warehouses
* Code-first analytics platform with Git workflows
* Alternative to traditional drag-and-drop BI tools

---

## Declared Market Perspective

**Problem framing:**
* Traditional BI tools lack reliability and maintainability
* Business users depend too heavily on data teams for standard requests
* Analytics logic is scattered across multiple reports without reusability
* BI platforms don't support code review and version control workflows
* Natural language BI tools lack transparency in how results are generated

**Primary alternative(s):**
* Looker (explicitly positioned as alternative)
* Traditional drag-and-drop BI tools
* Manual SQL writing without semantic layer
* Natural language BI without verifiable results

**Role in the stack:**
* Self-service BI platform with code-first approach
* Semantic modeling layer for metrics consistency
* Git-integrated analytics workflow platform
* Natural language query layer with transparent AI (Holistics AI)

**Implied buyer / champion:**
* Data teams and analytics engineers prioritizing code-based workflows
* Organizations using dbt and modern data stack
* Teams wanting Git-based version control for analytics
* Business analysts seeking self-service with governance

---

## Databao Perspective (Subjective, Internal)

**Primary Overlap with Databao:**
* Both provide semantic modeling layers for consistent metrics
* Both offer natural language interfaces with emphasis on transparency
* Both support modern data warehouse connections
* Both target reducing data team bottlenecks

**Key Differentiation:**
* **Use-case focus**: Holistics provides full self-service BI platform with dashboards; Databao provides data agent and semantic context engine
* **Semantic approach**: Holistics uses code-defined models with Git workflows; Databao auto-generates semantic context from multiple sources
* **Audience**: Holistics targets analytics engineers using code-first workflows; Databao targets data teams integrating analytics capabilities
* **Architecture**: Holistics is BI platform-first with Canvas dashboards; Databao is agent-first with flexible integration

**Why Choose Databao Instead:**
* Organizations not needing full BI platform with dashboard UI
* Teams wanting auto-generated semantic context rather than code-defined models
* Use cases requiring direct database connections without warehouse requirement
* Need for open-source components and bring-your-own-key LLM deployment
* Organizations wanting semantic context from BI tools, documents, and spreadsheets
* Preference for agent-first architecture over dashboard-first BI platform

**When This Product Might Win:**
* Data teams prioritizing code-first, Git-based analytics workflows
* Organizations using dbt and modern data stack heavily
* Teams wanting version control and code review for BI logic
* Preference for centralized semantic layer with reusable metrics across reports
* Use cases requiring Canvas-style narrative dashboards
* Analytics engineers seeking Looker alternative with better Git integration

---

## Availability Status

GA (General Availability)

---

## Sources Used

* Official website: https://www.holistics.io/
* Documentation: https://docs.holistics.io/
