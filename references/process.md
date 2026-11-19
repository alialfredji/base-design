# How the base design was derived (and how to repeat it)

Source project: `/Users/admin/dev/vibe/kvitt` (Kvitt, a Swedish shift-pay and payslip-check web app, November 2026). v1 is in `archive/v1/`, v2 is in `src/`. The design notes are in `docs/DESIGN.md`, and the competitor teardown with screenshots is in `docs/competitors/`.

## What Ali said about v1 (paraphrased closely)

> It isn't easy to use on the phone. It doesn't swipe right or left; the cards and everything are static. Make it a top-notch mobile experience. If elements or text aren't needed, remove them, don't add them. Make navigation much easier; we don't need to stack things on top of each other. Make it clear when things should appear. Think like a master UX designer and use best practices for mobile web on iPhone Safari, Chrome, all browsers. People I send the URL to must find it very easy to add things and to know where to click, and must not be overwhelmed. All the functionality should be there, but very easy to navigate.

The lessons that apply to everything:
- **Static = bad.** A phone UI should respond to touch.
- **Text is a cost.**
- **Stacking is the enemy of clarity.**
- **Easy for a first-time tester** matters more than feature density.

## v1 → v2: what changed

| | v1 (rejected) | v2 (approved) |
|---|---|---|
| Phone nav | 5 equal tabs, 10px labels, "add" in the top bar | 5 slots with a raised centre ＋ in the thumb zone; 11px labels, 24px icons |
| Secondary screens | Full pages with every setting inline, and hints under each field | Bottom sheets over the current screen, dragged down to close; only one pushed page |
| Summary | A 4-stat grid with eyebrow labels | One 40px hero number that opens a payslip-style breakdown |
| Settings | Form rows with hint text | An iOS-style grouped list; each row opens a small sheet |
| Text | 15 hints, 14 eyebrows, page titles with subtitles | 0 eyebrows; a plain top-bar title. The auth pitch is shown on desktop only |
| Touch | 14px inputs (iOS zoom), 32px buttons, no gestures, hover styles on touch | 16px/48px inputs, 44px+ targets, swipes, `:active` feedback, hover only for devices that can hover |
| Keyboard | Sheets hidden behind the iOS keyboard | `visualViewport` → `--kb` keeps the save button visible |
| Add flow | An empty form | Prefilled from the last entry, recent-time chips, a live pay preview, a break segmented control, the note behind "+ Anteckning", a "repeat weekly" switch |
| Trying the app | Sign-up first | "Testa med exempeldata" on the login screen; a sample-data switch in onboarding |

v1 already had undo toasts, recent chips, safe-area padding on the tab bar, `dvh` and reduced motion. On their own, those didn't make it feel good. The leap came from **sheets instead of pages, gestures, removing text, and touch sizing**, together.

## How the visual system was chosen

1. **Pick 2–3 best-in-class references** whose quality the user recognises. Here those were Vercel (Geist), Linear and Supercut.
2. **Fetch their live production CSS**, not screenshots or memory. Pull the real tokens: type scale, grays, radii, shadows, easing, button heights. Mark each value as verified or estimated.
3. **Take a role from each:**
   - Geist: type, grays, shadow-as-border, focus ring, buttons.
   - Linear: a quiet shell, dense navigation, keyboard-first, motion curve.
   - Supercut: pill CTAs and press feedback.
4. **Write the decisions down** in a DESIGN.md with the sources.

Repeat this when a new product needs its own identity. Base-design is the result of doing it once well.

## How competitors fed the UX

We tore down 11 competing apps from real App Store screenshots, store reviews and Flashback threads (`docs/competitors/report.html`). We borrowed the best pattern from each:
- per-item colour strips and "why this amount?" (Passkoll)
- pay printed on each calendar day and per-line "hours × rate" (Vaktberegner)
- expected-vs-actual with likely causes (Paydar)
- "we found a discrepancy" as the headline (Dinløn)

The complaints we designed against:
- re-entering the same data
- edge cases such as shifts past midnight
- basics behind a paywall
- lost data

The method generalises: before designing a product, look at real screenshots and real complaints from its category.

## Test harness used for v2

The harness used Playwright-core against a local Chromium at 390×844, `hasTouch` and `isMobile` on, DPR 2, in light and dark mode, plus desktop at 1440×900. Synthetic touch swipe:

```js
const swipe = (page, sel, dx, dy = 0) => page.evaluate(([sel, dx, dy]) => {
  const el = document.querySelector(sel), r = el.getBoundingClientRect();
  const x0 = r.left + r.width / 2, y0 = r.top + Math.min(r.height / 2, 40);
  const o = (x, y) => ({ bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", clientX: x, clientY: y, button: 0, isPrimary: true });
  el.dispatchEvent(new PointerEvent("pointerdown", o(x0, y0)));
  for (let i = 1; i <= 10; i++) el.dispatchEvent(new PointerEvent("pointermove", o(x0 + dx * i / 10, y0 + dy * i / 10)));
  el.dispatchEvent(new PointerEvent("pointerup", o(x0 + dx, y0 + dy)));
}, [sel, dx, dy]);
```

**What it asserted:**
- month and day swipes change the label
- a row swipe of −70 opens it; −330 deletes it and shows the toast
- ＋ → save shows the toast
- dragging the grab handle 220px down removes the sheet
- no `<input>` under 16px
- no button or link under 40px
- no horizontal overflow on any screen
- no page or console errors
- desktop: `N` opens the sheet and `Esc` closes it

**Gotchas we hit:**
- Tapping the scrim instead of the close button.
- Waiting less than 350ms after a swipe, which runs into the ghost-click guard.
- A late CSS rule overriding a desktop media query (put overrides after base rules).
- Chips clipped at 1440px. This was found only by **looking at the screenshot**.

**Harness notes:**
- Serve with Node, not `python -m http.server`, which times out from Playwright's mobile contexts.
- Ignore `/favicon.ico` 404s.
- Wait more than 350ms after swipes because of the ghost-click guard.

**Not verified:** real iPhone and real Safari (visualViewport, safe areas, vibrate). Always say so.

## Round 2: five builds from briefs (2026-11-19)

Five agents each built one case in `tests/cases/` from only the brief and this skill, and all five passed their checklists. Their friction reports drove these kit fixes:
- global `box-sizing` and `[hidden]`
- 40px/44px segmented buttons
- chip bleed equal to the gutter
- a tab bar with 3–5 slots
- flow shell, `.split` and `.prose`
- panel JS with Esc and focus restore
- icons and locale in kit.js
- invalid-field focus
- day-strip desktop grid
- site-nav safe area and menu
- FAQ rows at 48px
- an audit that finds the root, takes full-page shots, checks spill, and audits extra states by hash

The ambiguities they hit are now settled in SKILL.md:
- when a dashboard gets a centre ＋
- when a dark-mode toggle is required
- autofocus on phone
- links with no destination yet
- sharing without a backend
- which source wins when values disagree
