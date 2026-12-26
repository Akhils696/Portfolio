// node --test tests/storm.test.mjs (Node 24)
import { test } from "node:test";
import assert from "node:assert/strict";
import { Storm, angle, dist } from "../src/game/storm.ts";

const idle = { x: 0, y: 0 };
const tick = 1 / 90;
test("pulse blocks damage, has a cooldown and cannot be stacked", () => {
  const game = new Storm(0, 3);
  game.pulse();
  const wave = game.wave;
  game.strikes.push({ x: 0, y: 0, delay: tick, radius: 60 });
  game.step(tick, idle);
  game.pulse();
  assert.equal(game.wave, wave);
  assert.equal(game.hp, game.maxHP);
  assert.ok(game.cooldown > 0);
});

test("a destroyed craft cannot collect more points", () => {
  const game = new Storm(1, 42);
  for (let i = 0; i < 90 * 180 && game.phase === "flying"; i++)
    game.step(tick, idle);
  assert.equal(game.phase, "lost");
  const points = game.points;
  game.step(tick, idle);
  assert.equal(game.points, points);
  assert.equal(game.hp, 0);
});

test("a full seeded campaign reaches both Titans and carries upgrades into endless flight", () => {
  const game = new Storm(2, 102);
  const bosses = new Set();
  const priority = [
    "salvo",
    "power",
    "wing",
    "leech",
    "rate",
    "shield",
    "hull",
    "magnet",
    "pulse",
  ];
  let relays = 0;
  for (let i = 0; i < 90 * 240; i++) {
    if (game.phase === "lost" || game.phase === "won") break;
    if (game.phase === "upgrade") {
      relays++;
      assert.equal(new Set(game.choices).size, 3);
      const time = game.time;
      game.step(tick, idle);
      assert.equal(game.time, time);
      game.install(priority.find((key) => game.choices.includes(key)));
      continue;
    }
    if (game.boss) bosses.add(game.stage);
    if (game.enemies.some((e) => dist(game.player, e) < 125)) game.pulse();
    // Fly directly to each beacon, then orbit each boss.
    const goal = game.boss || game.relay;
    const heading = angle(game.player, goal) + (game.boss ? 1.45 : 0);
    const fly = game.boss || dist(game.player, goal) > 38;
    game.step(
      tick,
      fly ? { x: Math.cos(heading), y: Math.sin(heading) } : idle,
    );
  }
  assert.deepEqual([...bosses], [3, 6]);
  assert.equal(game.phase, "won");
  assert.equal(relays, 16);
  // The campaign stays finished until the pilot chooses bonus flight.
  const finalScore = game.points;
  const finalTime = game.time;
  game.step(tick, idle);
  assert.equal(game.phase, "won");
  assert.equal(game.points, finalScore);
  assert.equal(game.time, finalTime);
  const loadout = { ...game.mods };
  game.nextStage();
  assert.equal(game.stage, 7);
  assert.equal(game.phase, "flying");
  assert.deepEqual(game.mods, loadout);
});
