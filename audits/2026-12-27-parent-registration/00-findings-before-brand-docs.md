# Findings and test rules, written before opening the brand docs

Written 2026-12-27, before this audit opened `BRAND_AUDIT.md`, `BRAND_DECISIONS.md` or `design/explorations`.
Caveat: while drafting the audit brief earlier the same day, I had already read BRAND_DECISIONS §5
(palette and type) and its v1.1 changelog, plus its section titles. The first pass was not fully blind.

## Findings
1. Fall is sold as current on Home, Register, Youth, Programs and the Parent Guide. It ended December 13.
2. Winter Camp (session 2 starts December 28) is missing from Home, Register and the menu.
3. On a phone, the Give bar covers the Youth page's Register button at first view. Both are the same orange.
4. "Register" is in neither the desktop nav nor the phone menu.
5. Youth program cards give no age in a fixed place, and no register action. The letter comes before programs.
6. Rust text fails contrast on light backgrounds, exactly on the labels "When", "Season Fee" and "Session 1".
7. Opening the phone menu leaves keyboard focus in the page hidden behind it.

## Test rules, set before running anything
| Experiment | Versions | What wins |
| --- | --- | --- |
| Season status | A by hand · B from dates · C by hand + build check | Fewest false claims over the simulated dates, counting only what a visitor would see without a new deploy |
| Phone bar | A now · B docked Register + Give · C same, steps aside when a page Register button is on screen · D no bar | 1) Give never on top of a Register button. 2) Register visible at first load on every page and size. 3) Then highest share of scroll positions with Register visible. 4) Then least screen covered |
| Youth page | A now · B age picker + short list · C short list grouped by age, no picker | Lowest total scroll for three tasks (age 9 beginner, 13 beginner, 7 windsurf) to have name, age, price and register together. Taps break ties |
| Type scale | A now · B 7 sizes · C 6 sizes | Must add no overflow and no wrapped button, and grow pages 5% or less. Then fewest sizes, then larger minimum |
