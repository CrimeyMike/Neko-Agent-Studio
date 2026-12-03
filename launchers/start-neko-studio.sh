#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

if [ -x "$DIR/neko-agent-studio" ]; then
  exec "$DIR/neko-agent-studio" ui "$@"
fi

if ! command -v node >/dev/null 2>&1; then
  echo "[!] Node.js (v18+) is required for the Portable package."
  echo "    Install Node.js from https://nodejs.org/ or use the standalone Linux binary."
  exit 1
fi

exec node "$DIR/bin/neko-agent.js" ui "$@"
