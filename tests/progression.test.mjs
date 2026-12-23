// joustline — progression, training and combat-style checks.
// Run: node tests/progression.test.mjs
// Checks the ten-level armory and purse pacing, the Training Yard (The Pell,
// drills and save fields), and the five rival combat styles in data and in Match.
import {
  MAX_LEVEL,
  UPGRADES,
  CHAPTERS,
  TRAINING_RIVAL,
  COMBAT_STYLES,
  CH2_RULES,
  SAVE_KEY,
  emptySave,
  loadSave,
  saveGame,
  playerStats,
  rivalStats,
  upgradeCost,
} from '../game/js/data.js';

// Stub the browser globals Match and audio read, then load Match.
globalThis.window = globalThis.window || {};
const { Match } = await import('../game/js/match.js');

let n = 0;
let fails = 0;
function ok(cond, msg) {
  n++;
  if (!cond) {
    fails++;
    console.log('FAIL', msg);
  }
}

/* ------------------------------------------------------------ progression */

ok(MAX_LEVEL === 10, 'ten upgrade levels');
const keys = ['lance', 'armor', 'horse'];
for (const k of keys) {
  const u = UPGRADES[k];
  ok(Array.isArray(u.costs) && u.costs.length === MAX_LEVEL, k + ': ten costs');
  ok(u.costs.every((c) => Number.isFinite(c) && c > 0), k + ': positive costs');
  ok(u.costs.every((c, i) => i === 0 || c > u.costs[i - 1]), k + ': costs rise');
  ok(upgradeCost(k, 0) === u.costs[0], k + ': first level cost');
  ok(upgradeCost(k, MAX_LEVEL - 1) === u.costs[MAX_LEVEL - 1], k + ': last level cost');
  ok(upgradeCost(k, MAX_LEVEL) === null, k + ': no cost past the cap');
  ok(upgradeCost(k, -3) === u.costs[0], k + ': negative level clamps to the first');
}

const perTrack = keys.reduce((s, k) => s + UPGRADES[k].costs.reduce((a, b) => a + b, 0), 0);
ok(perTrack === 20550, 'full armory costs 20,550');
const purseByChapter = CHAPTERS.map((c) => c.rivals.reduce((s, r) => s + r.reward, 0));
const totalPurse = purseByChapter.reduce((a, b) => a + b, 0);
ok(totalPurse === 21870, 'all six purses total 21,870');
ok(totalPurse >= perTrack, 'the six purses can pay for the full armory');
const through2 = purseByChapter.slice(0, 2).reduce((a, b) => a + b, 0);
const through5 = purseByChapter.slice(0, 5).reduce((a, b) => a + b, 0);
const oneTrack = UPGRADES.lance.costs.reduce((a, b) => a + b, 0);
ok(through2 < oneTrack, 'the Chapter Two purse cannot finish even one track');
ok(through5 < perTrack, 'the armory is not affordable before Chapter Six');
ok(totalPurse - perTrack < 2000, 'the full armory is reached near the end game');

const fresh = playerStats({ lance: 0, armor: 0, horse: 0 });
const mid = playerStats({ lance: 5, armor: 5, horse: 5 });
const full = playerStats({ lance: 10, armor: 10, horse: 10 });
for (const stat of ['lance', 'maxHP', 'perfectWindow', 'gallopSweep']) {
  ok(fresh[stat] < mid[stat] && mid[stat] < full[stat], stat + ': scales across the ten levels');
}
ok(fresh.plates.chest < mid.plates.chest && mid.plates.chest < full.plates.chest, 'plates scale across the ten levels');
ok(fresh.deflect < full.deflect, 'deflect scales with the harness');

/* --------------------------------------------------------------- training */

ok(TRAINING_RIVAL.id === 'pell' && TRAINING_RIVAL.isTraining === true, 'The Pell is the practice rival');
ok(TRAINING_RIVAL.reward === 0, 'practice pays no purse');
ok(!!COMBAT_STYLES[TRAINING_RIVAL.style], 'the practice rival has a valid combat style');
ok(TRAINING_RIVAL.hp > 0 && TRAINING_RIVAL.lance > 0, 'the practice rival has stats');

const base = emptySave();
ok(
  base.training === 0 && Object.keys(base.trained).length === 0 && Object.keys(base.trainingSeen).length === 0,
  'a new save starts with empty training fields'
);
ok(CHAPTERS.length === 6, 'six chapters give six drills');
const trained = playerStats({ lance: 0, armor: 0, horse: 0 }, { ...base, training: CHAPTERS.length });
ok(
  trained.lance > fresh.lance && trained.maxHP > fresh.maxHP && trained.perfectWindow > fresh.perfectWindow,
  'training adds a small permanent boost'
);

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};
store.set(SAVE_KEY, JSON.stringify({ gold: 10, chapter: 2, up: { lance: 3, armor: 2, horse: 1 } }));
const loadedOld = loadSave();
ok(
  loadedOld.training === 0 && !!loadedOld.trained && !!loadedOld.trainingSeen,
  'old saves load with empty training fields'
);
for (const [raw, want] of [
  [99, CHAPTERS.length],
  [-4, 0],
  [3.9, 3],
  ['x', 0],
  [null, 0],
]) {
  store.set(SAVE_KEY, JSON.stringify({ training: raw }));
  ok(loadSave().training === want, 'loadSave clamps training ' + raw + ' to ' + want);
}
store.set(SAVE_KEY, JSON.stringify({ training: 2, trained: { 1: true }, trainingSeen: { 1: true } }));
const kept = loadSave();
ok(
  kept.training === 2 && kept.trained[1] === true && kept.trainingSeen[1] === true,
  'training progress survives a save round-trip'
);
saveGame({ ...base, training: 4 });
ok(JSON.parse(store.get(SAVE_KEY)).training === 4, 'saveGame writes training');

/* ---------------------------------------------------------- combat styles */

const styleKeys = ['classic', 'guard', 'brute', 'fencer', 'reader'];
for (const k of styleKeys) {
  const s = COMBAT_STYLES[k];
  ok(!!s && !!s.label && !!s.note, k + ': label and note');
  ok(s.strikeScale > 0 && s.aimScale > 0 && s.lanceMul > 0, k + ': positive timing and power');
  ok(s.deflect >= 0 && s.guardAbsorb >= 0.5 && s.guardAbsorb < 1, k + ': deflect and guard absorb in range');
  ok(s.learnShift >= -1 && s.learnShift <= 1, k + ': learn shift in range');
}
ok(new Set(styleKeys.map((k) => COMBAT_STYLES[k].label)).size === 5, 'five distinct style names');
ok(
  COMBAT_STYLES.guard.special === 'guard' && COMBAT_STYLES.guard.guardAbsorb > COMBAT_STYLES.classic.guardAbsorb,
  'Shield Wall guards harder'
);
ok(COMBAT_STYLES.brute.special === 'heavy' && COMBAT_STYLES.brute.lanceMul > 1, 'Heavy Lance hits harder');
ok(
  COMBAT_STYLES.fencer.special === 'feint' && COMBAT_STYLES.fencer.strikeScale < 1 && COMBAT_STYLES.fencer.aimScale < 1,
  'Quick Blade shortens the clocks'
);
ok(COMBAT_STYLES.reader.special === 'counter' && COMBAT_STYLES.reader.learnShift < 0, 'Counter learns the line sooner');
ok(
  COMBAT_STYLES.classic.special === '' &&
    COMBAT_STYLES.classic.strikeScale === 1 &&
    COMBAT_STYLES.classic.aimScale === 1 &&
    COMBAT_STYLES.classic.lanceMul === 1 &&
    COMBAT_STYLES.classic.deflect === 0 &&
    COMBAT_STYLES.classic.learnShift === 0,
  'Balanced is neutral'
);

const used = new Set();
for (const c of CHAPTERS) {
  for (const r of c.rivals) {
    const k = r.style || 'classic';
    ok(!!COMBAT_STYLES[k], c.n + '/' + r.id + ': style exists');
    ok(!r.style || !!r.tell, c.n + '/' + r.id + ': a styled rival has a tell');
    used.add(k);
  }
}
ok(styleKeys.every((k) => used.has(k)), 'every style rides in some chapter');

/* ---------------------------------------------------- Match reads the style */

function makeMatch(rival, rules = CH2_RULES) {
  const toasts = [];
  const prompts = [];
  const ui = {
    setPass() {},
    prompt(a, b) {
      prompts.push([a, b]);
    },
    toast(t) {
      toasts.push(t);
    },
  };
  const stats = playerStats({ lance: 4, armor: 4, horse: 4 }, emptySave());
  const m = new Match({ rival, stats, foeStats: rivalStats(rival), ui, onFinish() {}, rules });
  m.layout(360, 700);
  return { m, toasts, prompts };
}
const fakeRival = (style, extra = {}) => ({
  id: 'test-' + style,
  name: 'Test ' + style,
  hp: 900,
  lance: 20,
  skill: 0.4,
  reward: 0,
  style,
  tell: 'Read the style.',
  ...extra,
});

const classicM = makeMatch(fakeRival('classic')).m;
const fencerM = makeMatch(fakeRival('fencer')).m;
const bruteM = makeMatch(fakeRival('brute')).m;
ok(fencerM.strikeTime < classicM.strikeTime, 'Quick Blade has a shorter strike window');
ok(fencerM.aimTime < classicM.aimTime, 'Quick Blade has a shorter aim window');
ok(bruteM.strikeTime > classicM.strikeTime, 'Heavy Lance has a longer strike window');

const guard = makeMatch(fakeRival('guard'));
guard.m.start();
ok(
  guard.prompts.some(([, sub]) => String(sub).includes('Shield Wall')),
  'the first pass names the style'
);

const brute = makeMatch(fakeRival('brute'));
brute.m.start();
ok(brute.m.heavyPass === false, 'Heavy Lance is normal on pass 1');
brute.m.pass = 3;
brute.m.beginPass();
ok(brute.m.heavyPass === true, 'Heavy Lance telegraphs every third pass');
ok(
  brute.prompts.some(([, sub]) => String(sub).includes('HEAVY LANCE INCOMING')),
  'the heavy pass is announced'
);
const classic3 = makeMatch(fakeRival('classic')).m;
classic3.start();
classic3.pass = 3;
classic3.beginPass();
ok(classic3.heavyPass === false, 'Balanced never gets a heavy pass');

function resolveOnce(rival, setup) {
  const t = makeMatch(rival);
  t.m.start();
  t.m.aimZone = 1; // chest
  t.m.aimQ = 1;
  t.m.gallopPower = 1;
  t.m.strikeQ = 'good';
  t.m.foeRoll = { speed: 0.5, zone: 'chest', aimQ: 1, strikeQ: 'poor' };
  setup(t.m);
  t.m.resolve();
  return t;
}

const counter = resolveOnce(fakeRival('reader'), () => {});
ok(counter.m.guarded.chest === true, 'Counter guards a plate after one hit');

const guardedClassic = resolveOnce(fakeRival('classic'), (m) => {
  m.guarded.chest = true;
  m.zoneHits.chest = 2;
});
const guardedWall = resolveOnce(fakeRival('guard'), (m) => {
  m.guarded.chest = true;
  m.zoneHits.chest = 2;
});
ok(
  guardedWall.m.lastHit.foeHit.dealt < guardedClassic.m.lastHit.foeHit.dealt,
  'Shield Wall absorbs more on a guarded plate'
);

const broke = resolveOnce(fakeRival('guard'), (m) => {
  m.guarded.chest = true;
  m.zoneHits.chest = 2;
  m.strikeQ = 'perfect';
});
ok(broke.m.guarded.chest !== true, 'a perfect strike breaks the guard');
ok(broke.m.zoneHits.chest === 0, 'a guard break resets the read');
ok(broke.toasts.includes('GUARD BROKEN'), 'the guard break is announced');

console.log(n - fails + '/' + n + ' passed');
process.exit(fails ? 1 : 0);
