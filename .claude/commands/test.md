# Run Tests

Runs the test suite and generates missing tests for recent changes.

Scope: **$ARGUMENTS** (optional — model name, feature name, or empty for all tests)

## Step 1 — Check test framework

```bash
cat composer.json | grep -E "pest|phpunit"
```

If Pest is not installed:
```bash
composer require pestphp/pest pestphp/pest-plugin-laravel --dev
php artisan pest:install
```

## Step 2 — Run existing tests

If `$ARGUMENTS` is provided, run only related tests:
```bash
php artisan test --filter=$ARGUMENTS
```

If no arguments, run the full suite:
```bash
php artisan test
```

## Step 3 — Analyze results

For each failing test:
1. Read the error message carefully.
2. Identify if it's a test bug or a code bug.
3. Fix the **code** — never adjust tests to make them pass artificially.

## Step 4 — Generate missing tests

Use the **tester** agent to check if the recent changes have adequate test coverage.

The tester will look at:
- `git diff HEAD` to see what was changed
- Existing tests in `tests/Feature/` and `tests/Unit/`
- Identify gaps: untested routes, missing validation tests, missing authorization tests

Then write any missing tests following the tester agent's conventions.

## Step 5 — Final run

After writing new tests, run the full suite once more to confirm everything passes:
```bash
php artisan test
```

All tests must pass before committing. If they don't, fix the issues.

## Quick commands reference
```bash
php artisan test                              # all tests
php artisan test --filter=PostTest            # by class
php artisan test tests/Feature/Auth/          # by directory
./vendor/bin/pest --coverage                 # with coverage report
```
