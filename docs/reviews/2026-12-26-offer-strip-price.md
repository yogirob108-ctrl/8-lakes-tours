# Review: homepage offer strip (with price) removed (2026-12-26)

Commit `4dfc225` (Robert Zaher, 2026-12-25), merged to `main` as #92.

- Removes the "Now booking" strip under the hero, which showed the tour price, "Group rates apply" and a "See dates & book" link.
- Display only. No Stripe code, amounts, env vars, or booking/date gating touched.
- 407/407 tests, `tsc --noEmit` and `next build` pass.
- Check: the price card in the booking section still shows the price, and the price is no longer shown near the top of the homepage.
