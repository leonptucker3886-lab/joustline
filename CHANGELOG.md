# Changelog

## v0.6.0 (2026-12-22)
- Balance: Chapter Two's last rival, The Baron's Other Lance, was close to unwinnable even with every upgrade at level 5. A 4,000-trial simulation (`npm run simulate`, `tests/ch2-sim.mjs`) against the live combat maths gave a maxed, expert player only a 23.6% win rate (8.3% for a steady player, 1.2% for a learner). His hit points, lance and skill are eased from 292 / 43 / 0.90 to 240 / 35 / 0.80; the same simulation now gives 81.7% / 53.8% / 20.7%, or 82.2% / 66.2% / 31.9% with the Baron + Diane retinue. He still guards a plate after one hit and still reads the player's line.
- Graphics: the lists are repainted as a watercolor: sunset sky in wet-on-wet washes, clouds, a low sun, a castle on a hill framed between the stands, striped awnings, heraldic banners, pavilion tents and a sandy track on textured paper. The two jousters are painted in washes with brown ink contours, and the title crest is now the hand-painted black shield with a white stone castle. A paper-grain overlay in CSS covers the whole page.
- Framing: the riders now hold their own ends of the lists through ready, gallop and aim, and only drive together for contact when the joust starts (impact/strike). Lances no longer cross while the timing bars are running.
- Service worker bumped to `joustline-v14`.

## v0.5.0 (2026-11-25)
- Cutscenes rebuilt as sixteen painted illuminated-manuscript plates (generated art, `game/assets/scenes/`), one per story beat, with slow Ken Burns camera moves, crossfades, dust, a gilt plate frame and a shot progress rule.
- Captions, speaker rubrics, sound cues and skip behaviour are unchanged; the vector scene art is gone, so `scenes.js` is a thin plate player now.
- Service worker bumped to `joustline-v12`; plates are cached on first view through the existing stale-while-revalidate handler.
- Game published as a static site through Freebuff Sites (Worker serving the `game/` assets).

## v0.4.0 (2026-11-25)
- Chapter One is finished end to end: prologue, Work the Knot, then four painted scripted cutscenes (the fall, the Doctor and "a Charles Horse", the Trick and the paid ledger, and Jack taking the lance) before the lists, and a proper end card after the champion.

