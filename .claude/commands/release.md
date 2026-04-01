# Release to Production

Merges `develop` into `main` and deploys to production via FTP.

Project: **$ARGUMENTS**

This is the only way `main` gets updated. Never commit directly to `main`.

## Step 0 — Confirm intent

Ask the user explicitly:
> "¿Confirmas que quieres lanzar a producción el proyecto **$ARGUMENTS**? Esto mergeará `develop` en `main` y ejecutará el deploy FTP."

Do not proceed without explicit confirmation.

## Step 1 — Verify we are on develop and it's clean

```bash
cd c:/laragon/www/$ARGUMENTS
git status
git branch --show-current
git log --oneline develop ^main | head -10
```

Show the user the commits that will go to production (what's in `develop` but not in `main`).

Stop if:
- There are uncommitted changes → tell user to commit or stash first
- `develop` has no commits ahead of `main` → nothing to release

## Step 2 — Run pre-deploy validation

Use the **pre-deploy** agent on the `develop` branch:
- Tests pass
- APP_DEBUG=false
- No console.logs
- No secrets staged

**If any [BLOCK] → stop. Fix and restart.**

## Step 3 — Merge develop → main

```bash
cd c:/laragon/www/$ARGUMENTS
git checkout main
git merge develop --no-ff -m "release: merge develop into main"
git push origin main
```

## Step 4 — Tag the release

```bash
git tag -a v$(date +%Y.%m.%d) -m "Production release $(date +%Y-%m-%d)"
git push origin --tags
```

## Step 5 — Deploy to production via FTP

```bash
cd c:/laragon/www/$ARGUMENTS
node deploy-ftp.js
```

## Step 6 — Post-deploy verification

Use `/post-deploy [DEPLOY_URL]` to verify everything is working.

## Step 7 — Return to develop

```bash
git checkout develop
```

All future work continues on `develop`.

## Summary of branch rules

| Branch | Purpose | Who updates it |
|---|---|---|
| `main` | Production — what's live | Only via `/release` |
| `develop` | Integration — all finished features | Merges from `feature/*` |
| `feature/xxx` | Individual features | Created via `/feature` |
