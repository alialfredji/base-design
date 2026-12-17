# base-design

A default design language for interfaces built by AI coding agents. v2 takes its look from significa.co: off-white page, white panels, big two-tone Inter Tight headlines, one yellow accent, thin icons and quiet motion. Mobile-first, touchable, and with as little text as possible. When a project has no design system of its own, Claude Code and Codex follow it instead of their stock look.

## Install

```bash
git clone https://github.com/alialfredji/base-design.git ~/.agents/skills/base-design
~/.agents/skills/base-design/install.sh
```

What the installer does (it's safe to run again after `git pull`):
- Links the skill into `~/.claude/skills/base-design` so Claude Code discovers it. Codex reads `~/.agents/skills` directly.
- Adds a marked "Design default" block to `~/.claude/CLAUDE.md`, and to `~/.codex/AGENTS.md` if Codex is installed, so every session uses the skill when a project has no design system of its own. It backs up each file once as `*.pre-base-design`.
- Installs the audit's dependency (`playwright-core`), plus Chromium if no browser is found.

Update with `git -C ~/.agents/skills/base-design pull`. Uninstall with `./install.sh --uninstall`.

### claude.ai (web, desktop app, phone)

```bash
scripts/build-web-zip.sh   # writes dist/base-design.zip
```

Upload `dist/base-design.zip` in claude.ai under Settings, Capabilities, Skills. It holds SKILL.md, all of `references/`, the five examples with phone and desktop shots, and the audit script, so the skill works without access to this repo. Rebuild and re-upload after every change.

## How it decides

1. Explicit instructions in the task win.
2. Then the project's own design system: tokens, component library, DESIGN.md, existing screens.
3. Then base-design, for anything the project doesn't define. If the project defines nothing, it is the whole design language.
4. Never the stock agent or template look.

## What's inside

| Path | What |
|---|---|
| `SKILL.md` | The guideline: precedence, workflow, principles, visual system, mobile web, patterns, copy, the "never" list, verification |
| `references/intake.md` | Turning a conversational request into a brief, and the report format |
| `references/surfaces.md` | Rules per surface: mobile app, tool, dashboard, website, flow, document |
| `references/tokens.css` | Drop-in design tokens, light and dark |
| `references/kit.css`, `kit.js` | Components and the touch layer (sheets, swipes, side panel, keyboard handling, toast with Undo, icons) |
| `references/testing.md` | Touch-test harness, gotchas, and deriving a new visual identity |
| `scripts/audit.mjs` | Phone and desktop audit with screenshots: `node scripts/audit.mjs <file-or-url> [outDir] [--states "#a,#b"]` |
| `examples/` | `demo.html` plus five reference builds, one per surface, and `index.html`, a gallery that shows them all |
| `tests/cases/` | Five briefs with acceptance checklists |

## See the examples

```bash
cd ~/.agents/skills/base-design && npx -y serve -l 4321 .   # or any static server
open http://localhost:4321/examples/
```

## Test it

Give a fresh agent session one of the prompts in `tests/cases/*.md` with no other design instructions. Compare its output with the checklist in that case and with the reference build in `examples/`. See `tests/README.md`.
