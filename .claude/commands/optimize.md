# Optimize Project

Runs all Laravel and frontend optimizations for the current project in the correct order.

Project path: **$ARGUMENTS** (required — e.g. `test` or `my-project`)

## Step 1 — Verify project exists

```bash
ls c:/laragon/www/$ARGUMENTS/artisan
```

If it doesn't exist, stop and tell the user.

## Step 2 — Frontend build

```bash
cd c:/laragon/www/$ARGUMENTS
npm ci --prefer-offline
npm run build
```

Verify build output:
```bash
ls -lh public/build/assets/*.js | sort -k5 -rh | head -10
```

Warn if any JS chunk exceeds 300KB.

## Step 3 — Laravel optimizations

```bash
cd c:/laragon/www/$ARGUMENTS
php artisan optimize:clear        # clear old caches first
php artisan config:cache          # cache config + .env
php artisan route:cache           # cache routes
php artisan view:cache            # cache Blade templates
php artisan event:cache           # cache events
php artisan icons:cache 2>/dev/null || true   # cache icons (if installed)
```

## Step 4 — Verify result

```bash
cd c:/laragon/www/$ARGUMENTS
php artisan about 2>/dev/null | grep -E "Cache|Environment|Debug"
```

Check:
- [ ] `APP_DEBUG` is `false` (production) or `true` (local — OK)
- [ ] Config cache: enabled
- [ ] Route cache: enabled
- [ ] Events cache: enabled

## Step 5 — Bundle size report

Use the **performance** agent to check if bundle size is within acceptable limits and flag any chunk over 300KB.

## Output

Report back:
- Build completed: yes/no
- Bundle size: X KB total, largest chunk X KB
- Caches enabled: config ✓, routes ✓, views ✓, events ✓
- Any warnings or issues found
