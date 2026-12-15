# Surfaces: the same system, tuned per kind of product

Pick one surface in intake. The tokens never change; layout, density and type size do. Components are in `kit.css`. Every surface follows SKILL.md §1, §5, §6 and §7.

---

## 1. Mobile app (personal tracker, logger, companion app)
*Reference: `examples/demo.html`, `examples/01-*`*

- **Shell:**
  - Phone: top bar (56px) + content + bottom tab bar (≤5 slots, centre ＋ = create).
  - Desktop: 240px sidebar with the primary button at the top.
- **Home screen:**
  - a period selector (‹ November ›, swipeable)
  - one hero number with a meta line and a composition bar
  - the list or calendar for the period
- **Create flow:** the ＋ opens a sheet with recent-value chips, the fields, a live result line, and a sticky primary button labelled with the outcome ("Add · 1 118 kr").
- **Settings:** grouped list rows (label · value · chevron), each opening a one-decision sheet.
- **Density:** comfortable. 56–64px rows, 15–16px body.

## 2. Single-purpose tool (calculator, generator, converter, checker)
*Reference: `examples/02-*`*

- **One screen with input and output** (`.split`), no navigation.
  - Desktop: two columns, inputs left (max ~420px) and a live result/preview right (sticky).
  - Phone: inputs first, then a sticky bottom bar with the result summary and the primary action.
- **The result updates live.** No "Calculate" button unless the computation is slow or costs money.
- **Primary action** is the output verb ("Download PDF", "Copy", "Share link"), placed next to the result.
- **Persistence:** keep the last input in localStorage, wrapped in try/catch. Provide "Reset" as a ghost button.
- **The title is the tool's name**, with no tagline. At most one line of help, only if the tool is non-obvious.
- **Sample-data button** in the empty state ("Fill with example").

## 3. Dashboard / admin / data-dense (orders, users, logs, CRM)
*Reference: `examples/03-*`*

- **Desktop-first, phone still usable.**
  - Sidebar plus the page.
  - Page header: title, count and primary action on one line.
  - Filter row: search, 2–4 filter chips/segments, "Clear".
  - Then a table.
- **KPIs:** at most 4 small figures in one row, as plain text (label 12px `--fg-3`, value 20–24px/600 tabular). Each has a delta coloured green or red only if direction matters. No icon tiles, no sparkline unless it answers a question.
- **Table** (`.table` in kit.css):
  - 13–14px text, 40–44px rows, sticky header, right-aligned tabular numbers
  - status as small dot + word badges
  - row hover; click opens a **right-side detail panel** (desktop) or a **sheet** (phone)
  - **no row of action icons**; actions live in the detail panel or a `⋯` menu
- **Phone navigation:** 3–5 plain tabs and no centre ＋, unless the dashboard really has a create action.
- **Desktop detail:** `openPanel()` (Esc closes and focus returns to the row). On phone, show the same content with `openSheet()`.
- **On phones, tables become lists:** each row shows the primary field and value, with a secondary line underneath. No horizontal table scroll for primary data.
- **Empty, loading and error states:**
  - Loading uses skeleton rows the size of real rows, never a spinner in the middle of the page.
  - A filter with zero results says so and offers "Clear filters".
- **Keyboard:**
  - `/` focuses search
  - `j`/`k` move between rows
  - `Enter` opens the detail
  - `Esc` closes it
  - show `kbd` hints in tooltips/menus

## 4. Website / landing page / marketing
*Reference: `examples/04-*`*

The same restraint at a bigger scale. Its job is to explain what the product does and get people to the one action (try it, sign up, buy).

- **Structure:** at most 5–6 sections:
  1. Hero: headline + one-line subhead + 1 primary CTA (+ optional quiet secondary link) + a **real product screenshot or live demo**, never an abstract illustration.
  2. Proof of how it works: 3 short steps or one annotated screenshot.
  3. 3–4 concrete capabilities written as outcomes ("Spots missing evening pay"), not "Powerful features".
  4. Pricing: simple, 2 plans maximum, with the recommended one marked.
  5. FAQ: 4–6 real objections, as native `<details>`.
  6. Final CTA + footer.
- **Type:**
  - Hero headline is 72px desktop / 36px phone (`.display`), weight 700, −0.005em tracking, short statements ending in a full stop, at most 3 short lines. The last phrase or the lead phrase may be grey (`.muted`).
  - Section headlines are 48px / 30px (`.headline`), weight 600, two-tone: `<span class="muted">mishmash.</span> Unique e-commerce design.`
  - Intro text is 20–24px in `--fg-2` (`.lede`); body text is 18px with a max line length of about 65ch.
- **Layout:** full width up to 1440px with 48px gutters on desktop (20px on phone). 96–128px section spacing on desktop and 64px on phone. One off-white background for the whole page; sections are split by a full-width hairline. Text sits left; a two-column section puts the headline left and the intro text right.
- **Work and proof:** a row of 3–4 `.case-row` links under the hero (96px rounded thumbnail, 2-line title, grey source). Big `.media` blocks (20px radius) with one soft `--case-*` colour behind real screens. Meta as label/value pairs (`.eyebrow-meta`).
- **Motion:** the hero headline may arrive word by word once (`.reveal`). Card images zoom 1.03 on hover, buttons nudge their arrow. Nothing loops, nothing auto-plays.
- **Navigation:** logo, 3–4 anchor links and one CTA (`.site-nav`, `.links`). On phone: logo + CTA + `.menu-btn`; the links open in a sheet of 56px rows. `await closeSheet()` before scrolling to an anchor.
- **Banned here:** gradient meshes, blurred blobs, glowing borders, fake logos ("trusted by"), fake testimonials or stats, auto-playing carousels, animated counters, emoji bullets, three identical feature cards with icons.
- **Real content only:** if there are no customers yet, there is no testimonial section.

## 5. Flow / form / booking / checkout / onboarding
*Reference: `examples/05-*`*

- **Shell:** `.main` containing the step content, then a `.bottom-bar`. The kit pins the bar to the bottom. On desktop, use `.split` with a sticky summary on the right. Give each step a hash and audit them with `--states`.
- **One question per step on phone.** Group related fields on desktop. Show progress as "Step 2 of 4" text or a thin bar; no numbered bubbles.
- **Steps:** choose → details → review → done. The primary button is sticky at the bottom on phone and named for the next result ("Continue to time", "Book 14:30"). Back works with the browser button too (hash/history).
- **Choices:** large option rows or cards (64px+) with the price or duration on the right; time slots as a chip grid (≥44px); dates as a horizontal strip of days.
- **Inputs:**
  - Correct `type`, `inputmode` and `autocomplete` (name, tel, email, one-time-code). Label above the field, never placeholder-as-label.
  - Validate on blur, then live once a field has an error; put the error under the field (`.err`).
  - Disable nothing silently: if the button can't proceed, say why on tap.
- **Review step:** a summary list with an "Edit" link per group. The total is in hero style.
- **Done screen:** a clear confirmation, the key details again, and "Add to calendar" / "Share" / "Done". No confetti.

## 6. Document / content / docs / report
- **Layout:** a single column of about 680px, with headings 24/20/16. Body 16–17px/1.6.
- **Navigation:** on desktop, a sticky table of contents on the right; on phone, a "Contents" sheet.
- **Figures:** tables and figures are full width with captions. Code is in the system mono font at 13–14px on `--bg-hover`.
- **Interactive pages and artifacts:** follow the host's artifact rules. These tokens still apply.

---

## Density cheat sheet

| | Mobile app | Tool | Dashboard | Website | Flow |
|---|---|---|---|---|---|
| Body text | 15–16 | 15 | 13–14 | 17–18 | 16 |
| Row height | 56–64 | 48 | 40–44 | — | 64 |
| Gutter (phone/desktop) | 16 / 32 | 16 / 32 | 16 / 24 | 20 / 32 | 20 / 32 |
| Primary action | centre ＋ | next to the result | page header | hero CTA | sticky bottom |
| Secondary UI | sheets | inline | side panel | `<details>` | step |
