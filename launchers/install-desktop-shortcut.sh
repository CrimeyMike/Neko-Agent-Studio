#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
APP_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
mkdir -p "$APP_DIR"

if [ -x "$DIR/neko-agent-studio" ]; then
  EXEC_CMD="\"$DIR/neko-agent-studio\" ui"
else
  EXEC_CMD="\"$DIR/start-neko-studio.sh\""
fi

DESKTOP_FILE="$APP_DIR/neko-agent-studio.desktop"
cat > "$DESKTOP_FILE" <<EOF
[Desktop Entry]
Type=Application
Name=Neko Agent Studio
Comment=One-click Catgirl Persona Console for 14 Desktop & CLI AI Agents
Exec=$EXEC_CMD
Path=$DIR
Terminal=true
Categories=Development;Utility;
EOF

chmod +x "$DESKTOP_FILE"
echo "[OK] Created application shortcut: $DESKTOP_FILE"
