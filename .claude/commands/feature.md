# Start New Feature

Creates a git branch for a new feature, plans it, and begins implementation.

Feature name: **$ARGUMENTS**

## Step 1 — Create the branch

```bash
git checkout -b feature/$ARGUMENTS
```

Branch naming: `feature/[kebab-case-name]` (e.g. `feature/user-profile`, `feature/payment-integration`).

## Step 2 — Plan with the planner agent

Use the **planner** agent to plan this feature.

The planner will:
1. Read the current project state (existing models, routes, pages)
2. Define what needs to be built (only new things, no duplication)
3. Output a structured task list for each agent

## Step 3 — Work through the task list

Follow the task breakdown from the planner in this order:
1. **database agent** — new migrations first
2. **backend agent** — models, controllers, routes
3. **frontend agent** — pages, components
4. **seo agent** — if the feature adds public-facing pages

## Step 4 — Review before merging

When implementation is done, run `/review` to check all changes before merging to `main`.

## Step 5 — Merge

```bash
git checkout main
git merge feature/$ARGUMENTS --no-ff -m "feat: $ARGUMENTS"
git push origin main
git branch -d feature/$ARGUMENTS
```

Use `--no-ff` to preserve the feature branch history in the git log.
