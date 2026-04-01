#!/usr/bin/env bash
# PreToolUse hook: intercepts git commit commands and warns if /review has not been run.
# Outputs a reminder message via additionalContext so Claude sees it before committing.

PAYLOAD=$(cat)

# Extract the bash command being run
COMMAND=$(echo "$PAYLOAD" | python -c "
import sys, json
try:
    data = json.load(sys.stdin)
    print(data.get('tool_input', {}).get('command', ''))
except Exception:
    print('')
" 2>/dev/null)

# Only act on git commit commands
if [[ "$COMMAND" != *"git commit"* ]]; then
    exit 0
fi

# Check if there are staged changes (something is actually being committed)
STAGED=$(git diff --cached --name-only 2>/dev/null)
if [[ -z "$STAGED" ]]; then
    exit 0
fi

# Count staged files
FILE_COUNT=$(echo "$STAGED" | wc -l | tr -d ' ')

# Output reminder as JSON additionalContext for Claude
cat <<EOF
{
  "additionalContext": "RECORDATORIO PREVIO AL COMMIT: Hay $FILE_COUNT archivo(s) en staging. ¿Se ha ejecutado /review sobre estos cambios? Si no, considera ejecutarlo antes de confirmar el commit para detectar problemas de seguridad, bugs o convenciones. Archivos:\n$STAGED"
}
EOF
