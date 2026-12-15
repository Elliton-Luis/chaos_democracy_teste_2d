import test from 'node:test';
import assert from 'node:assert/strict';
import { GameSimulation } from '../js/physics.js';
import { lineOfSight } from '../js/geometry.js';
import { WEAPONS, SPAWNABLE_WEAPON_IDS, computeShotDamage } from '../js/weapons.js';
import { EVENT_LIST, ROUND_RULE_LIST } from '../js/events.js';
import { MAPS } from '../js/maps.js';
import { HostNetcode } from '../js/netcode.js';
import { ArenaRenderer } from '../js/renderer.js';

function match() {
  const sim = new GameSimulation({ mapId: 'industrial', seed: 42, skipRuleVote: true, trainingMode: true });
  const a = sim.addPlayer({ id: 'a', name: 'A' });
  const b = sim.addPlayer({ id: 'b', name: 'B' });
  sim.startMatch();
  a.protectedUntilTick = b.protectedUntilTick = 0;
  return { sim, a, b };
}

test('deathmatch damage, scoring, two-second respawn and spawn protection', () => {
  const { sim, a, b } = match();
  a.x = 1100; a.y = 650; a.aimAngle = 0;
  b.x = 1200; b.y = 650;
  for (let i = 0; i < 4; i++) sim._fireWeapon(a, { ...({ id: 'pistola', ammo: 12, cooldownTicks: 0, recoil: 0, hitscan: true, range: 900, damage: 25, spread: 0 }) });
  assert.equal(b.health, 0);
  sim._checkEliminations();
  assert.equal(b.alive, false);
  assert.equal(a.wins, 1);
  for (let i = 0; i < 119; i++) sim.step();
  assert.equal(b.alive, false);
  sim.step();
  assert.equal(b.alive, true);
  assert.equal(b.health, 100);
  sim._damage(b, 100, a.id);
  assert.equal(b.health, 100);
  sim._fireWeapon(b, { id: 'pistola', cooldownTicks: 1, recoil: 0, hitscan: true, range: 900, damage: 25, spread: 0 });
  assert.equal(b.protectedUntilTick, 0);
});

test('cover blocks shots and sight', () => {
  const { sim, a, b } = match();
  a.x = 940; a.y = 660; a.aimAngle = 0;
  b.x = 1120; b.y = 660;
  assert.equal(lineOfSight(a.x, a.y, b.x, b.y, sim.platforms), false);
  sim._fireHitscan(a, { range: 900, spread: 0, damage: 100 });
  assert.equal(b.health, 100);
});

test('tunnels validate occupancy and do not immediately loop', () => {
  const { sim, a, b } = match();
  a.x = 110; a.y = 660; a.input.down = true;
  b.x = 2440; b.y = 650;
  sim._stepTunnels();
  assert.equal(a.x, 110);
  b.x = 1800;
  sim._stepTunnels();
  assert.equal(a.x, 2440);
  sim._stepTunnels();
  assert.equal(a.x, 2440);
});

test('deathmatch ends at 25 eliminations or after five minutes', () => {
  const first = match();
  first.a.wins = 25;
  first.sim.step();
  assert.equal(first.sim.phase, 'match_over');
  assert.equal(first.sim.matchWinnerId, first.a.id);
  const second = match();
  second.b.wins = 3;
  second.sim.roundElapsedTicks = 300 * 60 - 1;
  second.sim.step();
  assert.equal(second.sim.phase, 'match_over');
  assert.equal(second.sim.matchWinnerId, second.b.id);
});

test('democratic voting does not freeze the industrial match', () => {
  const { sim, a } = match();
  sim.voteCooldownUntilTick = 0;
  assert.equal(sim.callVote(a.id).ok, true);
  const before = sim.roundElapsedTicks;
  sim.step();
  assert.equal(sim.phase, 'playing');
  assert.equal(sim.roundElapsedTicks, before + 1);
});

test('authoritative shot creates a visible network tracer that stops at cover', () => {
  const { sim, a, b } = match();
  a.x = 940; a.y = 660; a.aimAngle = 0;
  b.x = 1120; b.y = 660;
  sim.visualEvents = [];
  sim._fireHitscan(a, { ...WEAPONS.pistola, spread: 0 });
  const trace = sim.visualEvents.find((event) => event.type === 'tracer');
  assert.ok(trace);
  assert.equal(trace.x2, 1000);
  assert.equal(trace.impact, true);
  assert.equal(b.health, 100);

  const packets = [];
  new HostNetcode(sim, { broadcast: (packet) => packets.push(packet) }).broadcastTickUpdates();
  const fx = packets.find((packet) => packet.t === 'fx');
  assert.deepEqual(fx.vfx.find((event) => event.type === 'tracer'), trace);
  const renderer = new ArenaRenderer({ getContext: () => ({}) });
  renderer.ingestVisualEvents(fx.vfx);
  assert.equal(renderer.tracerEffects.length, 1);
  assert.equal(renderer.tracerEffects[0].x2, 1000);
});

test('lost shot effects are repeated briefly without drawing the same tracer twice', () => {
  const { sim, a } = match();
  a.x = 1100; a.y = 650; a.aimAngle = 0;
  sim.visualEvents = [];
  sim.soundEvents = [];
  sim._fireHitscan(a, { ...WEAPONS.pistola, spread: 0 });
  const packets = [];
  const host = new HostNetcode(sim, { broadcast: (packet) => packets.push(packet) });
  host.broadcastTickUpdates(); // Assume this first packet is lost.
  sim.tick++;
  sim.visualEvents = [];
  sim.soundEvents = [];
  host.broadcastTickUpdates();
  const resent = packets.filter((packet) => packet.t === 'fx').at(-1);
  assert.equal(resent.vfx.filter((event) => event.type === 'tracer').length, 1);
  const renderer = new ArenaRenderer({ getContext: () => ({}) });
  renderer.ingestVisualEvents(resent.vfx);
  renderer.ingestVisualEvents(resent.vfx);
  assert.equal(renderer.tracerEffects.length, 1);
  sim.tick += 4;
  const before = packets.length;
  host.broadcastTickUpdates();
  assert.equal(packets.slice(before).some((packet) => packet.t === 'fx'), false);
});

test('chainsaw damages only nearby unprotected opponents in front and respects cover', () => {
  const { sim, a, b } = match();
  a.x = 1100; a.y = 660; a.aimAngle = 0;
  b.x = 1160; b.y = 660;
  a.weaponId = 'serra'; a.ammo = WEAPONS.serra.ammo;
  sim._fireWeapon(a, WEAPONS.serra);
  assert.equal(b.health, 100 - WEAPONS.serra.damage);
  assert.equal(a.ammo, WEAPONS.serra.ammo - 1);
  assert.ok(sim.visualEvents.some((event) => event.type === 'saw'));
  b.health = 100; b.x = 1040;
  sim._fireWeapon(a, WEAPONS.serra);
  assert.equal(b.health, 100);
  a.x = 970; b.x = 1030; a.aimAngle = 0;
  sim._fireWeapon(a, WEAPONS.serra);
  assert.equal(b.health, 100);
});

test('industrial exits, spawn points and equipment locations are outside solid geometry', () => {
  const { sim } = match();
  const free = (point, hw = 14, hh = 23) => !sim.platforms.some((p) => p.active && !p.passable &&
    point.x + hw > p.x && point.x - hw < p.x + p.w && point.y + hh > p.y && point.y - hh < p.y + p.h);
  assert.equal(sim.mapCfg.width, 3360);
  for (const point of sim.mapCfg.spawns) assert.ok(free(point), `spawn blocked: ${JSON.stringify(point)}`);
  for (const tunnel of sim.mapCfg.tunnels) {
    for (const exit of tunnel.exits) assert.ok(free(exit), `exit blocked: ${JSON.stringify(exit)}`);
  }
  for (const point of sim.mapCfg.pickupSpawns) assert.ok(free(point, 16, 16), `pickup blocked: ${JSON.stringify(point)}`);
  assert.equal(sim.pickups.length, sim.mapCfg.pickupSpawns.length);
});

test('inflation creates synchronized solid walls, pushes inward and removes them on expiry', () => {
  const { sim, a } = match();
  const ev = sim.activateEvent('inflacao_imobiliaria', 120);
  assert.ok(ev);
  let walls = sim.platforms.filter((platform) => platform.isBarrier);
  assert.equal(walls.length, 2);
  assert.equal(sim.getSnapshot().platforms.filter((platform) => platform.isBarrier).length, 2);
  for (let i = 0; i < 60; i++) sim.step();
  walls = sim.platforms.filter((platform) => platform.isBarrier);
  const left = walls.find((wall) => wall.id.endsWith('left'));
  const right = walls.find((wall) => wall.id.endsWith('right'));
  assert.ok(left.x + left.w > sim.mapCfg.bounds.left);
  assert.ok(right.x < sim.mapCfg.bounds.right);
  assert.equal(lineOfSight(left.x + left.w - 10, 500, left.x + left.w + 10, 500, walls), false);

  a.x = left.x + left.w - 40;
  a.y = 650;
  a.vx = -1000;
  sim.step();
  assert.ok(a.alive);
  assert.ok(a.x - 14 >= sim.mapCfg.bounds.left + sim.hazards.eventShrink - 0.01);
  for (let i = 0; i < 60; i++) sim.step();
  assert.equal(sim.platforms.some((platform) => platform.isBarrier), false);
  assert.equal(sim.getSnapshot().hazards.eventShrink, 0);
});

test('inflation does not put a pushed player inside nearby industrial cover', () => {
  const { sim, a } = match();
  sim.activateEvent('inflacao_imobiliaria');
  sim.hazards.eventShrink = 365;
  sim.syncInflationBarriers();
  a.x = 300;
  a.y = 670;
  sim._containInflationPlayer(a);
  const collides = sim.platforms.some((p) => p.active && !p.passable && !p.isBarrier &&
    a.x + 14 > p.x && a.x - 14 < p.x + p.w && a.y + 23 > p.y && a.y - 23 < p.y + p.h);
  assert.equal(collides, false);
  assert.ok(a.x - 14 >= sim.mapCfg.bounds.left + sim.hazards.eventShrink);
});

test('new maps (piramides, metropole, coliseu, vulcao) have clear spawns, exits and pickups', () => {
  for (const mapId of ['piramides', 'metropole', 'coliseu', 'vulcao']) {
    assert.ok(MAPS[mapId], `map ${mapId} should exist`);
    const sim = new GameSimulation({ mapId, seed: 42, skipRuleVote: true, trainingMode: true });
    sim.addPlayer({ id: 'a', name: 'A' });
    sim.startMatch();
    const free = (point, hw = 14, hh = 23) => !sim.platforms.some((p) => p.active && !p.passable &&
      point.x + hw > p.x && point.x - hw < p.x + p.w && point.y + hh > p.y && point.y - hh < p.y + p.h);
    for (const point of sim.mapCfg.spawns) {
      assert.ok(free(point), `${mapId} spawn blocked: ${JSON.stringify(point)}`);
    }
    for (const tunnel of sim.mapCfg.tunnels || []) {
      for (const exit of tunnel.exits) {
        assert.ok(free(exit), `${mapId} tunnel exit blocked: ${JSON.stringify(exit)}`);
      }
    }
    for (const point of sim.mapCfg.pickupSpawns || []) {
      assert.ok(free(point, 16, 16), `${mapId} pickup blocked: ${JSON.stringify(point)}`);
      assert.ok(WEAPONS[point.weaponId], `${mapId} pickup references unknown weapon ${point.weaponId}`);
    }
  }
});

test('curated arsenal removes weak gimmick weapons and no event/rule shrinks players', () => {
  for (const removed of ['soprador', 'gravitacional', 'troca', 'mina']) {
    assert.equal(WEAPONS[removed], undefined);
    assert.equal(SPAWNABLE_WEAPON_IDS.includes(removed), false);
  }
  assert.ok(WEAPONS.sniper && WEAPONS.escopeta && WEAPONS.foguetes && WEAPONS.gancho);

  for (const rule of ROUND_RULE_LIST) {
    const mods = rule.getModifiers ? rule.getModifiers() : {};
    assert.ok((mods.scaleMult ?? 1) >= 1, `Rule ${rule.id} should not shrink characters`);
  }
  for (const ev of EVENT_LIST) {
    const mods = ev.getModifiers ? ev.getModifiers({ state: {}, startTick: 0, endTick: 60 }, { tick: 10 }) : {};
    assert.ok((mods.scaleMult ?? 1) >= 1, `Event ${ev.id} should not shrink characters`);
  }
});

test('hitscan damage decreases with distance (damage falloff)', () => {
  for (const id of ['pistola', 'submetralhadora', 'rifle', 'metralhadora', 'sniper']) {
    const def = WEAPONS[id];
    const closeDmg = computeShotDamage(def, 80);
    const midDmg = computeShotDamage(def, def.range * 0.55);
    const farDmg = computeShotDamage(def, def.range);
    assert.equal(closeDmg, def.damage, `${id} should deal full damage at close range`);
    assert.ok(midDmg < closeDmg, `${id} should deal less damage at mid range`);
    assert.ok(farDmg < midDmg, `${id} should deal even less damage at max range`);
  }

  // Verify in actual deathmatch simulation on open sightline
  const { sim, a, b } = match();
  a.x = 1100; a.y = 650; a.aimAngle = 0;
  b.x = 1200; b.y = 650; b.health = 100;
  sim._fireHitscan(a, { ...WEAPONS.rifle, spread: 0 });
  const closeLoss = 100 - b.health;

  a.x = 1100; a.y = 410; a.aimAngle = 0;
  b.x = 1850; b.y = 410; b.health = 100;
  sim._fireHitscan(a, { ...WEAPONS.rifle, spread: 0 });
  const farLoss = 100 - b.health;
  assert.ok(farLoss > 0 && farLoss < closeLoss, `far damage (${farLoss}) should be lower than close damage (${closeLoss})`);
});
