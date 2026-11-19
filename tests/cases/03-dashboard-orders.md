# 03 · Dashboard: "Orders", small webshop admin

**Surface:** dashboard · **Language:** English · **Output:** `examples/03-orders/index.html`

## Prompt
> Build me an admin dashboard for a small online shop, where I see the orders, can search and filter them by status, see the revenue for the week, and open an order to see what's in it and mark it as shipped. I'll mostly use it on the laptop, but sometimes check it on the phone.

## A correct result shows
- [ ] Desktop: a sidebar, a page header (title, count, primary action), and at most 4 KPIs as plain text (revenue this week, orders, average order, to ship) with deltas
- [ ] A filter row: search (`/` focuses it), status segmented control (All / New / Paid / Shipped / Refunded), "Clear"
- [ ] A table with about 40 generated orders: sticky header, right-aligned tabular amounts, status badges (dot + word). Clicking a row opens a right-side detail panel with items, customer, a `dl` of totals, and "Mark as shipped" (toast with Undo).
- [ ] `j`/`k` move between rows, `Enter` opens, `Esc` closes
- [ ] Phone: the table becomes a list (customer + amount, then status + date underneath); the detail opens as a bottom sheet
- [ ] Zero-results state with "Clear filters"; skeleton rows on first load (brief)
- [ ] No icon-tile KPI cards, no chart unless it answers a question
- [ ] Audit clean
