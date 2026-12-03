#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

if [ -x "$DIR/neko-agent-studio" ]; then
  exec "$DIR/neko-agent-studio" ui
fi

if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "[!] Node.js (v18+) is required for the Portable package."
  echo "    Download the standalone macOS release or install Node.js from https://nodejs.org/"
  read -r -p "Press Enter to close..."
  exit 1
fi

exec node "$DIR/bin/neko-agent.js" ui
