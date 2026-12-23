# joustline

LeonLink flagship game: rise from squire to Archduke through jousting, tournaments and court politics. (Working title)

## Play

Chapters One to Six are playable:

- **One — *The First Lance*.** Montrésor, 1515. The six riders at Amboise.
- **Two — *The Ringer*.** Paris, 1516. The Baron knights Jack against his will and puts him in the ring in Bart's armour.
- **Three — *The Cloth of Gold*.** Near Calais, 1520. Silk pavilions, the English duke Charles Brandon, and the road to Bart.
- **Four — *The Fake Death*.** Pavia, 1524. Bayard falls, the king is taken, and the Baron's paid knight brings a message that stops the world.
- **Five — *Fontainebleau*.** The 1530s. A court of factions, Catherine's favour, and a king in a chest: the road ends at Château de Sampsonne, where Bart is crowned because he was just there.
- **Six — *The Final Joust*.** Paris and Sampsonne, 1559. Saving Henri II with Leonardo's helm, the Baron's champions, and the last rider on the lists is Lord Bart Sheen. Win, lose or yield — then watch the five alternate endings and three joke endings on the **Endings** screen.

```bash
npm start             # http://localhost:3000/game/
npm run simulate      # Chapter Two tilt win rates against the live combat maths
npm run simulate:ch34 # Chapters Three and Four tilt win rates
npm run simulate:ch56 # Chapters Five and Six tilt win rates
```

- `tests/ch2-sim.mjs` — Monte Carlo balance simulation for the Chapter Two ring (see [docs/BALANCE_LOG.md](docs/BALANCE_LOG.md)).
- `tests/ch34-sim.mjs` — the same for the Chapter Three and Four lists.
- `tests/ch56-sim.mjs` — the same for the Chapter Five and Six lists.
- `tests/endings.test.mjs` — checks all eleven endings (scenes, plates, cards, canon guards, save).
- `tests/progression.test.mjs` — checks the ten-level upgrades and purse pacing, the Training Yard (The Pell, drills, save clamping), and the five rival combat styles in data and in `Match` (timing, heavy pass, guard break, guard absorb, Counter read).
- `docs/CH3_CH4.md` — how Chapters Three and Four adapt the canon.
- `docs/CH5_CH6.md` — how Chapters Five and Six finish the canon.

- `game/` — the game (vanilla JS, canvas, no build step). Mobile-first portrait, one thumb.
- `prototype/` — the old opening/doctor cutscene prototypes and the tap-timing joust, kept for reference.

**The tilt.** Three timed taps a pass. Gallop (gold band on the needle), aim (helm ×2.0, chest ×1.1, shield ×0.45 — breaking a shield strips their guard), strike (perfect ×1.75). Plates absorb hits until they shatter; riders land their blows at the same time; a rider at zero stamina is unhorsed.

**Progression.** Each of the three upgrades (Lance, Harness, Destrier) has 10 smaller levels, so the armory lasts through Chapter Six instead of maxing out after Chapter Two. The full spread costs 20,550 and the six chapter purses total 21,870. Training Yard (title page and ladder) adds a free **Practice tilt** against The Pell and a once-per-chapter **drill** that gives +1 permanent training (up to 6).

**Rival combat styles.** Every rival rides as Balanced, Shield Wall, Heavy Lance, Quick Blade or Counter. Brutes telegraph a heavy pass every third tilt, fencers shorten the strike window, readers guard a favourite plate after one hit, guards absorb more on the shield, and a perfect strike now breaks a guard and resets the read. The first pass names the style.

**Chapter Two rules.** The ring is not the Amboise ladder again: the helm is worth ×1.35 instead of ×2.0 and the shield ×0.8, the perfect band is a fifth narrower and needs a clean aim, the aim and strike clocks are shorter — and each rival guards the plate you keep hitting, so no single line carries a tilt. Rivals ride to a style (shield, helm, chest, or reading your last line), announced before the first pass.

**Chapters Three and Four rules.** The Cloth of Gold and Pavia keep the ring's guard-and-read rules and push the tune a little further: the helm is worth ×1.3 in Chapter Three and ×1.25 in Chapter Four (shield ×0.9), the good band is a touch narrower (0.16), the perfect band stays narrower and needs a clean aim, and the clocks are slightly shorter (aim 1.6 s; strike 1.2 s in Chapter Three, 1.15 s in Chapter Four). A rival guards a plate after 1 or 2 hits on it, so no single line carries a tilt.

**Chapters Five and Six rules.** Fontainebleau and Sampsonne keep the same shape and tighten it again: the helm is worth ×1.27 in Chapter Five and ×1.25 in Chapter Six (shield ×0.9), the guard is a little harder to get past, and the clocks are shorter (aim 1.6 s / 1.58 s; strike 1.15 s / 1.12 s in Chapter Six). No single line carries a tilt.

**The chapters.** Chapter One: cold open → prologue → the opening cramp (Work the Knot) → the fall, the Doctor's "a Charles Horse", the Trick, the last order → Jack takes the lance → the six riders at Amboise → the Baron's champion → Chapter One end card. Chapter Two: the forced knighthood → four ringers in Paris → the inn where Charles de Wierd brings news of Bart → Chapter Two end card. Chapter Three: the Field of the Cloth of Gold (opening scene, Bayard, the Tourist and the Influencer) → five riders, boss Charles Brandon → the road south → Chapter Three end card. Chapter Four: Pavia (Bayard dies, the king is captured) → four riders, boss the Baron's paid knight → the false death, the sword, Charles de Wierd's accidental truth → Chapter Four end card, teasing Chapter Five. Chapter Five: Fontainebleau (Catherine, the gold buckle, the Historian, five riders, boss the king's son Henri) → the road to Château de Sampsonne, the chest, the visiting king and the crowning of Bart, who keeps offering the crown to a cousin who never hears → Chapter Five end card. Chapter Six: Paris 1559 (saving Henri II) → the Baron's champions at Sampsonne → the Final Joust against Bart; win, lose or yield, each with its own ending scene and end card. The **Endings** screen (title page, and the final end card) lists all eleven canon endings: the three main ones, the five alternates (Alt 1 The Crown Nobody Wants, Alt 2 The Curse Turns, Alt 3 The Ledger Joust, Alt A Just There, Alt B The Crown Nobody Hears) and the three joke endings (The Tourist, The Inspector, The Shorts), which open once a main ending has been seen. A **Chapters** screen on the title lets you enter any chapter you have reached, or skip to a locked one with a ready-made house.

## Canon

Source of truth is [docs/STORY_BIBLE.md](docs/STORY_BIBLE.md) (v0.4, locked) with [docs/PLOT.md](docs/PLOT.md), [docs/CHARACTERS.md](docs/CHARACTERS.md), [docs/WORLD.md](docs/WORLD.md), [docs/MECHANICS.md](docs/MECHANICS.md), [docs/COMEDY.md](docs/COMEDY.md), [docs/CH2_PARIS.md](docs/CH2_PARIS.md) and the scene scripts in [docs/scenes/](docs/scenes/). The game's prose lives in [game/js/story.js](game/js/story.js), [docs/CH3_CH4.md](docs/CH3_CH4.md) notes how Chapters Three and Four adapt the canon, and [docs/CH5_CH6.md](docs/CH5_CH6.md) does the same for Chapters Five and Six.
