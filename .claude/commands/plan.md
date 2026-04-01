# Plan Feature

Uses the **planner** agent to plan a new feature or section in the current project.

Feature to plan: **$ARGUMENTS**

## What the planner will do

1. **Read the current project** — scans existing models, routes, pages, and migrations to avoid duplication.
2. **Define database changes** — new tables or columns needed.
3. **Define backend work** — models, controllers, routes, form requests, policies.
4. **Define frontend work** — new pages and components.
5. **Identify SEO implications** — if new public-facing pages are added.
6. **Output a structured task list** — ready to hand off to each specialist agent.

## Output format

The planner will produce:

```
## Feature: [Name]

### Current state
- What already exists that's relevant

### Database tasks (→ database agent)
- [ ] ...

### Backend tasks (→ backend agent)
- [ ] ...

### Frontend tasks (→ frontend agent)
- [ ] ...

### SEO tasks (→ seo agent)
- [ ] ...
```

## After planning

Use `/feature $ARGUMENTS` to create the branch and begin implementation,
or implement directly if already on the correct branch.
