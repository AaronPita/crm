#!/usr/bin/env bash
# PostToolUse hook: runs Laravel Pint on PHP files after Write or Edit.
# Receives JSON payload via stdin with tool_input.file_path.

PAYLOAD=$(cat)

# Extract file path from JSON payload
FILE_PATH=$(echo "$PAYLOAD" | python -c "
import sys, json
try:
    data = json.load(sys.stdin)
    print(data.get('tool_input', {}).get('file_path', ''))
except Exception:
    print('')
" 2>/dev/null)

# Skip if no path or not a PHP file
if [[ -z "$FILE_PATH" ]] || [[ "$FILE_PATH" != *.php ]]; then
    exit 0
fi

# Convert Windows path to Unix-style if needed (Git Bash)
FILE_PATH="${FILE_PATH//\\//}"

# Walk up from the file to find the Laravel project root (has artisan)
PROJECT_ROOT=""
DIR=$(dirname "$FILE_PATH")
LIMIT=10
COUNT=0
while [[ $COUNT -lt $LIMIT ]]; do
    if [[ -f "$DIR/artisan" ]]; then
        PROJECT_ROOT="$DIR"
        break
    fi
    PARENT=$(dirname "$DIR")
    if [[ "$PARENT" == "$DIR" ]]; then
        break
    fi
    DIR="$PARENT"
    COUNT=$((COUNT + 1))
done

if [[ -z "$PROJECT_ROOT" ]]; then
    exit 0
fi

PINT="$PROJECT_ROOT/vendor/bin/pint"
if [[ -f "$PINT" ]]; then
    "$PINT" "$FILE_PATH" --quiet 2>/dev/null || true
fi
