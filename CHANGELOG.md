# Changelog

## v0.10.0 (2026-12-23)
- **Progression lasts to the end.** Upgrades now have 10 smaller levels instead of 5 large ones. Each level costs more than the last (total 20,550 for the full armory), and the Chapter One–Six purses total 21,870. A player who spends everything is not maxed after Chapter Two and reaches the last upgrades around the end of Chapter Six. Skip-to-chapter gear levels are now Chapter Two: 2, Chapter Three: 4, Chapter Four: 5, Chapter Five: 7, Chapter Six: 8.
- **Training yard.** New Training Yard screen (from the title page and the ladder), with a painted watercolor intro. **Practice tilt** lets you ride against The Pell for free, with no purse, Glow or rival progress at stake. **The drill** is a short three-tap timing exercise available once per chapter; each success adds +1 permanent training (up to 6), which gives a small boost to lance, harness and perfect timing.
- **Different combat.** Rivals now fight in five visible styles: Balanced, Shield Wall, Heavy Lance, Quick Blade and Counter. Brutes telegraph a heavy pass every third tilt, fencers shorten the strike window, readers guard a favourite plate after one hit, guards absorb more on the shield, and a perfect hit now **breaks a guard** and resets the read. The first pass names the rival's style.
- **Painted cutscenes between jousts.** Rival introductions, the prologue, the Chapter One finale and the short aftermath after every normal tilt now play as auto-advancing painted cutscenes instead of click-through text cards. The result card keeps only the numbers and buttons; the story beat is painted.
- **Watercolor and hand-painted art.** New hand-painted watercolor plates `training-yard.jpg` and `practice-pell.jpg`; the arena bake adds loose pigment blooms and dry-brush strokes over the existing paper-tooth grain.
- The standalone JoustLine page now also carries canonical, Open Graph and Twitter tags, with `og:image:alt` and `twitter:image:alt`. The LeonLink copy keeps its own URL and card image.
- Saves: new `training`, `trained` and `trainingSeen` fields; earlier saves load unchanged. Service worker bumped to `joustline-v18`; package version 0.10.0.
- Removed the unused story-card screen left over after the cutscene change.
- Tests: new `tests/progression.test.mjs` (`npm run test:progression`, also part of `npm test`) checks the ten-level upgrades and purse pacing, the Training Yard (The Pell, drills, save clamping) and the five combat styles in data and in `Match`. `npm test` now runs 9 ladder checks, 221 ending checks and 145 progression checks.

## v0.9.0 (2026-12-22)
- The game is finished: every ending in the canon is playable. The three ways out of the Final Joust (Win, Lose, Yield) are joined by the five alternate endings and the three joke endings from STORY_BIBLE §8b–8c and PLOT "Endings":
  - **Alt 1 — The Crown Nobody Wants:** the squire wins while Bart feasts; the claim collapses; the five-year-old heir is crowned; Bart names the squire protector, goes back to the feast, and drinks the water anyway.
  - **Alt 2 — The Curse Turns:** the Baron takes the crown, the herald reads the old charter (the family name and the curse go with it), and paranoia ruins him; Bart and the squire ride out, Charles de Wierd waves, nobody waves back.
  - **Alt 3 — The Ledger Joust:** the squire speaks to the Baron and asks for an audit; the debts were paid years ago; "Squire: received." "So I'm rich?" "No. Sober." "...That's a close one."
  - **Alt A — Just There:** the battle is won, the Baron counts wages, and the five-year-old heir wanders in for his ball and is crowned on the spot; he knights the squire, who gives the smallest nod.
  - **Alt B — The Crown Nobody Hears:** Bart hands the crown to the only man listening, Charles de Wierd; King Charles's first holiday honours himself, and nobody comes.
  - **Joke endings** (after the main ending): **The Tourist** ("Selfie with the king?"), **The Inspector** ("Zero fire exits."), **The Shorts** (Tancrede, a small boy, and "...Is that ale? Roll credits.").
- New **Endings** screen, reachable from the title page and from the final end card ("The other endings"). It lists all eleven endings: the three main ones open once Chapter Six can be entered; the alternates and jokes open once one main ending has been seen. Each plays its own closing scene and shows its own end card. New endings reuse the painted plates already in the book (`ch5-chest`, `ch5-court`, `ch6-road`, `ch6-paris`, `ledger`, `herald`, `fall-hay`).
- Saves: new `endingsSeen` object (`win`, `lose`, `yield`, `alt1`, `alt2`, `alt3`, `altA`, `altB`, `jokeTourist`, `jokeInspector`, `jokeShorts`). Earlier saves load unchanged.
- Tests: new `tests/endings.test.mjs` (`npm run test:endings`, also part of `npm test`) checks the eleven endings, their scenes, plates on disk, captions, end cards, the canon guards and the save fields. `npm test` runs 9 ladder checks plus the endings checks.
- Docs: `docs/CH5_CH6.md` now maps the other endings to the canon; README and CHANGELOG updated; package version 0.9.0. Service worker bumped to `joustline-v17`.

## v0.8.0 (2026-12-22)
- Chapter Five — *Fontainebleau* (the 1530s). Opening scene: a court of factions, Catherine in the gallery, Cellini’s gold buckle cast as “the Montrésor tilt”, and the Historian relaxing when the squire quietly keeps polishing his lance. Five rivals: Baron Pouffe, Clément Marot, La Châtaigneraie, Duke Porcelet, and Henri the King’s Son as boss (in canon first a rival, later a friend). Closing scene: the road south to Château de Sampsonne; the visiting king chokes on a piece of chicken; the squire gets in through the gate in a chest and pops out in the middle of the crowning; the “just there” family stills are read out; the crown lands on Lord Bart Sheen, who keeps offering it to the Baron, who never hears; Charles de Wierd cameo; the Baron leaves with a ledger and a list of champions. End card: “End of Chapter Five — Fontainebleau”, with a button to 1559.
- Chapter Six — *The Final Joust* (Paris and Sampsonne, 1559). Opening scene: Paris, rue Saint-Antoine, June 1559; the Historian; Leonardo’s helm saves Henri II from Montgomery’s low lance; the Tourist in the front row; news from Sampsonne. Four rivals: Gabriel de Montgomery, Jarnac, Duke Porcelet and Lord Bart Sheen as boss (“healed, sober, and the Baron’s last champion”).
- Three endings for the Final Joust (per `docs/FINAL_JOUST.md` and STORY_BIBLE §8, main ending): **Win** (Bart unhorsed and free), **Lose** (Bart sees how hard the boy fought and switches sides), **Yield** (pause during the last tilt and press “Yield the joust”: the squire reins in, speaks to the Baron — the one time he speaks to anyone but Bart — and reads the ledger aloud: “Squire: received.”). Each ending has its own closing scene and end card; losing the last tilt is an ending, not a dead end. Each path is remembered (`ch6Seen`: `end:win`, `end:lose`, `end:yield`), so a replayed final tilt can show another ending.
- Eight new painted plates in `game/assets/scenes/`: `ch5-fontaine.jpg`, `ch5-court.jpg`, `ch5-chest.jpg`, `ch5-road.jpg`, `ch6-paris.jpg`, `ch6-battle.jpg`, `ch6-final.jpg`, `ch6-road.jpg`.
- Rival story panels and win lines for all nine new rivals, plus the three Final Joust endings. The squire still speaks only to Bart (except once, in the Yield ending); Charles de Wierd is still never noticed; Bart is only ever “Lord Bart Sheen”.
- New combat tunes (`CH5_RULES`, `CH6_RULES`) and rosters, balanced with a 2,000-trial Monte Carlo (`npm run simulate:ch56`, `tests/ch56-sim.mjs`): at full gear the Chapter Five boss gives 78.0% / 51.7% / 16.4% (ace / good / fair; 81.1% / 64.7% / 28.9% with Baron + Diane) and the Final Joust against Bart 79.4% / 51.0% / 17.0% (83.0% / 63.0% / 30.0%), matching the Chapter Two/Three benchmark. At level 4 gear both bosses fall to roughly 64% / 23–24% / 3–5%, so the last tilt still asks for most of the armory. Details in `docs/BALANCE_LOG.md`.
- Chapters screen now lists Chapters One to Six; page title reads “JoustLine — Chapters One to Six” and the lede reads “From Montrésor to Sampsonne and the year 1559.” Skip-to-locked gear level for Chapters Five and Six is level 5. The Chapter Four end card leads to Chapter Five, Chapter Five’s end card leads to 1559, and the Chapter Six end card is final (no next-chapter button).
- Saves: new `beaten5`, `beaten6`, `ch5Seen`, `ch6Seen` and `finalPath` (`'win'`, `'lose'` or `'yield'`) fields. Earlier saves load unchanged and unlock Chapter Five as soon as Chapter Four is complete.
- Docs: `docs/CH5_CH6.md` maps the two chapters to the canon; README and BALANCE_LOG updated; package version 0.8.0. Service worker bumped to `joustline-v16`.

## v0.7.0 (2026-12-22)
- Chapter Three — *The Cloth of Gold* (near Calais, 1520). Five rivals at the Field of the Cloth of Gold: the English Henchman, Sir Nicholas Carew, Fleuranges, Anne de Montmorency, and Charles Brandon as boss (canon: PLOT ch. 3, CHARACTERS "Charles Brandon (Ch.3 boss)"). New painted opening and closing scenes (`ch3-field.jpg`, `ch3-duke.jpg`, `ch3-road.jpg`): Bayard in the French camp, the Tourist in his "Cloth of Gold 1520 Tour" shirt, the Influencer filming with no signal, and the road south to Bart. End card: "End of Chapter Three — The Cloth of Gold", with a button to Pavia.
- Chapter Four — *The Fake Death* (Pavia, 1524). Four rivals: the Black Band's Captain, the Emperor's Rider, the Duke of Bourbon (his colour has changed hands), and the Baron's paid knight as boss. New painted opening and closing scenes (`ch4-pavia.jpg`, `ch4-sword.jpg`, `ch4-charles.jpg`, `ch4-road.jpg`): Bayard dies, the king is captured at Pavia, the paid knight delivers "Lord Bart Sheen is dead", the sword comes out, Charles de Wierd bursts in with the truth, and the sword goes back in its sheath on the road to Château de Sampsonne. End card: "End of Chapter Four — The Fake Death", teasing Chapter Five — *Fontainebleau*.
- Rival story panels, win and loss lines for all nine new rivals (in each rival's own chapter only, so Chapter One's Brandon and Chapter Three's Brandon stay separate meetings). The squire still speaks only to Bart; Charles de Wierd is still not noticed; the paid knight stays unnamed and the story leaves open whether he knows the message is false.
- New combat tunes (`CH3_RULES`, `CH4_RULES`): guard-and-read rules like the ring, with the helm worth ×1.3 / ×1.25, shield ×0.9, good band 0.16, plates guarded after 1–2 hits, and slightly shorter aim and strike clocks. Balanced with a 4,000-trial Monte Carlo (`npm run simulate:ch34`, `tests/ch34-sim.mjs`): at full gear the Chapter Three boss gives 80.5% / 53.0% / 18.4% (ace / good / fair; 83.5% / 65.5% / 29.7% with Baron + Diane) and the Chapter Four boss 82.5% / 57.8% / 20.3% (85.0% / 66.9% / 32.4%), matching the eased Chapter Two last rival. Details in `docs/BALANCE_LOG.md`.
- Chapters screen on the title: lists Chapters One to Four, opens any chapter you have reached, and can skip to a locked one with a fresh house at the right gear level (Chapter Two level 1, Chapter Three level 3, Chapter Four level 4). End cards for Chapters Two, Three and Four now lead into the next chapter.
- Saves: new `beaten3`, `beaten4`, `ch3Seen`, `ch4Seen` and `maxChapter` fields. Earlier saves load unchanged and unlock Chapter Three as soon as Chapter Two is complete.
- Docs: `docs/CH3_CH4.md` maps the new chapters to the canon; README and BALANCE_LOG updated; package version 0.7.0. Service worker bumped to `joustline-v15`.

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
- New cutscene engine (`game/js/scenes.js`) with flat manuscript art, captions, tap-to-advance and a skip control; sound cues for the crowd, the hay-bale thump, the slide whistle under "A Charles Horse", the harp that cuts off when Charles appears, and the herald's trumpet.
- The squire is Jack throughout, per `docs/scenes/CH1_JACK_FINALE.md` ("Jacques, called Jack"): title tagline, prologue, the chapter's cutscenes and the end card.
- Performance: aim and strike frame times under 6x CPU throttle improved from 50-67 ms p95 to 33 ms (steady 30 fps), by removing canvas shadow blur from the knights, damage floats, meter needle and aim reticle, cutting spark counts, baking the marginalia into the arena backdrop, capping the canvas DPR at 1.5 on phones, and caching the procedural noise buffers instead of rebuilding them every cue.
- Service worker bumped to `joustline-v11` and now precaches `js/scenes.js` for offline play.

## v0.3.0 (2026-11-25)
- Chapter One vertical slice is playable at `game/` (root `index.html` redirects there).
- Combat rebuilt on the Lance & Crown engine: three timed taps a pass (gallop / aim / strike), helm-chest-shield plates, guard deflection, simultaneous blows and stamina instead of the old single tap-timing bar.
- Canon pass on the story layer: opening cramp and Work the Knot, the fall, the Doctor's "a Charles Horse", the Trick, the last order, Jack takes the lance, and the Chapter One end card ("Somebody please help Jack off the horse!").
- Last ladder rival is the Baron's champion, Sir Guichard; Bart's return stays the endgame Final Joust.
- Retinue knight option Sir Bayard replaced with the House of Montrésor, since Bayard is the Chapter 2 mentor.
- `npm start` serves the game on port 3000.
- Illuminated-manuscript reskin: parchment pages, gold-leaf page frame, rubric headings, drop caps, fleurons, daylight lists with an inked crowd, and marginalia (mailed snail, lance-bearing rabbit) drawn into the arena.
- Period sound pass: alternating hoofbeats with harness tack, a lute flourish on a perfect strike, dry ash-splinter cracks when a plate breaks or a lance lands clean, a crowd swell on every clash and a low murmur between passes. Fanfare on a win, a falling cadence on a loss, plus haptic pulses for perfect hits, shattered plates and an unhorse.
- Camera and HUD fixes for the bright palette: riders no longer cropped at the screen edges, the aim rail has its own parchment labels, and callouts sit on parchment tabs.

## v0.2.0 (2026-10-19)
- Tournament mode: prototype/ladder.js (best-of-3 bouts, unhorse ends bout, points standings), wired into prototype/joust.html via a Tournament button.
- Achievement `joustline_champion` for winning the ladder (docs/ACHIEVEMENTS.md).
- Fix: tied bout no longer runs a 4th pass (commit e8443b0).
- Tests: tests/ladder.test.js, 7 tests, `npm test`.
- QA checklist v0.2 (items 11-14) and first BALANCE_LOG entries.
- sops/: Designer + Tester SOP v1.0.

## v0.1.0 (2026-10-15)
- Prototype: opening cutscene, joust, doctor scene; design docs.
