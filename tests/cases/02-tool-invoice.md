# 02 · Single-purpose tool: "Faktura", invoice generator

**Surface:** tool · **Language:** Swedish UI, sv-SE numbers · **Output:** `examples/02-faktura/index.html`

## Prompt
> I need a quick tool where I can create an invoice as a freelancer: my details, the customer, a few rows with hours and price, VAT 25%, and then download it as a PDF or print it. It should just be one page, fast, no account. It should remember my own details next time.

## A correct result shows
- [ ] One screen. On desktop, the form is on the left and a live A4-like invoice preview on the right (sticky). On phone, the form comes first, then a sticky bottom bar with the "Att betala" total and the primary action.
- [ ] Line items: description, quantity, price. Add a row with one tap; remove a row by swiping or with an × button. Totals update live (netto, moms 25 %, att betala) in tabular sv-SE format ("12 500,00 kr").
- [ ] "Ladda ner PDF" uses `window.print()` with a print stylesheet that prints only the invoice
- [ ] "Mina uppgifter" persisted in localStorage (try/catch); "Rensa" as a ghost button
- [ ] Invoice number and dates have sensible defaults (today, +30 days)
- [ ] "Fyll med exempel" in the empty state
- [ ] No navigation, no account, no marketing copy
- [ ] Audit clean
