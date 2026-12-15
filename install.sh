#!/usr/bin/env bash
# Install base-design as the default design language for Claude Code and Codex.
#   git clone <this-repo-url> ~/.agents/skills/base-design
#   ~/.agents/skills/base-design/install.sh            # install / update (idempotent)
#   ~/.agents/skills/base-design/install.sh --uninstall
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_HOME="$HOME/.agents/skills/base-design"
CLAUDE_MD="$HOME/.claude/CLAUDE.md"
CODEX_HOME="${CODEX_HOME:-$HOME/.codex}"
AGENTS_MD="$CODEX_HOME/AGENTS.md"
START="<!-- base-design:start -->"
END="<!-- base-design:end -->"

read -r -d '' BLOCK <<'EOF' || true
<!-- base-design:start -->
## Design default (base-design)

For any UI work, first open `~/.agents/skills/base-design/SKILL.md` and follow its workflow: intake, precedence, surface, build, verify. UI work means anything people look at or tap: a web app, page, mobile screen, prototype, artifact, dashboard, form, email or front-end component, built new, changed or reviewed. Do this even when the task never mentions design or style.

Precedence:
1. Explicit task instructions.
2. The project's own design system, tokens, component library or established style.
3. base-design, for anything the project doesn't define. If the project defines nothing, it is the whole design language.
4. Never the stock agent or template look.

Finish UI work with `node ~/.agents/skills/base-design/scripts/audit.mjs <file-or-url>` and look at the screenshots.
<!-- base-design:end -->
EOF

strip_block() { # remove an existing marked block from file $1
  [ -f "$1" ] || return 0
  awk -v s="$START" -v e="$END" '$0==s{skip=1;next} $0==e{skip=0;next} !skip' "$1" > "$1.tmp" && mv "$1.tmp" "$1"
}
add_block() { # append the block to file $1 (creating it if needed)
  mkdir -p "$(dirname "$1")"; touch "$1"
  [ -f "$1.pre-base-design" ] || cp "$1" "$1.pre-base-design"
  strip_block "$1"
  printf '\n%s\n' "$BLOCK" >> "$1"
  echo "  ✓ instructions in $1"
}
link() { # link $2 -> $1 unless $2 is a real directory
  mkdir -p "$(dirname "$2")"
  if [ -L "$2" ] || [ ! -e "$2" ]; then ln -sfn "$1" "$2"; echo "  ✓ $2 → $1"
  elif [ "$(cd "$2" && pwd -P)" = "$(cd "$1" && pwd -P)" ]; then echo "  ✓ $2 (repo lives here)"
  else echo "  ! $2 exists and is not a link; left alone"; fi
}

if [ "${1:-}" = "--uninstall" ]; then
  strip_block "$CLAUDE_MD"; strip_block "$AGENTS_MD"
  [ -L "$HOME/.claude/skills/base-design" ] && rm "$HOME/.claude/skills/base-design"
  [ -L "$SKILL_HOME" ] && rm "$SKILL_HOME"
  echo "base-design removed (repo left at $REPO)"; exit 0
fi

echo "Installing base-design from $REPO"
[ "$(cd "$REPO" && pwd -P)" != "$(cd "$SKILL_HOME" 2>/dev/null && pwd -P || echo none)" ] && link "$REPO" "$SKILL_HOME"
link "$SKILL_HOME" "$HOME/.claude/skills/base-design"      # Claude Code skill discovery
add_block "$CLAUDE_MD"                                      # Claude Code global instructions
if [ -d "$CODEX_HOME" ] || command -v codex >/dev/null 2>&1; then
  add_block "$AGENTS_MD"                                    # Codex global instructions (Codex also reads ~/.agents/skills)
else
  echo "  - Codex not found; skipped $AGENTS_MD"
fi
if command -v node >/dev/null 2>&1; then
  (cd "$REPO/scripts" && npm i --silent --no-audit --no-fund >/dev/null 2>&1) && echo "  ✓ audit dependencies installed" || echo "  - npm install failed; audit.mjs installs on first run"
  if [ ! -d "$HOME/Library/Caches/ms-playwright" ] && [ ! -d "$HOME/.cache/ms-playwright" ] && [ ! -e "/Applications/Google Chrome.app" ]; then
    (cd "$REPO/scripts" && node node_modules/playwright-core/cli.js install chromium) && echo "  ✓ Chromium for the audit installed"
  fi
else
  echo "  - node not found; install Node 18+ to use scripts/audit.mjs"
fi
echo "Done. Open a new Claude Code / Codex session to pick it up."
