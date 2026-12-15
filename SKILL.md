---
name: base-design
description: "Ali's default design system. Use it for every task that creates, changes or reviews anything people look at or tap: web apps, PWAs, mobile screens, landing pages, websites, dashboards, internal tools, forms, HTML artifacts, prototypes, emails, and React/Next/Svelte/Vue components. Use it on every surface (Claude Code, claude.ai, desktop, phone), even when the user never mentions design or style, whenever the project has no design system, DESIGN.md, tokens or established look of its own. If the project has its own, that wins and this skill only fills the gaps. Look: Inter Tight type, off-white page, near-black ink, one yellow accent, big two-tone headlines, thin icons, sliding motion, mobile-first. Ships tokens.css, kit.css, kit.js, five example builds and a phone/desktop audit script."
---

# Base design

A complete default design language for interfaces built by AI agents: calm, mostly monochrome, big confident type, one yellow accent, mobile-first, touchable, and with as little text as possible. The look (v2) follows the production CSS of significa.co: off-white page, white panels, bold two-tone headlines, 16px-radius controls, thin icons and quiet motion. App mechanics (tab bar, sheets, density) come from Vercel Geist and Linear.

Use it as the **base**, not as a cage. It replaces the generic look an AI agent produces when nothing else is specified.

## When to use this skill

Use it by default. Open it before the first line of UI code, not after.

- **Always** when the task makes or changes something with a screen: a page, app, artifact, component, form, email, dashboard, prototype or mockup. The user does not need to say "design".
- **Always** when reviewing or fixing UI, to judge it against these rules.
- **Whole design language** when the project has nothing of its own (no DESIGN.md, tokens, theme, component library or consistent existing screens). This is the common case for new projects, artifacts and quick tools.
- **Gap filler** when the project has its own system: follow theirs, and use this only for what theirs doesn't cover (mobile behaviour, copy, checks).
- **Skip** only for work with no visual output at all (backend, scripts, CLI text), or when the user asks for a different look.

All supporting files (`references/`, `examples/`, `scripts/`) sit next to this SKILL.md in the skill folder. Read them from there.

## 0. Precedence: check this first

1. **Explicit instructions in the current task** win.
2. **The project's own design guidance and patterns** come next: `DESIGN.md`, `docs/design*`, a design-system or tokens folder, `tailwind.config`/theme files, a component library already in use (shadcn/ui, MUI…), or an established visual style in existing screens. Inspect before building. If any exist, follow them and use this skill only to fill gaps, such as mobile behaviour, copy and checks they don't cover. **Never restyle an existing product toward this look unasked.**
3. **The host's technical contract**: an artifact skill, a platform guideline, a framework convention. Follow its structure, library and CDN rules, and use this skill for the visual and UX decisions inside it.
4. **This skill** is the default for everything else.
5. **The agent's or library's own defaults** are never the reference. That means no stock Tailwind/shadcn demo look, no default purple gradients, and no template landing page.

**Stack:**
- Reuse the project's components first.
- For new React web UI, prefer shadcn/ui (Radix/Base UI) primitives restyled with these tokens. Don't use its demo look.
- For single-file pages and artifacts, use plain HTML/CSS with `kit.css`/`kit.js`.
- Don't add dependencies or template layouts just for completeness.

When you start a new project with no system, copy `references/tokens.css` (and `kit.css`/`kit.js` if useful) into it. Write a short `DESIGN.md` there saying it derives from base-design, so the next session finds it under rule 2.

## Workflow (every UI task)

1. **Intake** (`references/intake.md`): turn the request into the brief (job, who, where, input, output, next action, surface, must-haves). Read conversational phrasing the way that file explains. Ask at most 1–3 questions, and only if an answer would change the build.
2. **Check precedence (§0):** look for project design guidance before using these defaults.
3. **Pick the surface** (`references/surfaces.md`): mobile app, tool, dashboard, website, flow or document. That sets layout, density and type size.
4. **Write the 5 decisions** (primary screen, primary action, what goes in sheets, empty state and sample data, which numbers get explained). Put them in the project's DESIGN.md; for a standalone single file, use an HTML comment at the top.
5. **Build** with `tokens.css` + `kit.css` (+ `kit.js` for touch). The `examples/` folder has one reference build per surface; copy its structure.
6. **Verify (§7)** and report in the format at the end of intake.md.

## 1. Principles

1. **Build around the job.** Know what the user wants to get done, what they enter, the result they need, and their next action. Put the main action where the thumb is and make it obvious. Everything else is secondary and quieter.
2. **Remove until it hurts, then stop.** Every section, sentence, icon, badge and container must serve a task, a decision, navigation or feedback. Cut eyebrow labels, subtitles that restate headings, "how it works" blurbs, welcome copy, decorative cards, and hint text under every field. Keep text that prevents a likely mistake, or that states a cost, consequence or limitation.
3. **Don't stack, don't nest.** Use one main screen per task. Secondary things (edit, details, settings, pickers, confirmations) open as a **bottom sheet over the current screen**, not as a new page or a card inside a card. Use a pushed page only for a deep list that needs its own back button.
4. **All functionality, little at once.** Keep everything reachable, but use progressive disclosure: settings rows that open small sheets, a "+ Note" link instead of an always-open field, and details on tap.
5. **It should feel touchable.** Swipe between periods, swipe a row to delete, drag a sheet down to close. Give press feedback on every tappable thing, and Undo instead of "Are you sure?".
6. **Numbers first, and explain every number.** The key figure is the biggest type on the screen, in tabular numerals. Tapping it shows how it was computed, line by line (amount = quantity × rate).
7. **Monochrome UI, colour as data.** Use grays plus one accent (yellow), and use the accent only for focus, selection, today, an active border or one highlight. It is a fill, never text on the light page. Other colours appear only when they mean something: a category, a status, a warning. Give each colour one fixed meaning across the app.
8. **Smart defaults over questions.** Prefill from the last entry, offer recent values as one-tap chips, show a live preview while typing, and auto-advance when a choice is obvious.
9. **Be honest about state.**
   - Show real loading and progress only.
   - Keep useful results when a secondary step fails, and prevent duplicate submits.
   - Put feedback next to the action; don't add a banner on top as well.
   - Use native behaviour where it works: paste, Enter to submit, downloads, the date picker.
   - For personal tools, solve the requester's real use first and leave hypothetical customers for later.
10. **A demo path for every empty state.** Testers must be able to see a filled app in one tap (for example "Try with sample data") without signing up.

## 2. Visual system (values in `references/tokens.css`)

- **When values disagree:** the surface's density table in `surfaces.md` overrides the general numbers here, and `tokens.css` is the source of truth for exact values.
- **Type:** Inter Tight for everything, numbers included. Numbers, times, amounts and IDs use the same font with tabular figures (`.num`), never a mono font; mono is only for code blocks. Weights 400/500/600, and 700 only for the website hero.
  - Scale: hero clamp 36→72px/700, display clamp 30→48px/600, then 32/38, 24/30, 20/26, 18/24, body 16/24, UI 15/20 at 500, small 14/20, caption 12/16.
  - Tracking is almost flat: −0.005em on headings. Don't squeeze headlines to −0.04em.
  - **Two-tone headlines:** short statements that end with a full stop. The lead phrase is `--fg-2` grey, the rest is ink: `<h2><span class="muted">Our services.</span> Design-led digital products.</h2>`. Use it on website headlines and empty states, not on every app title.
  - Meta labels (CLIENT, AWARD, YEAR) are 12px/500 uppercase at +0.05em in `--fg-3`, sitting above a 15px value. Never an eyebrow above every heading.
  - The main number is the display size, in tabular numerals. Nothing smaller than 12px; body text is never under 16px on a phone.
- **Colour:**
  - Light: page `#f7f7f7`, panels `#ffffff`, offset `#ededed`. Text `#171717` / `#6f6f71` / `#7c7c7f`. Hairlines `rgba(0,0,0,.07)`.
  - Dark: page `#171717`, panels `#1f1f1f`, text `#ededed` / `#9e9ea1`.
  - Accent: yellow `#ffd426`. Focus ring, `::selection` in dark mode, active borders, one highlight. Links in running text are blue `#0055ff` (yellow in dark).
  - Primary button: ink on light, white on dark. Hover drops it to 80% opacity.
  - On websites each case or feature gets one soft colour behind its screens (`--case-*`). The page itself stays calm.
  - Ship a dark mode with the same token names, honouring `prefers-color-scheme`.
  - Apps with a settings or profile screen also get a manual System/Light/Dark override there. Customer-facing sites and flows may follow the system only.
- **Borders and depth:**
  - White panels on the off-white page do most of the separating. Then hairlines. Sections on websites are split by a full-width hairline.
  - Use shadows only on floating layers (menus, sheets, toasts).
  - No gradients, glows, glassmorphism or drop shadows on static cards. The only blur is on the sticky header and tab bar.
- **Radii:** 8 for small controls, 12 for inputs and thumbnails, 16 for buttons and cards, 20 for media blocks, dialogs and the top of sheets, pill for chips and badges. Buttons are rounded rectangles, not pills.
- **Spacing:** a 4px grid. Phone gutter is 16px in apps, tools and dashboards, and 20px on websites and flows, always `max(gutter, safe-area)`. Website gutter is 48px on desktop, max width 1440px. Separate content by space and alignment before adding boxes.
- **Icons:** one outline set (Lucide style), drawn thin: the stroke renders about 1.2px at every size (stroke-width = 1.2 × 24 / size, so 1.8 at 16px, 1.44 at 20px). 16px inside buttons and text, 20px in toolbars, 24px in the tab bar. `currentColor`, round caps. No emoji as UI icons. Icon-only buttons get an `aria-label`. Buttons that go somewhere end in a small arrow (`View project →`).
- **Motion:** quick and quiet.
  - 150ms with `cubic-bezier(.4,0,.2,1)` for hovers, fades and colour.
  - Sheets, reveals and image zoom use `cubic-bezier(.2,1,.2,1)`: sheets 320ms, image zoom 800ms.
  - Press: small buttons `scale(.96)`, wide buttons `scale(.98)`.
  - Hover (inside `@media (hover:hover)`): button arrow nudges 3px right; card image zooms to 1.03; text links grow an underline from 25% to full width.
  - Nothing jumps. Every state change moves:
    - segmented controls: the thumb slides to the new option (automatic with kit.js);
    - tabs, periods and flow steps: the new view slides in from the side you moved to, 28px, 300ms (`slideIn(el, dir)`); the active tab icon gives a small pop;
    - sheets slide up, dialogs scale in, toasts rise, added rows fade up (`.enter`), deleted rows collapse.
  - Websites may reveal one hero headline word by word, grey to ink, once, on first view (`revealWords()`). Apps don't animate on page load; they animate when something changes.
  - `prefers-reduced-motion` turns all of it off.
- **Focus:** buttons and links get a 2px ink ring with a soft yellow halo (`--focus`), via `:focus-visible`. Inputs get a quiet 1.5px ink border, no yellow. Never remove focus without replacing it.

## 3. Mobile web (phone is the primary target)

Exact values and code are in `references/kit.css` and `references/kit.js`.

**Head tags (every page)**
```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f7f7f7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#171717" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="AppName">
<meta name="format-detection" content="telephone=no">
```
Never set `maximum-scale=1` or `user-scalable=no`, because zoom is an accessibility feature. Prevent iOS zoom-on-focus with 16px inputs instead.

**Navigation**
- Phone: a fixed **bottom tab bar** with 3–5 slots. If the product has a primary *create* action, it's the raised centre slot (52px rounded square, not a circle), reachable from every tab. A read-and-act product such as a dashboard has no centre button, just 3–5 plain tabs. Don't add nav items that lead nowhere.
- Desktop (≥761px): a 240px sidebar with a primary button and its `kbd` hint. The tab bar is hidden.
- Wire tabs to the URL (hash or router) so Back works. Use `aria-current="page"`.
- The sticky top bar is 56px, translucent and blurred, and shows its hairline only after scrolling.

**Sheets**
- Bottom sheet on phone, centred 480px dialog on desktop.
- Grab handle (36×5); the header is also a drag zone.
- Body scrolls on its own and the footer is sticky, with the primary action full-width at 52px.
- Scrim tap or Esc closes it. Lock page scroll while it's open, and restore focus when it closes.
- Use `bottom: var(--kb)` together with `visualViewport` so the save button stays above the keyboard.

**Gestures**
- Use one Pointer Events handler and lock the axis after 8px, so a swipe never fights vertical scroll. Set `touch-action: pan-y` on swipe areas.
- Swipe left or right between periods or items. Swipe a row left to reveal Delete, or swipe it fully to delete with an Undo toast. Drag a sheet down to close it.
- Swallow ghost clicks for 350ms after a swipe. Ignore mouse pointers and gestures that start inside inputs.
- **Every gesture also needs a visible button or key.** Gestures are shortcuts, never the only way.

**Touch and inputs**
- Touch targets are 44px or more: buttons 44, primary 52, list rows 56–64. 40px is the absolute floor, and only for inline chips and segmented buttons. A switch counts through its 56px label row.
- Inputs are 48px tall with a 16px+ font.
- Set the right `inputmode` (`decimal`, `numeric`, `email`), `enterkeyhint` and `autocomplete` on each field.
- Hover styles live only inside `@media (hover:hover)`; touch gets `:active` feedback.
- Set `touch-action: manipulation` and a transparent `-webkit-tap-highlight-color` on buttons.
- Don't focus inputs automatically on phones, since that pops the keyboard. The exception is fast-entry sheets where typing is the whole point (an amount): `openSheet({ focus })`.
- Horizontally scrolling strips (chips, day strips) use native scroll. Put `data-swipe` on the content below them, never on the strip itself.

**Safe areas and viewport**
- Pad the top bar, the tab bar (`calc(6px + env(safe-area-inset-bottom))`), the sheet footer, toasts and side gutters with `env(safe-area-inset-*)`.
- Use `100dvh` with a `100vh` fallback.
- Set `overscroll-behavior-y: none` on body and `contain` on sheets.
- Paint the status-bar strip with `--bg`.
- No horizontal page scroll at 360px width.

**Feedback**
- Show one toast at a time for about 4s, above the tab bar, inverse colours, with Undo after destructive or bulk actions.
- Optional haptics: `navigator.vibrate` (Android only), 4–20ms.
- Show real progress only; never fake a spinner sequence in a shipped product (prototype simulations must say so).

**Desktop extras:** keyboard shortcuts for the main actions (`N` new, `←/→` period, `T` today, `1–5` tabs, `Esc`, `⌘↵` save), shown as `kbd` hints. A denser layout: 40px buttons, 40px inputs, a sticky side panel above 1100px.

## 4. Patterns to reach for

| Need | Pattern |
|---|---|
| Overview of a period | One hero number, a one-line meta, and a thin stacked bar of what it's made of. Tap opens the breakdown sheet. No 4-stat grid. |
| Settings | iOS Settings-style grouped list: label, current value and chevron. Tap opens a small sheet with one decision. |
| Pick one of 2–5 short options | Segmented control |
| Pick from a longer list | Option rows (64px) with radios, auto-advance after about 160ms in flows |
| Frequent repeat values | Horizontal chips of the last 5 values, with the current one pressed |
| On/off | 51×31 switch on the row; don't use a checkbox plus a paragraph |
| Date stepping | `‹ date pill ›` with a native date input under the label |
| Empty list | Short sentence, a dashed "Add …" row, and a sample-data option |
| Destructive action | Do it immediately, then a toast with Undo. Confirm only when it can't be undone (account deletion, payments). |
| Filters | A Clear control appears only while a filter is active. With zero results, say so and offer "Clear filters". |
| Sharing without a backend | Encode a snapshot in the link and say in one line that it's a snapshot, not live. |
| CTA or link with no real destination yet | Use one constant (e.g. `APP_URL`) and report it as an open decision; never invent a URL. |
| Back after a completed flow | Start a fresh flow; never resubmit. |
| Verifying a result | Inline verdict panel (green "matches", red with a next action, amber with a likely reason) |
| Onboarding | At most 2–3 steps in a full-height sheet, a progress pill, sensible defaults, skippable |

## 5. Copy

- Write in the user's language and register, with short labels: "Add shift", not "Click here to add a new shift".
- Don't add slogans, "Welcome to…", or a "Get started" paragraph explaining the button beside it.
- Helper text only where it prevents a mistake, placed next to the field.
- Error text says what happened and what to do next.
- Write numbers in the locale's own format (e.g. sv-SE `1 118 kr`), with tabular numerals.

## 6. Never (the AI-slop list)

- Purple/indigo gradients, gradient text, glowing blobs, glassmorphism cards.
- Emoji as icons; stock illustration hero sections.
- Card grids of features with one icon each on an app screen.
- "Eyebrow" labels above every heading, or subtitles that restate the heading.
- Everything in bordered cards; cards inside cards.
- Pill buttons everywhere; rounded-2xl-everything; a shadow on every box.
- Yellow text on the light page; yellow as decoration or a background wash.
- Three CTAs of equal weight.
- Modals stacked on modals; a new page for a one-field edit.
- Centered narrow desktop layouts shown as-is on phones, or hover-only affordances.
- `user-scalable=no`; inputs under 16px on touch; tap targets under 44px.
- Fake loading steps, invented metrics, lorem ipsum in a deliverable.
- Middle dots ("·") or pipes joining items in UI text ("Paid · 2 items"). Use a comma, a line break, or separate styled elements.

## 7. Verify before you call it done

1. Run `node <skill-folder>/scripts/audit.mjs <file-or-url>` (in Claude Code the skill folder is `~/.agents/skills/base-design`) [outDir] [--states "#step2,#step3"] [--root dir]`. It checks horizontal overflow, viewport meta, theme-color, inputs under 16px, tap targets under 44px, unnamed buttons, tiny text, a missing body background and console errors. It renders phone light, phone dark, a small phone and desktop, plus full-page shots, and flags content spilling out of its container. Local files are served from the nearest folder with `.git`, `package.json` or `references/`. Use `--states` to also audit later steps or tabs by URL hash. It needs Node and `playwright-core` (`npm i` in `scripts/`) plus a Chromium. Where that can't run (for example the claude.ai sandbox), do the same checks by hand or with Python Playwright, and say so in the report.
2. **Open every screenshot and look at it.** Automated passes don't prove the design is good.
3. Drive the core flow with touch emulation, including gestures. The pattern for synthetic touch swipes is in `references/testing.md`.
4. Remove-pass: delete anything that can go without making the app less useful, then recheck that the main action is still obvious.
5. Tell the user exactly what was checked and what wasn't (for example, "not tested on a real iPhone").

## References

- `references/intake.md`: how to read conversational requests, the brief template, and the report format
- `references/surfaces.md`: rules per surface (mobile app, tool, dashboard, website, flow, document) and a density cheat sheet
- `references/tokens.css`: drop-in tokens, light and dark, plus base rules
- `references/kit.css`:
  - app components: tab bar, top bar, buttons, inputs, chips, segmented control, switch, grouped lists, hero, sheet, toast, swipe row
  - data: KPIs, table, badges, skeleton, side panel, `dl`
  - flows: progress, choice rows, day strip, slot grid, bottom bar, invalid state
  - layouts: `.split`, `.prose`
  - website: `.site-nav`, `.display` (two-tone with `.muted`), `.headline`, `.lede`, `.section`, `.eyebrow-meta`, `.case-row`, `.media`, `.uline`, `.reveal`, `.shot`, `.faq`
- `references/kit.js`:
  - sheet open/close/drag (`openSheet({focus})`; `closeSheet` returns a promise)
  - side panel (`openPanel`/`closePanel`)
  - `icon(name, size)` thin outline icons (≈1.2px stroke at any size), `revealWords()` for the website hero, `slideIn(el, dir)` and `tabDir()` for view changes, automatic sliding segmented thumb, `setLocale({close, undo})`
  - axis-locked swipe engine, keyboard offset, toast with Undo, haptics, copy fallback
- `references/testing.md`: touch-test harness, gotchas, and how to derive a new visual identity
- `scripts/audit.mjs`: the automated phone and desktop audit. It serves local files over HTTP itself, so ES modules work.
- `examples/01-splitt` (mobile app), `02-faktura` (tool), `03-orders` (dashboard), `04-landing` (website), `05-klipp` (booking flow): one finished build per surface, each with `shots/phone-light.png` and `shots/desktop-light.png` showing the target look. Look at the shots for your surface, then copy the build's structure.
- `examples/demo.html`: a working reference screen built only from tokens.css, kit.css and kit.js. It has a sidebar on desktop and a tab bar on phone, plus hero, swipe rows, grouped settings and an add sheet. Open it to see the system, and copy its structure when starting a new screen.
