#!/usr/bin/env bash
# Build the claude.ai upload: a self-contained skill zip (SKILL.md + references + examples + audit).
#   scripts/build-web-zip.sh [out.zip]     default: dist/base-design.zip
set -euo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-$REPO/dist/base-design.zip}"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
D="$TMP/base-design"
mkdir -p "$D/scripts" "$(dirname "$OUT")"
cp "$REPO/SKILL.md" "$D/"
cp -R "$REPO/references" "$D/"
cp "$REPO/scripts/audit.mjs" "$REPO/scripts/package.json" "$D/scripts/"
mkdir -p "$D/examples"
cp "$REPO/examples/demo.html" "$REPO/examples/index.html" "$D/examples/"
for ex in "$REPO"/examples/0*/; do
  n="$(basename "$ex")"; mkdir -p "$D/examples/$n/shots"
  cp "$ex/index.html" "$D/examples/$n/"
  for s in phone-light desktop-light; do
    [ -f "$ex/shots/$s.png" ] && cp "$ex/shots/$s.png" "$D/examples/$n/shots/"
  done
done
rm -f "$OUT"
(cd "$TMP" && zip -qrX "$OUT" base-design)
echo "$OUT ($(du -h "$OUT" | cut -f1), $(unzip -l "$OUT" | tail -1 | awk '{print $2}') files)"
