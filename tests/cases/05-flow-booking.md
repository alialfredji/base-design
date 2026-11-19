# 05 · Flow: "Klipp", book a haircut

**Surface:** flow · **Language:** Swedish · **Output:** `examples/05-klipp/index.html`

## Prompt
> A booking page for a small hair salon. People pick a service, a hairdresser or "any", a day and a time, fill in name and phone, and confirm. Most people will book from Instagram on their phone, so it has to be super smooth on mobile.

## A correct result shows
- [ ] Steps: Tjänst → Frisör → Tid → Uppgifter → Bekräfta → Klart. Show "Steg 2 av 5" plus a thin progress bar. Browser Back moves back a step (hash).
- [ ] Services as `.choice` rows with duration and price on the right
- [ ] Day strip (next 14 days, swipeable) and a slot grid with some slots disabled (booked)
- [ ] Details: name (`autocomplete="name"`), phone (`type="tel"` and `autocomplete="tel"`). Validated on blur, with the error under the field.
- [ ] The sticky bottom primary button is named for the next result ("Välj tid", "Boka 14:30")
- [ ] The review step has an Ändra link per group and the price in hero style
- [ ] The done screen repeats the details and offers "Lägg till i kalendern" (.ics download) and "Klar". No confetti.
- [ ] Desktop: a two-column layout with the steps on the left and a sticky booking summary on the right
- [ ] Audit clean
