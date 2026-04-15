Diagnose a Laravel + React (Inertia.js) error systematically. Reads logs, traces the stack, identifies root cause, and proposes a fix.

## Usage
```
/debug $ARGUMENTS
```

`$ARGUMENTS` can be:
- An error message: `"SQLSTATE[42S02]: Base table or view not found"`
- A route or URL: `/dashboard`, `POST /posts`
- A file and line: `app/Http/Controllers/PostController.php:45`
- Nothing — reads the latest error from the log automatically

---

## Diagnostic process

### Step 1 — Read the latest Laravel log

```bash
tail -n 100 storage/logs/laravel.log
```

Look for:
- The most recent `[ERROR]` or `[CRITICAL]` entry
- The exception class and message
- The full stack trace (first 10 frames are usually enough)
- The request URL and method if present

### Step 2 — Classify the error

| Exception class | Likely cause |
|---|---|
| `QueryException` / `SQLSTATE` | SQL error — wrong column, missing table, type mismatch |
| `ModelNotFoundException` | `findOrFail()` with a non-existent ID — bad route or stale data |
| `AuthorizationException` | Policy returning false — check `authorize()` call |
| `ValidationException` | Form Request rules failing — check `rules()` method |
| `BindingResolutionException` | Service container can't resolve a class — check constructor |
| `TokenMismatchException` | CSRF token expired — session issue |
| `NotFoundHttpException` | Route doesn't exist — check `routes/web.php` |
| `MethodNotAllowedHttpException` | Wrong HTTP method — check form method or route definition |
| `ErrorException` | PHP notice/warning promoted to error — null access, undefined var |
| `Illuminate\View\ViewException` | Blade/Inertia prop error — undefined variable on frontend |
| `League\Flysystem\*` | Storage/filesystem issue — permissions or missing disk config |

### Step 3 — Read the relevant source files

Based on the stack trace, read the files involved:
- The controller method where the error originated
- The model if a query is involved
- The Form Request if validation is failing
- The React component if it's an Inertia prop error

### Step 4 — Check the database (if SQL error)

If the error is SQL-related, use the MySQL MCP to inspect:
```sql
-- Check table exists
SHOW TABLES LIKE 'table_name';

-- Check column exists
SHOW COLUMNS FROM table_name;

-- Check foreign key constraints
SELECT * FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'table_name';

-- Check for pending migrations
-- (then run: php artisan migrate:status)
```

### Step 5 — Check for common Laravel gotchas

**N+1 / lazy loading error:**
```
Attempted to lazy load [relationship] on model [Model] but lazy loading is disabled.
```
→ Add the relationship to `with()` in the controller query.

**Missing .env variable:**
```
"key" must be a non-empty string
```
→ Check `.env` has the required key. Run `php artisan config:clear`.

**Cache serving stale config:**
→ Run: `php artisan config:clear && php artisan route:clear && php artisan view:clear`

**Inertia prop undefined in React:**
```
Cannot read properties of undefined (reading 'x')
```
→ Check what the controller is passing to `Inertia::render()`. The prop name may not match what the React component expects.

**CORS / 419 on form POST:**
→ Check `APP_URL` in `.env` matches the actual domain. Verify session/cookie config.

### Step 6 — Propose a fix

Once root cause is identified:
1. Show the exact line(s) that need to change
2. Show the corrected code
3. If a migration is needed, generate it
4. If a config clear is needed, provide the commands

---

## Output format

```
## Debug Report

### Error
[Exception class]: [message]
File: path/to/file.php, line X

### Root cause
[Clear explanation of what went wrong and why]

### Fix

**path/to/file.php** (line X)
```
// Before
[broken code]

// After
[fixed code]
```

### Commands to run
```bash
php artisan config:clear
php artisan migrate
```

### Prevention
[How to avoid this class of error in the future]
```
