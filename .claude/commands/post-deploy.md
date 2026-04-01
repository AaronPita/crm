# Post-Deploy Verification

Verifies a production deploy is working correctly.

URL: **$ARGUMENTS** (e.g. `https://mi-sitio.com`)

## Step 1 — HTTP status

```bash
curl -s -o /dev/null -w "%{http_code}" $ARGUMENTS
```

- **200** → OK
- **500** → Server error — check `storage/logs/laravel.log`
- **404** → Wrong FTP_ROOT or missing `public/index.php`
- **403** → Permissions issue on server

## Step 2 — Check page loads real content

```bash
curl -s $ARGUMENTS | head -50
```

Verify:
- [ ] Response contains `<html`
- [ ] Response is not an empty page (SSR working)
- [ ] No PHP error messages visible in HTML
- [ ] No `APP_DEBUG` stack traces visible

## Step 3 — Security headers

```bash
curl -I $ARGUMENTS
```

Check:
- [ ] No `X-Powered-By: PHP/...` header (remove with `expose_php = Off` in php.ini)
- [ ] `X-Frame-Options: SAMEORIGIN` present
- [ ] `X-Content-Type-Options: nosniff` present
- [ ] No `deploy.php` accessible: `curl -s -o /dev/null -w "%{http_code}" $ARGUMENTS/deploy.php` should return 404

## Step 4 — Verify deploy.php is gone

```bash
curl -s -o /dev/null -w "%{http_code}" $ARGUMENTS/deploy.php
```

- **[CRITICAL]** If this returns 200, delete `deploy.php` from the server immediately via FTP.
- 404 = correct, file was removed.

## Step 5 — Check log for errors

If you have FTP access, download and check `storage/logs/laravel.log` for any errors logged since the deploy.

## Step 6 — Smoke test key pages

Test the most important routes:
```bash
# Home
curl -s -o /dev/null -w "Home: %{http_code}\n" $ARGUMENTS

# Login
curl -s -o /dev/null -w "Login: %{http_code}\n" $ARGUMENTS/login

# Any other public page
curl -s -o /dev/null -w "About: %{http_code}\n" $ARGUMENTS/about
```

All should return 200.

## Output format

```
## Post-Deploy Report: [url]

[OK]    HTTP 200
[OK]    Page loads real HTML content
[OK]    No PHP errors visible
[OK]    deploy.php removed (404)
[WARN]  X-Powered-By header exposed — set expose_php=Off

Status: PRODUCTION OK ✅ / ISSUES FOUND ⚠️
```
