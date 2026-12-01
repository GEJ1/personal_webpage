#!/bin/bash
# Regenera public/og-en.png y public/og-es.png (1200x630) a partir de scripts/og/card.html.
# Requiere Google Chrome/Chromium. Uso: ./scripts/og/make-og.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
CHROME=$(command -v google-chrome || command -v chromium || command -v chromium-browser)
PORT=4399
python3 -m http.server "$PORT" >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER' EXIT
sleep 1
for lang in en es; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --virtual-time-budget=5000 \
    --screenshot="public/og-$lang.png" "http://localhost:$PORT/scripts/og/card.html?lang=$lang" 2>/dev/null
  echo "✓ public/og-$lang.png"
done
