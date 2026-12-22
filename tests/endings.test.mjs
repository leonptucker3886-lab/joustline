// joustline — endings and scenes checks. Run: node tests/endings.test.mjs
// Checks the eleven endings (STORY_BIBLE §8–8c): the three ways out of the
// Final Joust, the five alternate endings and the three joke endings. Each one
// needs a scene, at least two shots, a caption on every shot, a painted plate
// on disk, and its own end card. Also checks the canon guards and the save.
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ENDINGS } from '../game/js/story.js';
import { SCENES } from '../game/js/scenes.js';
import { emptySave, loadSave, chapterUnlocked, CHAPTERS } from '../game/js/data.js';

const here = dirname(fileURLToPath(import.meta.url));
const plates = join(here, '..', 'game', 'assets', 'scenes');

let n = 0;
let fails = 0;
function ok(cond, msg) {
  n++;
  if (!cond) {
    fails++;
    console.log('FAIL', msg);
  }
}

// --- the list itself
ok(ENDINGS.length === 11, 'eleven endings');
ok(ENDINGS.filter((e) => e.kind === 'main').length === 3, 'three main endings (win, lose, yield)');
ok(ENDINGS.filter((e) => e.kind === 'alt').length === 5, 'five alternate endings');
ok(ENDINGS.filter((e) => e.kind === 'joke').length === 3, 'three joke endings');
ok(new Set(ENDINGS.map((e) => e.id)).size === ENDINGS.length, 'ending ids are unique');
for (const id of ['win', 'lose', 'yield']) {
  ok(ENDINGS.some((e) => e.id === id && e.kind === 'main'), 'main ending ' + id + ' is listed');
}

const allText = [];
for (const e of ENDINGS) {
  ok(!!e.name && !!e.kicker && !!e.blurb, e.id + ': name, kicker and blurb');
  ok(!!e.card && !!e.card.kicker && !!e.card.title && !!e.card.text, e.id + ': end card');
  ok(e.kind === 'main' || !e.card.nextTitle, e.id + ': alternate/joke card has no next chapter');
  allText.push(e.name, e.kicker, e.blurb, e.card.kicker, e.card.title, e.card.text);

  const scene = SCENES[e.scene];
  ok(!!scene, e.id + ': scene ' + e.scene + ' exists');
  if (!scene) continue;
  ok(scene.shots.length >= 2, e.id + ': at least two shots');
  for (const [i, s] of scene.shots.entries()) {
    ok(typeof s.d === 'number' && s.d > 2 && s.d < 9, e.id + ' shot ' + (i + 1) + ': sensible duration');
    ok(!!s.cap && s.cap.length > 20, e.id + ' shot ' + (i + 1) + ': has a caption');
    ok(!!s.img, e.id + ' shot ' + (i + 1) + ': has a plate');
    const file = join(plates, s.img || '');
    ok(existsSync(file) && statSync(file).size > 50000, e.id + ' shot ' + (i + 1) + ': plate ' + s.img + ' is on disk');
    allText.push(s.who || '', s.cap || '');
  }
}

// --- the ways out
ok(ENDINGS.find((e) => e.id === 'win').scene === 'finalWin', 'win uses the win scene');
ok(ENDINGS.find((e) => e.id === 'lose').scene === 'finalLose', 'lose uses the lose scene');
ok(ENDINGS.find((e) => e.id === 'yield').scene === 'finalYield', 'yield uses the yield scene');
for (const id of ['alt1', 'alt2', 'alt3', 'altA', 'altB', 'jokeTourist', 'jokeInspector', 'jokeShorts']) {
  const e = ENDINGS.find((x) => x.id === id);
  ok(!!e && e.scene === id && SCENES[id] && SCENES[id].id === id, 'ending ' + id + ' plays its own scene');
}

// --- canon guards (see docs/CANON_CHECK.md and docs/CH5_CH6.md)
const text = allText.join('\n');
for (const bad of ['Bartholomew', 'Simpson', 'Bourbon', "d'oh", 'ay caramba', 'Sir Bart', 'Capet']) {
  ok(!text.includes(bad), 'endings do not use forbidden word: ' + bad);
}
ok(!/(?<!Lord )Bart Sheen/.test(text), 'Bart is only ever "Lord Bart Sheen"');
ok(/« Monsieur ! Le cheval ! Il a mangé mon short ! »/.test(text), 'the Shorts keeps the French line');
ok(/Squire: received/.test(text), 'the Yield keeps the ledger line');
ok(/Roll credits/.test(text), 'the Shorts ends on Roll credits');

// --- save state
const fresh = emptySave();
ok(fresh.endingsSeen && typeof fresh.endingsSeen === 'object' && Object.keys(fresh.endingsSeen).length === 0, 'new saves start with no endings seen');
ok(loadSave().endingsSeen && Object.keys(loadSave().endingsSeen).length === 0, 'loadSave gives an endingsSeen object');
ok(!chapterUnlocked(fresh, CHAPTERS.length), 'Chapter Six is closed on a fresh save');
ok(chapterUnlocked({ ...fresh, maxChapter: CHAPTERS.length }, CHAPTERS.length), 'Chapter Six opens once reached');

console.log(n - fails + '/' + n + ' passed');
process.exit(fails ? 1 : 0);
