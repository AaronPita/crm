#!/usr/bin/env bash
# PostToolUse hook: after php artisan optimize, confirms all caches are active.

PAYLOAD=$(cat)

COMMAND=$(echo "$PAYLOAD" | python -c "
import sys, json
try:
    data = json.load(sys.stdin)
    print(data.get('tool_input', {}).get('command', ''))
except:
    print('')
" 2>/dev/null)

# Only act on php artisan optimize (not optimize:clear)
if [[ "$COMMAND" != *"php artisan optimize"* ]] || [[ "$COMMAND" == *"optimize:clear"* ]]; then
    exit 0
fi

# Find project root from command context
PROJECT_DIR=$(echo "$COMMAND" | grep -oP '(?<=cd )[^\s&]+' | head -1)
if [[ -z "$PROJECT_DIR" ]]; then
    # Try to find most recently modified bootstrap/cache
    PROJECT_DIR=$(find c:/laragon/www -name "*.php" -path "*/bootstrap/cache/*" -newer c:/laragon/www/.claude/settings.json 2>/dev/null | head -1 | sed 's|/bootstrap/cache/.*||')
fi

if [[ -z "$PROJECT_DIR" ]] || [[ ! -f "$PROJECT_DIR/artisan" ]]; then
    exit 0
fi

# Check which caches exist
CONFIG_CACHE=$([ -f "$PROJECT_DIR/bootstrap/cache/config.php" ] && echo "✓" || echo "✗")
ROUTES_CACHE=$([ -f "$PROJECT_DIR/bootstrap/cache/routes-v7.php" ] || [ -f "$PROJECT_DIR/bootstrap/cache/routes.php" ] && echo "✓" || echo "✗")
EVENTS_CACHE=$([ -f "$PROJECT_DIR/bootstrap/cache/events.php" ] && echo "✓" || echo "✗")

cat <<EOF
{"additionalContext": "Laravel optimize completado:\n  Config cache:  $CONFIG_CACHE\n  Routes cache:  $ROUTES_CACHE\n  Events cache:  $EVENTS_CACHE\n  Views cache:   generado por view:cache"}
EOF
