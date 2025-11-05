#!/usr/bin/env bash
set -euo pipefail

# Build and start in background
pnpm build
PORT=3000 next start -p $PORT &
SERVER_PID=$!
sleep 6

# Desktop
lhci autorun --config=lighthouserc.json --collect.settings.preset=desktop --collect.url=http://localhost:$PORT/

# Mobile
lhci autorun --config=lighthouserc.json --collect.settings.preset=mobile --collect.url=http://localhost:$PORT/

kill $SERVER_PID || true
wait $SERVER_PID 2>/dev/null || true

echo "Audit reports saved in .lighthouse/"


