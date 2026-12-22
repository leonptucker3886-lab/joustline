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
