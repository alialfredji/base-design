# base-design

Ali's default design language for AI-built interfaces: monochrome Geist with one accent, mobile-first, touchable, and with minimal text. When a project has no design system of its own, Claude Code and Codex follow it instead of their stock "AI" look.

It was distilled from **Kvitt v2**, a Swedish shift-pay web app, in November 2026, after a mobile-first redesign that worked far better than v1. The values come from the live Vercel Geist, Linear and Supercut stylesheets.

## Install on a new computer

The repo is private, so sign in to GitHub first (`gh auth login`, or any git credential that can read it):

```bash
gh repo clone alialfredji/base-design ~/.agents/skills/base-design
~/.agents/skills/base-design/install.sh
```

Update later with `git -C ~/.agents/skills/base-design pull`. No reinstall is needed unless the install block changes; rerunning is harmless.

What the installer does (it's safe to run again after `git pull`):
- Links the skill into `~/.claude/skills/base-design` so Claude Code discovers it. Codex reads `~/.agents/skills` directly.
- Adds a marked "Design default" block to `~/.claude/CLAUDE.md`, and to `~/.codex/AGENTS.md` if Codex is installed, telling every session to use the skill when a project has no design system of its own. It backs up each file once as `*.pre-base-design`.
- Installs the audit's dependency (`playwright-core`), plus Chromium if no browser is found.

Uninstall with `./install.sh --uninstall`.

## What's inside

| Path | What |
|---|---|
| `SKILL.md` | The guideline: precedence, workflow, principles, visual system, mobile web, patterns, copy, the "never" list, verification |
| `references/intake.md` | How to turn a conversational request into a brief, how to read Ali's phrasing, and the report format |
| `references/surfaces.md` | Rules per surface: mobile app, tool, dashboard, website, flow, document |
| `references/tokens.css` | Drop-in design tokens, light and dark |
| `references/kit.css` · `kit.js` | Components and the touch layer (sheets, swipes, keyboard, toast with Undo) |
| `references/process.md` | Where the rules came from: the v1→v2 diff, Ali's words, the test harness |
| `scripts/audit.mjs` | Phone and desktop audit with screenshots: `node scripts/audit.mjs <file-or-url> [outDir]` |
| `examples/` | `demo.html` plus five reference builds, one per surface, and `index.html`, a gallery that shows them all |
| `tests/cases/` | The five briefs used to test the skill, with acceptance checklists |

## See the examples

Online (private until shared): https://claude.ai/artifact/Y8MVotwNqrrKD2KTKZbfaC

Locally:

```bash
cd ~/.agents/skills/base-design && npx -y serve -l 4321 .   # or any static server
open http://localhost:4321/examples/
```

## Test the skill

Give a fresh agent session one of the prompts in `tests/cases/*.md` with no other design instructions. Compare its output with the checklist in that case and with the reference build in `examples/`. See `tests/README.md`.

## Update it

When Ali gives design feedback that should apply everywhere, change the skill, not only the project. Then commit, push, and run `git pull` on the other machines.
