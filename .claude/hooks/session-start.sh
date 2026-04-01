#!/usr/bin/env bash
# SessionStart hook: shows workspace context at the start of every session.
# Outputs git status and active branch so Claude knows where we are.

cd "c:/laragon/www" 2>/dev/null || exit 0

BRANCH=$(git branch --show-current 2>/dev/null)
STATUS=$(git status --short 2>/dev/null)
PROJECTS=$(ls -d */ 2>/dev/null | tr '\n' ' ')
LAST_COMMIT=$(git log --oneline -1 2>/dev/null)

cat <<EOF
{
  "additionalContext": "=== CONTEXTO DE SESIÓN ===\nRama activa: ${BRANCH:-desconocida}\nÚltimo commit: ${LAST_COMMIT:-sin commits}\nCambios sin commitear:\n${STATUS:-ninguno}\nProyectos en www: ${PROJECTS:-ninguno}"
}
EOF
