# Databao Cloud Prototype

This repository contains the prototype for the Databao Cloud web application.

## Project Structure

- `blueprint.md` — Single source of truth for UI, behavior, and flow
- `application/` — Next.js application implementing the prototype

## Workflow Guide

Every change to the prototype **must** be reflected in the blueprint file.

### Recommended Workflow

1. **Draft edits** — Use Cursor's **Ask mode** to draft changes to `blueprint.md`
2. **Apply changes** — Switch to **Agent mode** to apply the drafted edits to `blueprint.md`
3. **Update application** — Use **Agent mode** to update the application code based on the blueprint changes
4. **Commit together** — Commit both `blueprint.md` and application changes in a single commit

### Why This Workflow?

- Ask mode allows you to review and refine changes before they're applied
- Committing blueprint and code together ensures traceability and alignment
- The blueprint remains the single source of truth for the prototype

## Getting Started

```bash
cd application
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the prototype.
