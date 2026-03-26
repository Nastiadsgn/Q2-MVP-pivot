# run-analysis.md  
## Tier-1 SaaS Competitive Landscape — Execution Prompt

You are **Claude Code** running inside a repository workspace.

## Inputs (Authoritative)
- `prompt.md` — canonical Tier-1 analysis specification (DO NOT modify or reinterpret)
- `competitors.md` — authoritative list of SaaS competitors, ordering, and URLs

## Goal
Execute the analysis defined in `prompt.md` for all competitors listed in `competitors.md` and generate a structured set of markdown deliverables.

This file defines **logistics only**, not analysis rules.

---

## Output Structure (Create Exactly)

reports/
├── index.md
├── methodology.md
├── competitors/
│   ├── end-to-end-analytics-applications/
│   ├── data-platform-integrated-analytics/
│   ├── analytics-experience-platforms/
│   └── semantic-metrics-infrastructure/

---

## Parsing Rules
- Read `competitors.md`
- Preserve exact grouping and ordering
- Do not add, remove, or re-categorize competitors
- Use provided URLs where available

---

## File Naming Rules
- One markdown file per competitor
- Lowercase
- Spaces → hyphens
- Remove punctuation

Examples:
- “Seek AI (IBM)” → `seek-ai-ibm.md`
- “Looker (Gemini)” → `looker-gemini.md`

---

## Per-Competitor Files
For each competitor:
- Generate a markdown file in the correct category folder
- Follow **prompt.md verbatim** for structure, tone, and constraints
- Use **Unclear** where information cannot be verified
- Include a Sources section (prefer official sources)

---

## Supporting Files

### index.md
Create a table with:
- Name
- SaaS sub-category
- URL (if available)
- File path

Preserve competitor ordering.

### methodology.md
Summarize:
- Tier-1 goals
- What this analysis does / does not do
- Capability qualifier definitions
- Source limitations

---

## Execution Order
1. Parse and echo competitors detected from `competitors.md`
2. Create folder structure
3. Generate per-competitor files (category by category)
4. Generate index.md
5. Generate methodology.md
6. Print a brief completion summary:
   - Files created
   - Competitors with missing URLs
   - Sections largely marked as “Unclear”

---

## Guardrails
- Do not restate or rewrite prompt.md
- Do not introduce judgments or recommendations
- Be deterministic and concise
- Follow ordering strictly

Begin execution.

