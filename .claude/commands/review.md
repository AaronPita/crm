# Review Changed Code

Runs a code review on all changes not yet committed, using the **reviewer** agent.

Use this before every commit or before opening a PR.

## Step 1 — Get the diff

```bash
git diff HEAD
```

If there are staged changes too:
```bash
git diff HEAD && git diff --cached
```

## Step 2 — Pass to reviewer agent

Send the full diff output to the **reviewer** agent with this context:
- Project: Laravel + React (Inertia.js)
- Review all five areas: Security, Laravel conventions, React conventions, Bugs, Code quality
- Report issues with [CRITICAL], [BUG], [PERF], [CONVENTION], [SUGGESTION] severity labels
- End with a summary and READY TO COMMIT / NEEDS FIXES verdict

## Step 3 — Act on findings

- Fix all [CRITICAL] and [BUG] issues before committing.
- Address [PERF] issues unless there is a good reason not to.
- [CONVENTION] and [SUGGESTION] are optional.

## Optional: review a specific file

If `$ARGUMENTS` is provided, review only that file:
```bash
git diff HEAD -- $ARGUMENTS
```
