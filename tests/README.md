# Testing the skill

Each case in `cases/` is a realistic request written the way a person would actually phrase it, with a checklist of what a correct result shows. Together the five cases cover the surfaces in `references/surfaces.md`.

| Case | Surface | Reference build |
|---|---|---|
| 01 Splitt, a trip expense splitter | mobile app | `examples/01-splitt/` |
| 02 Faktura, an invoice generator | single-purpose tool | `examples/02-faktura/` |
| 03 Orders, a webshop admin | dashboard | `examples/03-orders/` |
| 04 Timpeng, a landing page | website | `examples/04-landing/` |
| 05 Klipp, haircut booking | flow | `examples/05-klipp/` |

The reference builds were each made by a separate agent that was given only the case file and this skill. That makes them a test of the skill as well as examples.

## Running a case against an agent

1. Start a fresh Claude Code or Codex session in an empty folder. The installed instruction block will point it at the skill.
2. Paste only the **Prompt** section of the case.
3. When it's done, run `node ~/.agents/skills/base-design/scripts/audit.mjs <output> <output-dir>/shots`, and open the screenshots next to the reference build's `shots/`.
4. Score it against the checklist. If it misses something, fix the **skill** (usually SKILL.md, intake.md or surfaces.md), not just the output, then rerun.

## Regression check of the references

```bash
for f in examples/*/index.html; do node scripts/audit.mjs "$f" "$(dirname "$f")/shots" || echo "FAIL $f"; done
```
