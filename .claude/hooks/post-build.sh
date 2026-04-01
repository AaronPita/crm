#!/usr/bin/env bash
# PostToolUse hook: after npm run build, verify output and show bundle sizes.

PAYLOAD=$(cat)

COMMAND=$(echo "$PAYLOAD" | python -c "
import sys, json
try:
    data = json.load(sys.stdin)
    print(data.get('tool_input', {}).get('command', ''))
except:
    print('')
" 2>/dev/null)

# Only act on npm run build commands
if [[ "$COMMAND" != *"npm run build"* ]]; then
    exit 0
fi

# Find the project dir from the command context (look for public/build near cwd)
BUILD_DIR=$(find c:/laragon/www -name "manifest.json" -path "*/build/*" 2>/dev/null | head -1 | xargs dirname 2>/dev/null)

if [[ -z "$BUILD_DIR" ]] || [[ ! -d "$BUILD_DIR/assets" ]]; then
    cat <<EOF
{"additionalContext": "⚠ Build completado pero no se encontró public/build/assets/. Verifica que Vite haya compilado correctamente."}
EOF
    exit 0
fi

# Get JS file sizes
JS_FILES=$(ls -lh "$BUILD_DIR/assets"/*.js 2>/dev/null | awk '{print $5, $9}' | sort -rh | head -5)
LARGEST=$(ls -lh "$BUILD_DIR/assets"/*.js 2>/dev/null | sort -k5 -rh | head -1 | awk '{print $5}')
TOTAL=$(du -sh "$BUILD_DIR" 2>/dev/null | cut -f1)

# Build warning message if chunks are large
WARNING=""
while IFS= read -r line; do
    SIZE=$(echo "$line" | awk '{print $1}')
    # Warn if size contains 'M' (megabytes) or is > 500K (rough check)
    if [[ "$SIZE" == *M* ]]; then
        WARNING=" ⚠ CHUNKS GRANDES DETECTADOS — considera lazy imports"
        break
    fi
done <<< "$JS_FILES"

cat <<EOF
{"additionalContext": "✅ Build completado\nTotal: $TOTAL | Chunk mayor: $LARGEST$WARNING\nArchivos JS:\n$JS_FILES"}
EOF
