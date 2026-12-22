// Monte Carlo simulation of Chapters Three and Four against the same maths
// the game uses (game/js/data.js). Run: node tests/ch34-sim.mjs [trials]
// Prints the win rate for each rival at a range of gear levels and player
// skill: "ace" never misses a strike and locks the aim almost dead-centre;
// "good" is a steady thumb; "fair" is a player still learning the windows.

import {
  ZONES,
  CH3_RULES,
  CH3_RIVALS,
  CH4_RULES,
  CH4_RIVALS,
  MAX_LEVEL,
  playerStats,
  rivalStats,
  rollRivalPass,
  computeDamage,
  applyHit,
} from '../game/js/data.js';

const trials = Number(process.argv[2] || 4000);

const builds = {
  lv2: { lance: 2, armor: 2, horse: 2 },
  lv3: { lance: 3, armor: 3, horse: 3 },
  lv4: { lance: 4, armor: 4, horse: 4 },
  maxed: { lance: MAX_LEVEL, armor: MAX_LEVEL, horse: MAX_LEVEL },
};

const SKILLS = {
  ace: { power: [0.84, 0.97], aimQ: [1.08, 1.13], strike: [0.85, 0.12, 0.03] },
  good: { power: [0.62, 0.9], aimQ: [1.04, 1.1], strike: [0.55, 0.35, 0.1] },
  fair: { power: [0.45, 0.75], aimQ: [1.0, 1.06], strike: [0.3, 0.5, 0.2] },
};

const between = (a, b) => a + Math.random() * (b - a);
const pickStrike = ([p, g]) => {
  const r = Math.random();
  return r < p ? 'perfect' : r < p + g ? 'good' : 'poor';
};

// What an attentive player does: hit the plate that will do the most now.
function chooseZone(foe, guarded, rules, lance, gallopPower, aimQ, strikeQ, deflect) {
  let best = null;
  for (const z of ZONES) {
    const g = !!guarded[z.id];
    const zoneMult = rules.zoneMult[z.id];
    const guardCut = g ? rules.guardCut : 1;
    const guardDeflect = g ? rules.guardDeflect : 0;
    const raw =
      computeDamage({ lance, speed: gallopPower, zoneMult, aimQ, strikeQ, deflect: deflect + guardDeflect }) * guardCut;
    const plate = foe.plates[z.id];
    const absorbed = plate > 0 ? Math.min(plate, raw * (g ? rules.guardAbsorb : 0.55)) : 0;
    const dealt = raw - absorbed;
    if (!best || dealt > best.dealt) best = { id: z.id, dealt };
  }
  return best.id;
}

function simulate(rival, up, skill, save, rules) {
  const ps = playerStats(up, save || null);
  const fs = rivalStats(rival);
  const you = { hp: ps.maxHP, maxHP: ps.maxHP, plates: { ...ps.plates } };
  const foe = { hp: fs.maxHP, maxHP: fs.maxHP, plates: { ...fs.plates } };
  const guarded = {};
  const zoneHits = { helm: 0, chest: 0, shield: 0 };
  const learnAfter = rival.learn != null ? rival.learn : rules.learn || 0;
  let pass = 0;

  while (you.hp > 0 && foe.hp > 0 && pass < 40) {
    pass++;
    const power = between(skill.power[0], skill.power[1]);
    const aimQ = between(skill.aimQ[0], skill.aimQ[1]);
    const strikeQ = pickStrike(skill.strike);
    const foeRoll = rollRivalPass(rival);

    const youDeflect = you.plates.shield > 0 ? ps.deflect : 0;
    const foeDeflect = foe.plates.shield > 0 ? fs.deflect : 0;

    // Pick the line before the rival guards it this pass.
    const zid = chooseZone(foe, guarded, rules, ps.lance, power, aimQ, strikeQ, foeDeflect);
    const guardedNow = !!guarded[zid];
    const zFoe = ZONES.find((z) => z.id === foeRoll.zone) || ZONES[1];

    const youDmg =
      computeDamage({
        lance: ps.lance,
        speed: power,
        zoneMult: rules.zoneMult[zid],
        aimQ,
        strikeQ,
        deflect: foeDeflect + (guardedNow ? rules.guardDeflect : 0),
      }) * (guardedNow ? rules.guardCut : 1);
    const foeDmg = computeDamage({
      lance: rival.lance,
      speed: foeRoll.speed,
      zoneMult: zFoe.mult,
      aimQ: foeRoll.aimQ,
      strikeQ: foeRoll.strikeQ,
      deflect: youDeflect,
    });

    applyHit(foe, zid, youDmg, guardedNow ? rules.guardAbsorb : 0.55);
    applyHit(you, zFoe.id, foeDmg);

    zoneHits[zid]++;
    if (learnAfter && zoneHits[zid] >= learnAfter) guarded[zid] = true;
  }

  return { win: foe.hp <= 0 && you.hp > 0, passes: pass };
}

function winRate(rival, up, skill, save, rules) {
  let wins = 0;
  let passes = 0;
  for (let i = 0; i < trials; i++) {
    const r = simulate(rival, up, skill, save, rules);
    if (r.win) wins++;
    passes += r.passes;
  }
  return { rate: (wins / trials) * 100, passes: passes / trials };
}

const pct = (x) => x.toFixed(1).padStart(5) + '%';
console.log(`Trials per cell: ${trials}\n`);
for (const [title, rivals, rules] of [
  ['CHAPTER THREE — The Field of the Cloth of Gold', CH3_RIVALS, CH3_RULES],
  ['CHAPTER FOUR — The Fake Death', CH4_RIVALS, CH4_RULES],
]) {
  console.log(`== ${title} ==`);
  for (const [label, save] of [
    ['No retinue bonus', null],
    ['Baron + Diane (+16.6% lance)', { knight: 'baron', lady: 'diane' }],
  ]) {
    console.log(`-- ${label} --`);
    console.log('rival'.padEnd(28) + '  build'.padEnd(10) + '  ace    good   fair   avg passes');
    for (const r of rivals) {
      for (const [bname, up] of Object.entries(builds)) {
        const rows = ['ace', 'good', 'fair'].map((s) => winRate(r, up, SKILLS[s], save, rules));
        console.log(
          r.id.padEnd(28) +
            '  ' +
            bname.padEnd(10) +
            '  ' +
            rows.map((x) => pct(x.rate)).join(' ') +
            '   ' +
            (rows.reduce((a, x) => a + x.passes, 0) / 3).toFixed(1)
        );
      }
    }
    console.log('');
  }
}
