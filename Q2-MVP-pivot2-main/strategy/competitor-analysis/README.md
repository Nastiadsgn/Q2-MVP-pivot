# Competitive Landscape Analysis

Tier-1 SaaS competitive landscape analysis for data and analytics products.

## Folder Structure

```
competitor-analysis/
├── README.md              ← You are here
├── prompt.md              ← Analysis specification
├── competitors.md         ← Competitor list (input)
├── run-analysis.md        ← Execution instructions
└── reports/               ← Generated output
    ├── index.md           ← Master list with links
    ├── methodology.md     ← Framework & definitions
    └── competitors/       ← Individual competitor analyses (21 files)
```

## How to Rerun the Analysis

1. Open this folder in Claude Code
2. Use this prompt:

```
Read run-analysis.md for execution instructions, prompt.md for the analysis specification, and competitors.md for the competitor list. Then run the full analysis.
```

This will regenerate everything under `reports/`. Existing output will be overwritten.

## What You Can Update

| File | What to change | When |
|------|---------------|------|
| `competitors.md` | Add, remove, or reorder competitors | New competitor enters the space, or one becomes irrelevant |
| `prompt.md` | Change analysis structure, sections, capability qualifiers, or tone rules | You want different output format or deeper/lighter analysis |
| `run-analysis.md` | Change output folder structure, file naming, or execution order | You want a different deliverable layout |

## Adding a New Competitor

1. Add the competitor name and URL to `competitors.md` under the appropriate SaaS sub-category
2. Rerun the analysis

## Changing the SaaS Categories

The four sub-categories are defined in `prompt.md` under "SaaS Sub-Categories". Update them there, then mirror the grouping in `competitors.md` and rerun.

## Notes

- `reports/` is entirely generated output — safe to delete and regenerate
- The three root-level `.md` files are the source of truth for the pipeline
- Coalesce (`data-transformation-platforms/coalesce.md`) is currently unclassified and needs to be assigned to a category in `competitors.md`
