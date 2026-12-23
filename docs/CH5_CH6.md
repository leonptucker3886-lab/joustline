# Chapters Five and Six — how the canon was finished

Canon source: [STORY_BIBLE.md](STORY_BIBLE.md) (v0.4, locked), [PLOT.md](PLOT.md),
[CHARACTERS.md](CHARACTERS.md), [WORLD.md](WORLD.md), [COMEDY.md](COMEDY.md),
[SQUIRE_STYLE.md](SQUIRE_STYLE.md), [FINAL_JOUST.md](FINAL_JOUST.md) and the
later-chapter notes in [CH2_PARIS.md](CH2_PARIS.md). The canon docs were not
changed; this file records how the game uses them. Chapters Three and Four are
covered in [CH3_CH4.md](CH3_CH4.md).

## Chapter Five — *Fontainebleau* (the 1530s)

**Canon beats used** (PLOT ch. 5 "Fontainebleau (1530s–40s) — Pursuit to
Sampsonne. Court factions; Catherine's favor; the squire tracks Bart to Château
de Sampsonne, where Bart has become King ('just there') and keeps trying to give
the crown to the Baron, who never hears."):

- **Opening scene** (`SCENES.fontaine`): Fontainebleau in the 1530s, a court of
  factions. Catherine de' Medici watches from the gallery ("a patient, dangerous
  ally"; her favour is already the fourth lady in the retinue, `catherine`).
  Cellini's goldsmith's bench carries the plain belt buckle cast in gold as
  "the Montrésor tilt" (SQUIRE_STYLE.md). The **Historian** begs the squire not
  to change 1559; the squire calmly keeps polishing his lance, and the Historian
  relaxes for the first time (SQUIRE_STYLE.md, COMEDY.md).
- **Roster** (all ride by a style, announced before the first pass):

| # | Rival | Style | Note |
|---|---|---|---|
| 1 | Baron Pouffe | classic | canon court name (CH2_PARIS, 29 Oct) |
| 2 | Clément Marot | fencer | the king's poet (CHARACTERS, Arts) |
| 3 | La Châtaigneraie | guard | the king's best lance |
| 4 | Duke Porcelet | brute | canon court name ("little pig") |
| 5 | Henri, the King's Son | reader (learn 1) | boss; in canon first a rival, later a friend |

- **Closing scene** (`SCENES.crown`): the road south to Château de Sampsonne. The
  visiting king chokes on a piece of chicken; the squire gets in through the
  gate in a chest ("Jack in the box", CH2_PARIS) and pops out at the worst
  moment, in the middle of the crowning. The "just there" family stills are
  read out (the Old King, "The Crusades. And wine."; the son with no titles,
  "Was in the room."; Bart's father, "Also in the room."; Lord Bart, "Asleep in
  the room."; then the other branch). The crown lands on Lord Bart Sheen, who
  woke up in time to be just there. Bart keeps trying to hand the crown to the
  Baron, who never hears (STORY_BIBLE §7, CH2_PARIS "The Baron's war"). The
  squire's place in the family tree is never stated or shown.
- Charles de Wierd stands by the throne; nobody sees him (running gag).
- Bart is never named as anything but Lord Bart Sheen. The squire says nothing
  in this chapter.

**Rules** (`CH5_RULES`): helm ×1.27, chest ×0.98, shield ×0.9, good band 0.155,
perfect band ×0.8 and needs a clean aim, plates are guarded after 1 hit, aim
clock 1.6 s, strike clock 1.15 s.

**Flow:** end card of Chapter Four → "To Fontainebleau" → opening scene
(`SCENES.fontaine`) → five tilts → closing scene (`SCENES.crown`) → end card
("End of Chapter Five") with "To 1559".

## Chapter Six — *The Final Joust* (1559)

**Canon beats used** (PLOT ch. 6 "1559 — Sampsonne. Saving Henri II, Leonardo's
helm and Catherine's favor feed into the battle. The Baron gathers champions and
pushes his weak claim. Epic battle, then the Final Joust."):

- **Opening scene** (`SCENES.paris1559`): Paris, rue Saint-Antoine, June 1559.
  The king is Henri, the one-time rival of Fontainebleau and now a friend. The
  Historian begs the squire not to change 1559; the squire polishes his lance,
  and the Historian relaxes. Montgomery's lance comes in low and fast at the
  king; Leonardo's helm (with its little brass wing) takes the splinters and
  Henri lives. The Tourist is in the front row with an apple; he stops himself
  from spoiling Pavia (SQUIRE_STYLE.md). Then the news from Sampsonne.
- **Roster:**

| # | Rival | Style | Note |
|---|---|---|---|
| 1 | Gabriel de Montgomery | fencer | Captain of the Scots Guard (CHARACTERS) |
| 2 | Jarnac | reader (learn 2) | famous for one low, clever stroke (the coup de Jarnac) |
| 3 | Duke Porcelet | brute | "the Baron's best-paid friend" |
| 4 | Lord Bart Sheen | reader (learn 1) | boss; healed, sober, the Baron's last champion |

- **The Final Joust** (`FINAL_JOUST.md`, STORY_BIBLE §8, Ending 3 is main):
  Bart rides at his true best ("the hardest tilt in the game"). On the last
  rival's tilt the pause screen offers **Yield the joust**. There are three
  endings, each with its own closing scene and end card:
  - **Win** (`SCENES.finalWin`): Bart is unhorsed and laughs, finally free.
  - **Lose** (`SCENES.finalLose`): Bart sees how hard the boy fought and
    switches sides.
  - **Yield** (`SCENES.finalYield`): the squire reins in, speaks to the Baron of
    Vaudrecourt — the first time he speaks to anyone but Bart — and reads the
    ledger aloud: "Surgeons, Paris: paid. Squire: received." The Baron is
    exposed.

  All three paths reunite knight and squire. Losing or yielding the last tilt is
  an ending, not a dead end: the chapter counts as complete either way, and
  because each path is remembered under `ch6Seen` (`end:win`, `end:lose`,
  `end:yield`) a replayed tilt can show another ending.
- **The other endings** (STORY_BIBLE §8b–8c, PLOT "Endings") are built too.
  The title page and the final end card have an **Endings** screen. The three
  ways out of the Final Joust are listed there from the moment Chapter Six can
  be entered. The five alternate endings and the three joke endings open once
  one main ending (win, lose or yield) has been seen. Each one plays its own
  closing scene (with the painted plates already in the book) and shows its own
  end card; seeing it is saved under `endingsSeen`.

  | # | Ending | Scene | Beat |
  |---|---|---|---|
  | Alt 1 | The Crown Nobody Wants | `alt1` | Squire wins while Bart feasts; the claim collapses; the five-year-old heir is crowned; Bart names the squire protector and goes back to the feast; the goblet is water and he drinks it anyway. |
  | Alt 2 | The Curse Turns | `alt2` | The Baron is crowned, the herald reads the old charter (whoever takes the crown by force takes the family name and the curse), and paranoia ruins him; Bart and the squire ride out, Charles de Wierd waves, nobody waves back. |
  | Alt 3 | The Ledger Joust | `alt3` | The squire speaks to the Baron and asks for an audit; the debts were paid years ago; "Squire: received."; "So I'm rich?" "No. Sober." "...That's a close one." |
  | Alt A | Just There | `altA` | Battle won; the Baron counts wages; the five-year-old heir wanders in for his ball and is crowned on the spot; he knights the squire, who gives the smallest nod. |
  | Alt B | The Crown Nobody Hears | `altB` | Bart hands the crown to the only man listening: Charles de Wierd. King Charles's first decree is a holiday in his own honour. Nobody comes. |
  | Joke 1 | The Tourist | `jokeTourist` | "Selfie with the king?" Bart toasts the glowing slab and knights it; the squire confiscates it silently. |
  | Joke 2 | The Inspector | `jokeInspector` | A man in a hard hat condemns Sampsonne for "zero fire exits"; Bart throws a farewell party; the eviction notice goes to the Baron. |
  | Joke 3 | The Shorts | `jokeShorts` | Tancrede eats a small boy's shorts; the squire says nothing, Bart says "...Is that ale?"; roll credits. |

  The squire speaks to the Baron only in Yield and Alt 3 (STORY_BIBLE §8 and
  §8b), and the Yield ending stays the one where he reads the ledger at the
  lists. In the joke endings the court still does not see the time travelers. No
  ending states or shows the squire's place in the line to the throne.

**Rules** (`CH6_RULES`): helm ×1.25, chest ×0.98, shield ×0.9, good band 0.15,
perfect band ×0.8 and needs a clean aim, plates are guarded after 1 hit (2 for
Jarnac), aim clock 1.58 s, strike clock 1.12 s.

**Flow:** end card of Chapter Five → "To 1559" → opening scene
(`SCENES.paris1559`) → four tilts → the Final Joust → the ending scene → end card
("End of Chapter Six — The Final Joust"); no next-chapter button.

## Chapters menu and saves

- The title screen has a **Chapters** button. It lists Chapters One to Six. A
  chapter opens when the one before it is won or when you have already reached
  it. A locked chapter can be skipped to: this starts a fresh house with a
  randomised loadout at the gear level a player who had ridden that far would
  plausibly own (Chapter Two: level 2; Chapter Three: level 4; Chapter Four:
  level 5; Chapter Five: level 7; Chapter Six: level 8, out of 10).
- Saves keep the earlier fields unchanged. New fields: `beaten5`, `beaten6`,
  `ch5Seen`, `ch6Seen`, `finalPath` (`'win'`, `'lose'` or `'yield'`). Old saves
  load with their progress intact and unlock Chapter Five as soon as Chapter
  Four is complete.

## Art and balance

- Eight new painted plates in `game/assets/scenes/`: `ch5-fontaine.jpg`,
  `ch5-court.jpg`, `ch5-chest.jpg`, `ch5-road.jpg`, `ch6-paris.jpg`,
  `ch6-battle.jpg`, `ch6-final.jpg`, `ch6-road.jpg` (880×1184, the same plate
  format as the earlier scenes).
- Balance is simulated with `npm run simulate:ch56` (`tests/ch56-sim.mjs`). The
  last rival of each new chapter sits at the same benchmark as the tuned
  Chapter Two, Three and Four last rivals: a maxed, expert player wins about
  four times in five, a steady player about half the time, a learner about one
  time in five. See [BALANCE_LOG.md](BALANCE_LOG.md).
