# Testing and extending

## Touch-test harness

Use Playwright-core against Chromium, at 390×844 with `hasTouch` and `isMobile` on and DPR 2, in light and dark mode, plus desktop at 1440×900. `scripts/audit.mjs` covers the static checks. Write a short script for the gestures and flows.

```js
// synthetic touch swipe: pointerdown → 10 moves → pointerup
const swipe = (page, sel, dx, dy = 0) => page.evaluate(([sel, dx, dy]) => {
  const el = document.querySelector(sel), r = el.getBoundingClientRect();
  const x0 = r.left + r.width / 2, y0 = r.top + Math.min(r.height / 2, 40);
  const o = (x, y) => ({ bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", clientX: x, clientY: y, button: 0, isPrimary: true });
  el.dispatchEvent(new PointerEvent("pointerdown", o(x0, y0)));
  for (let i = 1; i <= 10; i++) el.dispatchEvent(new PointerEvent("pointermove", o(x0 + dx * i / 10, y0 + dy * i / 10)));
  el.dispatchEvent(new PointerEvent("pointerup", o(x0 + dx, y0 + dy)));
}, [sel, dx, dy]);
```

**What to assert, at minimum:**
- Swipes change the period or item.
- A row swipe of about −70px reveals Delete; about −330px deletes and shows the Undo toast, and Undo restores the row.
- The primary flow ends with the right toast or result.
- Dragging the sheet handle 220px down closes the sheet and unlocks scroll.
- No input is under 16px, no tap target is under 40px, and nothing scrolls horizontally on any screen.
- No page or console errors.
- On desktop, the keyboard shortcuts work and Esc closes the sheet.

**Gotchas:**
- Serve pages with a small Node HTTP server. `python -m http.server` can time out from Playwright's mobile contexts. `audit.mjs` runs its own server.
- Ignore `/favicon.ico` 404s.
- Wait more than 350ms after a swipe before tapping, because of the ghost-click guard.
- Tap the sheet's close button, not the area behind it.
- Put media-query overrides after the base rules, so a later base rule can't cancel them.
- Some bugs only show up on screen, such as clipped text or a crowded row. Always look at the screenshots.
- Say what wasn't verified: a real iPhone, real Safari, the on-screen keyboard, safe areas and vibration.

## Deriving a new visual identity

When a product needs its own look instead of these defaults:

1. Pick 2–3 best-in-class reference products the audience already trusts.
2. Fetch their live production CSS, not screenshots or memory. Extract the real tokens: type scale, grays, radii, shadows, easing, control heights. Mark each value as verified or estimated.
3. Give each reference a role, for example type and grays from one, the shell and motion from another, buttons and press feedback from a third.
4. Write the result as a `tokens.css` and a short `DESIGN.md` in the project. From then on, the project's guidance takes precedence over this skill.

## Learning from competitors

Before designing a product in an existing category:
- Collect real screenshots and real user complaints: store reviews, forums.
- Borrow the best pattern from each competitor.
- List the recurring complaints and design against them.
- Never copy branding.
