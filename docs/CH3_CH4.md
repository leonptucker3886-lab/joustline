# Chapters Three and Four — how the canon was adapted

Canon source: [STORY_BIBLE.md](STORY_BIBLE.md) (v0.4, locked), [PLOT.md](PLOT.md),
[CHARACTERS.md](CHARACTERS.md), [WORLD.md](WORLD.md), [COMEDY.md](COMEDY.md),
[SQUIRE_STYLE.md](SQUIRE_STYLE.md), [FINAL_JOUST.md](FINAL_JOUST.md) and the
later-chapter notes in [CH2_PARIS.md](CH2_PARIS.md). The canon docs were not
changed; this file records how the game uses them.

## Chapter Three — *The Cloth of Gold* (near Calais, 1520)

**Canon beats used** (PLOT ch. 3 "Field of the Cloth of Gold (1520) — The Road to
Paris. Beat Charles Brandon. The squire sets out to reach Bart."):

- The Field of the Cloth of Gold is the lists: two kings, silk pavilions, English
  and French riders. Bayard, Jack's mentor from Chapter Two, is in the French
  camp and rides south with the king at the end.
- **Charles Brandon** is the boss (CHARACTERS: "Charles Brandon (Ch.3 boss)").
  He remembers the borrowed armour from Amboise (Chapter One).
- Time travelers (COMEDY): the **Tourist** in a "Cloth of Gold 1520 Tour" shirt
  and the **Influencer** filming to no signal are in the opening scene. Nobody
  at court sees them.
- Jack still speaks only to Bart, so he says nothing in this chapter. Bart is
  off screen; his goblet is in Jack's saddlebag, and the road leads on to him.

**Roster** (all ride by a style, announced before the first pass):

| # | Rival | Style | Note |
|---|---|---|---|
| 1 | The English Henchman | classic | a palace page with a grown man's lance |
| 2 | Sir Nicholas Carew | fencer | the English king's best lance |
| 3 | Fleuranges | brute | a French courtier writing a memoir |
| 4 | Anne de Montmorency | guard | the French king's oldest friend |
| 5 | Charles Brandon | reader (learn 1) | boss |

**Rules** (`CH3_RULES`): helm ×1.3, chest ×0.98, shield ×0.9, good band 0.16,
perfect band ×0.8 and needs a clean aim, plates are guarded after 2 hits (1 for
Brandon), aim clock 1.6 s, strike clock 1.2 s.

**Flow:** end card of Chapter Two → "To the Cloth of Gold" → opening scene
(`SCENES.cloth`) → five tilts → closing scene (`SCENES.clothEnd`) → end card
("End of Chapter Three") with "To Pavia".

## Chapter Four — *The Fake Death* (Pavia, 1524)

**Canon beats used** (PLOT ch. 4 "Pavia (1524–26) — The Fake Death. Bayard
dies; the king is captured. The Baron's paid knight convinces the squire Bart is
dead. About to fall on his sword, Charles de Wierd walks in and accidentally
spills the truth."):

- Opening scene (`SCENES.pavia`): Bayard dies in Italy; the king is taken at
  Pavia; Jack has followed Bayard south and now keeps a company of his own.
- The Duke of Bourbon returns as a rival, in the Emperor's colours: in Chapter
  One he was "a colour that changes hands"; here it has changed. There is still
  no Bourbon-traitor path for the player.
- The last rival is **the Baron's paid knight** (CHARACTERS: "The paid knight:
  sent by the Baron to convince the squire Bart is dead"). He stays unnamed. The
  story does not say whether he knows the message is false (CH2_PARIS: OPEN).
- Closing scene (`SCENES.fakedeath`): after the tilt he delivers the message,
  "Lord Bart Sheen is dead." Jack takes out the sword. Charles de Wierd bursts
  in with the truth ("Alive! At Sampsonne!") and nobody would have listened to
  him — but Jack is the only one in the room. The sword goes back in its sheath
  and the road leads to Château de Sampsonne.
- The end card teases Chapter Five — *Fontainebleau* (PLOT ch. 5: pursuit to
  Sampsonne). Chapter Five is not built yet.

**Roster:**

| # | Rival | Style | Note |
|---|---|---|---|
| 1 | The Black Band's Captain | brute | a mercenary company |
| 2 | The Emperor's Rider | fencer | Charles V's colours |
| 3 | The Duke of Bourbon | reader (learn 2) | a colour that has changed hands |
| 4 | The Baron's Paid Knight | reader (learn 1) | boss; brings a horse, a purse, and a message |

**Rules** (`CH4_RULES`): helm ×1.25, chest ×1.0, shield ×0.9, good band 0.16,
perfect band ×0.8 and needs a clean aim, plates are guarded after 1 hit (2 for
Bourbon), aim clock 1.6 s, strike clock 1.15 s.

**Flow:** end card of Chapter Three → "To Pavia" → opening scene
(`SCENES.pavia`) → four tilts → closing scene (`SCENES.fakedeath`) → end card
("End of Chapter Four"); no next-chapter button yet.

## Chapters menu and saves

- The title screen has a **Chapters** button. It lists Chapters One to Four. A
  chapter opens when the one before it is won or when you have already reached
  it. A locked chapter can be skipped to: this starts a fresh house with a
  randomised loadout at the gear level a player who had ridden that far would
  plausibly own (Chapter Two: level 2; Chapter Three: level 4; Chapter Four:
  level 5, out of 10).
- Saves keep Chapter One and Two fields unchanged (`beaten`, `beaten2`,
  `ch2Seen`). New fields: `beaten3`, `beaten4`, `ch3Seen`, `ch4Seen`,
  `maxChapter`. Old saves load with their progress intact and unlock Chapter
  Three as soon as Chapter Two is complete.

## Art and balance

- Seven new painted plates in `game/assets/scenes/`: `ch3-field.jpg`,
  `ch3-duke.jpg`, `ch3-road.jpg`, `ch4-pavia.jpg`, `ch4-sword.jpg`,
  `ch4-charles.jpg`, `ch4-road.jpg` (880×1184, the same plate format as the
  earlier scenes).
- Balance is simulated with `npm run simulate:ch34` (`tests/ch34-sim.mjs`).
  The last rival of each new chapter sits at the same benchmark as the tuned
  Chapter Two last rival: a maxed, expert player wins about four times in five,
  a steady player about half the time, a learner about one time in five. See
  [BALANCE_LOG.md](BALANCE_LOG.md).
