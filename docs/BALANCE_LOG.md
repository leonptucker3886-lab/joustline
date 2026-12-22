# Joustline Balance Log
Per Designer SOP v1.0: every change records old value, new value, rationale and build number.
Owner: 2nd LT Real. Baseline taken from `docs/MECHANICS.md` (2026-10-15).

## Baseline values (build: proto-v2)
| Area | Value | Source |
|---|---|---|
| Joust length | ~40 s, 3 passes | MECHANICS.md |
| Shield / body hit | 1 point | MECHANICS.md |
| Helm hit | 2 points | MECHANICS.md |
| Unhorse | instant win | MECHANICS.md |
| Strike grades | Perfect / Good / Miss | MECHANICS.md |
| Favor range | -100 to +100 per character | MECHANICS.md |
| Gear stats | Power, Precision, Guard, Stamina | MECHANICS.md |
| Battery mode | 30 fps | MECHANICS.md |

## Changes
| Date | Area | Old | New | Rationale | Build |
|---|---|---|---|---|---|
| 2026-10-19 | Tournament bout length | unbounded on tied passes (could run a 4th pass) | max 3 passes | Bout is best of 3 per MECHANICS.md; bug caught by unit tests | e8443b0 |
| 2026-10-19 | Tournament points (new) | n/a | win 3, tied pass 1 each, loss 0 | Baseline for ladder ranking; review after first QA pass | proto-v2 + ladder |
| 2026-12-22 | Ch2 last rival: The Baron’s Other Lance | hp 292, lance 43, skill 0.90 | hp 240, lance 35, skill 0.80 | Monte Carlo sim (`tests/ch2-sim.mjs`, 4000 trials) vs the live combat maths: a maxed expert player won only 23.6% (steady 8.3%, learner 1.2%), with the best retinue 44.4% / 17.7% / 2.7%. He guards a plate after one hit and hits ~49% perfect strikes, so the player died in about 3 passes. After the change: 81.7% / 53.8% / 20.7% with no retinue bonus, 82.2% / 66.2% / 31.9% with Baron + Diane. Style, learn:1 and reward unchanged; still the hardest tilt in Chapter Two. | v0.6.0 |
| 2026-12-22 | Ch3 roster (new chapter) | first draft: henchman 230/33/0.58, carew 250/36/0.68, fleuranges 264/38/0.74, montmorency 278/39/0.78, brandon 290/40/0.82 | final: henchman 200/31/0.56, carew 226/34/0.66, fleuranges 210/31/0.58, montmorency 256/36/0.74, brandon 232/35/0.80 (learn 1); rules `CH3_RULES` | Monte Carlo (`tests/ch34-sim.mjs`, 4000 trials) vs the live maths. First draft was too steep: at full gear the expert won only 38.3% vs Brandon (steady 14.6%, learner 1.9%), 25.4% vs Fleuranges. Tuned so the first rivals fall at level 3–4 gear and the boss sits at the ring’s benchmark: at full gear Brandon gives 80.5% / 53.0% / 18.4% (ace / good / fair) for a maxed, no-retinue player, 83.5% / 65.5% / 29.7% with Baron + Diane. Other final rivals at full gear: Henchman 99.4 / 96.2 / 83.9; Carew 96.7 / 84.0 / 47.3; Fleuranges 91.2 / 56.8 / 27.5 (brute, so learner rates stay low); Montmorency 96.0 / 86.1 / 64.0. | v0.7.0 |
| 2026-12-22 | Ch4 roster (new chapter) | first draft: blackband 262/38/0.72, imperial 278/40/0.78, bourbon 296/41/0.82, payknight 308/42/0.85 | final: blackband 190/30/0.55, imperial 236/35/0.74, bourbon 244/35/0.80 (learn 2), payknight 222/34/0.80 (learn 1); rules `CH4_RULES` | Monte Carlo (`tests/ch34-sim.mjs`, 4000 trials) vs the live maths. First draft was too steep: at full gear the expert won only 50.9% vs the paid knight (steady 21.1%, learner 3.6%), 56.3% vs the Black Band. Final, full gear, no retinue: Black Band 85.5% / 61.0% / 25.8%, Emperor’s Rider 86.9% / 54.7% / 14.9% (fencer), Bourbon 80.2% / 53.2% / 16.2%, Baron’s Paid Knight 82.5% / 57.8% / 20.3%; with Baron + Diane the paid knight gives 85.0% / 66.9% / 32.4%. At level 4 gear the paid knight is 69.1% / 28.1% / 4.9%, so the last tilt still asks for most of the armory. | v0.7.0 |
