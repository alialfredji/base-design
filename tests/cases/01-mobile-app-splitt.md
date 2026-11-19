# 01 · Mobile app: "Splitt", trip expense splitter

**Surface:** mobile app · **Language:** English · **Output:** `examples/01-splitt/index.html`

## Prompt (as Ali would say it)
> We're going on a trip with four friends and I want a simple app on the phone where we log what everyone paid, like dinner, taxi, the Airbnb, and it tells us who owes who at the end. Make it really easy to add an expense fast, like at the table in a restaurant. I want to send the link to the friends so they can try it. Everything should be there, but don't overwhelm them.

## A correct result shows
- [ ] Home: a trip header, one hero number (the trip total or "you owe/are owed"), and an expense list grouped by day
- [ ] Centre ＋ in a bottom tab bar opens an "Add expense" sheet: amount in a big field (`inputmode="decimal"`), "Paid by" as chips, "Split between" as toggle chips (all selected by default), and a category as a segmented control or chips. Recent descriptions appear as chips.
- [ ] The sticky save button names the outcome ("Add · 640 kr"). A toast with Undo follows.
- [ ] Swipe an expense left to delete it, with Undo
- [ ] "Settle up" shows the minimal set of transfers ("Sara → Ali 412 kr"), with a Copy button
- [ ] Tapping the hero number explains it (who paid what, each person's share)
- [ ] Sample-data path on first open ("Try with a sample trip")
- [ ] Desktop: sidebar layout, `N` for a new expense
- [ ] Audit clean; no eyebrows or explainer paragraphs
