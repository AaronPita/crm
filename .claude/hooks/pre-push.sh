#!/usr/bin/env bash
# PreToolUse hook: before git push, warn if .env.deploy or .env is staged.

PAYLOAD=$(cat)

COMMAND=$(echo "$PAYLOAD" | python -c "
import sys, json
try:
    data = json.load(sys.stdin)
    print(data.get('tool_input', {}).get('command', ''))
except:
    print('')
" 2>/dev/null)

# Only act on git push
if [[ "$COMMAND" != *"git push"* ]]; then
    exit 0
fi

cd c:/laragon/www 2>/dev/null

# Check if .env or .env.deploy are staged
STAGED=$(git diff --cached --name-only 2>/dev/null)
DANGEROUS=$(echo "$STAGED" | grep -E "(^|/)\.env(\.deploy)?$" || true)

if [[ -n "$DANGEROUS" ]]; then
    cat <<EOF
{
  "decision": "block",
  "reason": "🚨 PUSH BLOQUEADO: Se detectaron archivos con credenciales en staging:\n$DANGEROUS\n\nEstos archivos NUNCA deben subirse a git. Ejecuta:\n  git reset HEAD $DANGEROUS\nY asegúrate de que están en .gitignore."
}
EOF
    exit 0
fi

# Also warn if any staged file contains obvious secrets
SECRET_FILES=$(echo "$STAGED" | xargs -I{} grep -l "password\|FTP_PASS\|APP_KEY\|DB_PASSWORD\|secret\|token" c:/laragon/www/{} 2>/dev/null | head -3 || true)

if [[ -n "$SECRET_FILES" ]]; then
    cat <<EOF
{
  "additionalContext": "⚠ ADVERTENCIA antes del push: Los siguientes archivos staged podrían contener credenciales. Revísalos:\n$SECRET_FILES"
}
EOF
fi
