export type Point = { x: number; y: number };
type Body = Point & { vx: number; vy: number };
type Kind = "scout" | "hunter" | "gunner" | "ram" | "titan";
type Enemy = Body & {
  kind: Kind;
  hp: number;
  max: number;
  radius: number;
  timer: number;
  angle: number;
  flash: number;
};
type Shot = Body & { life: number; hostile: boolean; damage: number };
type Loot = Point & { life: number; repair: boolean };
type Particle = Body & { life: number; color: string };
export const ships = [
  {
    name: "Kestrel",
    color: "#ff9254",
    hp: 100,
    speed: 225,
    rate: 0.21,
    description: "Fast interceptor · Twin cannons",
  },
  {
    name: "Atlas",
    color: "#6fe5ff",
    hp: 155,
    speed: 170,
    rate: 0.24,
    description: "Heavy armor · Short pulse cooldown",
  },
  {
    name: "Vesper",
    color: "#d2abff",
    hp: 85,
    speed: 203,
    rate: 0.19,
    description: "Drone carrier · Two wingmen",
  },
  {
    name: "Lynx",
    color: "#9affcf",
    hp: 90,
    speed: 210,
    rate: 0.16,
    description: "Seeker jet · Homing rounds",
  },
];
export const regions = [
  "Sunward Pass",
  "Frost Hollow",
  "Cinder Peak",
  "Ion Fields",
  "Polar Rift",
  "Nightfall",
];
export const upgrades = {
  salvo: ["Split shot", "Fire another bolt in every volley."],
  power: ["Overcharge", "Add 5 damage to every bolt."],
  rate: ["Rapid fire", "Reduce weapon cooldown by 16%."],
  wing: ["Wingman", "Deploy an orbiting combat drone."],
  hull: ["Hull plating", "Add 25 max hull and restore 35 HP."],
  pulse: ["Flux coil", "Cut pulse cooldown by 20% and boost its damage."],
  leech: ["Salvage", "Repair 1 HP every third kill."],
  magnet: [
    "Tractor beam",
    "Pull drops from further away and increase flight speed.",
  ],
  shield: ["Deflector", "Block one hit every 16 seconds."],
};
export type Mod = keyof typeof upgrades;
const caps: Record<Mod, number> = {
  salvo: 3,
  power: 8,
  rate: 5,
  wing: 4,
  hull: 5,
  pulse: 4,
  leech: 2,
  magnet: 3,
  shield: 1,
};
export type Phase = "flying" | "upgrade" | "lost" | "won";
export type Cue = "kill" | "hit" | "loot" | "pulse" | "clear" | "boss";
export const tau = 2 * Math.PI;
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
export const angle = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x);
export function offset(p: Point, a: number, r: number) {
  return { x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r };
}
function advance(p: Body, dt: number) {
  p.x += p.vx * dt;
  p.y += p.vy * dt;
}
function aim(p: Body, a: number, speed: number) {
  p.vx = Math.cos(a) * speed;
  p.vy = Math.sin(a) * speed;
}

export class Storm {
  ship: (typeof ships)[number];
  player = { x: 0, y: 0, vx: 0, vy: 0, angle: -Math.PI / 2 };
  relay = { x: 80, y: -200 };
  time = 0;
  hp: number;
  maxHP: number;
  points = 0;
  kills = 0;
  stage = 1;
  secured = 0;
  charge = 0;
  chain = 0;
  chainTime = 0;
  grace = 0;
  damageTime = 0;
  cooldown = 0;
  wave: (Point & { age: number; hit: Set<Enemy> }) | null = null;
  enemies: Enemy[] = [];
  shots: Shot[] = [];
  drops: Loot[] = [];
  sparks: Particle[] = [];
  phase: Phase = "flying";
  choices: Mod[] = [];
  mods: Partial<Record<Mod, number>> = {};
  barrier = 0;
  strikes: (Point & { delay: number; radius: number })[] = [];
  countdown = 6;
  spawn = 1;
  fire = 0;
  wingFire = 0;
  private seed: number;
  private sound: (cue: Cue) => void;
  setSound(callback: (cue: Cue) => void) {
    this.sound = callback;
  }
  constructor(
    publicModel: number,
    seed: number,
    sound: (cue: Cue) => void = () => {},
  ) {
    this.ship = ships[publicModel];
    this.hp = this.maxHP = this.ship.hp;
    this.seed = seed;
    this.sound = sound;
    for (let i = 0; i < 4; i++)
      this.add("scout", offset(this.player, (i * tau) / 4 + 0.4, 220 + i * 32));
  }
  private random() {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  level(key: Mod) {
    return this.mods[key] ?? 0;
  }
  get pulseTime() {
    return (this.ship === ships[1] ? 4.2 : 6) * 0.8 ** this.level("pulse");
  }
  get shield() {
    return this.level("shield") > 0 && this.barrier <= 0;
  }
  get boss() {
    return this.enemies.find((e) => e.kind === "titan" && e.hp > 0);
  }
  get wingmen() {
    return this.level("wing") + (this.ship === ships[2] ? 2 : 0);
  }
  wing(i: number) {
    return offset(this.player, this.time * 2.3 + (tau * i) / this.wingmen, 42);
  }
  get progress() {
    return this.stage % 3 === 0 ? 2 : 3;
  }
  private add(kind: Kind, point: Point) {
    const size = { scout: 12, hunter: 14, gunner: 17, ram: 19, titan: 44 }[
      kind
    ];
    const hp = Math.ceil(
      { scout: 17, hunter: 25, gunner: 43, ram: 64, titan: 1430 }[kind] *
        (1 + 0.22 * (this.stage - 1)) *
        (kind === "titan" ? this.stage / 3 : 1),
    );
    this.enemies.push({
      ...point,
      kind,
      hp,
      max: hp,
      radius: size,
      vx: 0,
      vy: 0,
      angle: angle(point, this.player),
      timer: 1.3 + this.random(),
      flash: 0,
    });
  }
  private particles(p: Point, color: string, count: number) {
    for (let i = 0; i < count && this.sparks.length < 180; i++) {
      const a = (tau * i) / count,
        s = 40 + ((i * 73) % 133);
      this.sparks.push({
        ...p,
        color,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.23 + (i % 6) * 0.055,
      });
    }
  }
  private bolt(
    p: Point,
    a: number,
    hostile: boolean,
    speed: number,
    damage: number,
  ) {
    this.shots.push({
      x: p.x,
      y: p.y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      life: hostile ? 3.3 : 0.87,
      hostile,
      damage,
    });
  }
  private damage(enemy: Enemy, value: number) {
    if (enemy.hp <= 0) return;
    enemy.hp -= value;
    enemy.flash = 0.07;
    if (enemy.hp > 0) return;
    this.kills++;
    this.chain = Math.min(20, this.chain + 1);
    this.chainTime = 2.8;
    this.points += (enemy.kind === "titan" ? 2000 : 60) + this.chain * 10;
    if (this.hp > 0)
      this.hp = Math.min(
        this.maxHP,
        this.hp + (this.kills % 3 === 0 ? this.level("leech") : 0),
      );
    this.sound("kill");
    this.particles(enemy, "#ffc569", 18);
    this.drops.push({
      x: enemy.x,
      y: enemy.y,
      life: 11,
      repair: this.kills % 12 === 0,
    });
  }
  pulse() {
    if (this.phase !== "flying" || this.cooldown > 0) return;
    this.wave = { x: this.player.x, y: this.player.y, age: 0, hit: new Set() };
    this.cooldown = this.pulseTime;
    this.grace = Math.max(this.grace, 0.62);
    this.sound("pulse");
  }
  private hit(value: number) {
    if (this.grace > 0 || !this.hp) return;
    if (this.shield) this.barrier = 16;
    else {
      this.hp = Math.max(0, this.hp - value);
      this.chain = 0;
      this.damageTime = 0.32;
      this.sound("hit");
    }
    this.grace = 0.78;
    this.particles(this.player, "#ff6e70", 12);
    if (!this.hp) this.phase = "lost";
  }
  private offer() {
    this.phase = "upgrade";
    this.sound("clear");
    this.choices = [];
    const pool = (Object.keys(upgrades) as Mod[]).filter(
      (key) => this.level(key) < caps[key],
    );
    while (pool.length && this.choices.length < 3)
      this.choices.push(
        pool.splice(Math.floor(this.random() * pool.length), 1)[0],
      );
    if (!this.choices.length) this.choices.push("hull");
  }
  install(key: Mod) {
    if (this.phase !== "upgrade" || !this.choices.includes(key)) return;
    this.mods[key] = this.level(key) + 1;
    if (key === "hull") {
      this.maxHP += 25;
      this.hp += 35;
    }
    this.hp = Math.min(this.maxHP, this.hp + 3);
    this.grace = 0.75;
    this.phase = "flying";
    if (this.secured === this.progress) {
      if (this.stage % 3 === 0) {
        this.enemies = [];
        this.shots = [];
        this.sound("boss");
        this.countdown = 2;
        this.strikes = [];
        this.add("titan", offset(this.player, -Math.PI / 2, 204));
      } else this.nextStage();
    } else this.nextRelay();
  }
  private nextRelay() {
    this.charge = 0;
    const a = this.random() * tau;
    this.relay = offset(this.player, a, 590 + this.random() * 300);
    for (let i = 0; i < 3; i++)
      this.add("scout", offset(this.relay, (i * tau) / 3, 132));
  }
  nextStage() {
    this.stage++;
    this.strikes = [];
    this.countdown = 3;
    this.secured = 0;
    this.phase = "flying";
    this.grace = 1.5;
    this.cooldown = 0;
    this.shots = [];
    this.enemies = [];
    this.hp = Math.min(this.maxHP, this.hp + 10);
    this.nextRelay();
  }
  step(dt: number, input: Point) {
    if (this.phase !== "flying") return;
    const p = this.player;
    this.time += dt;
    this.chainTime -= dt;
    if (this.chainTime <= 0) this.chain = 0;
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.damageTime -= dt;
    this.grace -= dt;
    this.barrier -= dt;
    const speed = this.ship.speed + this.level("magnet") * 20;
    const mag = Math.max(1, Math.hypot(input.x, input.y));
    p.vx += ((input.x / mag) * speed - p.vx) * dt * 10;
    p.vy += ((input.y / mag) * speed - p.vy) * dt * 10;
    advance(p, dt);
    const boss = this.boss;
    if (boss && dist(boss, p) > 400)
      Object.assign(boss, offset(p, angle(p, boss), 394));
    // Strikes lock onto a position, giving the pilot time to move or pulse.
    this.countdown -= dt;
    if (this.countdown <= 0) {
      this.countdown = boss ? 2.45 : Math.max(2.45, 5.7 - this.stage * 0.69);
      const radius = boss ? 78 : 62;
      this.strikes.push({ x: p.x, y: p.y, radius, delay: 1.15 });
      if (this.stage >= 4) {
        const bearing = this.random() * tau;
        for (const sign of [-1, 1])
          this.strikes.push({
            ...offset(p, bearing, sign * radius * 1.7),
            radius,
            delay: 1.45,
          });
      }
    }
    this.strikes = this.strikes.filter((zone) => {
      zone.delay -= dt;
      if (zone.delay > 0) return true;
      if (dist(p, zone) < zone.radius) this.hit(24);
      this.particles(zone, "#ff5d7a", 30);
      return false;
    });
    if (!this.hp) return;
    this.spawn -= dt;
    if (this.spawn <= 0) {
      const n = this.stage;
      this.spawn = boss ? 1.9 : Math.max(0.32, 0.97 - 0.095 * n);
      const a = this.random() * tau,
        r = this.random();
      const kind =
        n >= 2 && r < 0.18
          ? "ram"
          : r < 0.4
            ? "gunner"
            : r < 0.7
              ? "hunter"
              : "scout";
      this.add(kind, offset(p, a, 345));
      if (!boss && (n >= 4 || r > 0.74))
        this.add("scout", offset(p, a + 0.45, 350));
    }
    const nearest = this.enemies.reduce<Enemy | undefined>(
      (best, e) => (!best || dist(e, p) < dist(best, p) ? e : best),
      undefined,
    );
    this.fire -= dt;
    this.wingFire -= dt;
    if (nearest && dist(nearest, p) < 375) {
      p.angle = angle(p, nearest);
      if (this.fire <= 0) {
        const count = this.level("salvo") + (this.ship === ships[0] ? 2 : 1);
        for (let i = 0; i < count; i++) {
          const a = p.angle + (i - (count - 1) / 2) * 0.115;
          this.bolt(
            offset(p, a, 17),
            a,
            false,
            555,
            (this.ship === ships[0] ? 10 : 16) + 5 * this.level("power"),
          );
        }
        this.fire = this.ship.rate * 0.84 ** this.level("rate");
      }
      if (this.wingFire <= 0) {
        for (let i = 0; i < this.wingmen; i++) {
          const wing = this.wing(i);
          this.bolt(
            wing,
            angle(wing, nearest),
            false,
            480,
            13 + 3 * this.level("power"),
          );
        }
        this.wingFire = 0.38;
      }
    } else if (input.x || input.y) p.angle = Math.atan2(p.vy, p.vx);
    if (this.wave) {
      this.wave.age += dt;
      const radius = this.wave.age * 560;
      for (const e of this.enemies)
        if (dist(this.wave, e) <= radius && !this.wave.hit.has(e)) {
          this.wave.hit.add(e);
          this.damage(e, 56 + this.level("pulse") * 28);
          if (e.kind !== "titan")
            Object.assign(
              e,
              offset(this.wave, angle(this.wave, e), radius + 320),
            );
        }
      const center = this.wave;
      this.shots = this.shots.filter(
        (b) => !b.hostile || dist(center, b) > radius,
      );
      if (radius >= 275) this.wave = null;
    }
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const a = angle(e, p),
        d = dist(e, p);
      e.timer -= dt;
      e.flash -= dt;
      if (e.kind === "titan") {
        e.angle += dt * 0.8;
        aim(e, a + 0.55, d > 153 ? 87 : -44);
        if (e.timer <= 0) {
          const rage = e.hp < e.max * 0.5;
          const count = this.stage === 3 ? 10 : 14;
          for (let i = 0; i < count; i++)
            this.bolt(
              e,
              e.angle + (i * tau) / count,
              true,
              rage ? 132 : 106,
              15,
            );
          if (rage || this.stage >= 6) {
            for (const side of [-1, 0, 1])
              this.bolt(e, a + side * 0.23, true, 218, 16);
          }
          if (!rage && this.stage === 3) this.bolt(e, a, true, 196, 14);
          e.timer = rage ? 0.94 : 1.34;
        }
      } else if (e.kind === "ram" && e.timer < 0.68) {
        if (e.timer <= 0) {
          aim(e, e.angle, 354);
          if (e.timer < -0.64) e.timer = 1.9;
        } else aim(e, a, 0);
      } else {
        e.angle = a;
        if (e.kind === "gunner") {
          aim(e, a + 0.5, d > 190 ? 84 : -36);
          if (e.timer <= 0) {
            this.bolt(e, a, true, 165, 12);
            e.timer = 2.6;
          }
        } else
          aim(
            e,
            a + (e.kind === "hunter" ? Math.sin(e.timer * 5) * 0.62 : 0),
            (e.kind === "hunter" ? 125 : 74) + Math.min(55, this.stage * 5),
          );
      }
      advance(e, dt);
      if (dist(e, p) < e.radius + 11) {
        this.hit(e.kind === "ram" ? 22 : 14);
        if (e.kind !== "titan") Object.assign(e, offset(p, a + Math.PI, 108));
      }
    }
    for (const shot of this.shots) {
      if (
        !shot.hostile &&
        this.ship === ships[3] &&
        nearest &&
        nearest.hp > 0
      ) {
        const heading = Math.atan2(shot.vy, shot.vx);
        const turn = angle(shot, nearest) - heading;
        aim(shot, heading + Math.sin(turn) * dt * 10, 550);
      }
      advance(shot, dt);
      shot.life -= dt;
      if (shot.hostile) {
        if (dist(shot, p) < 15) {
          this.hit(shot.damage);
          shot.life = 0;
        }
      } else {
        const target = this.enemies.find(
          (e) => e.hp > 0 && dist(e, shot) < e.radius + 4,
        );
        if (target) {
          this.damage(target, shot.damage);
          shot.life = 0;
        }
      }
    }
    if (!this.hp) {
      this.hp = 0;
      return;
    }
    this.shots = this.shots.filter((b) => b.life > 0);
    this.enemies = this.enemies.filter((e) => e.hp > 0 && dist(e, p) < 1100);
    this.sparks = this.sparks.filter((s) => {
      advance(s, dt);
      return (s.life -= dt) > 0;
    });
    this.drops = this.drops.filter((d) => {
      d.life -= dt;
      const r = dist(p, d);
      if (r < 22) {
        if (d.repair) this.hp = Math.min(this.maxHP, this.hp + 10);
        else {
          this.points += 100;
          this.cooldown = Math.max(0, this.cooldown - 0.25);
        }
        this.sound("loot");
        return false;
      }
      if (r < 115 + this.level("magnet") * 60)
        Object.assign(d, offset(d, angle(d, p), Math.min(r, dt * 340)));
      return d.life > 0;
    });
    if (this.hp <= 0 || this.phase !== "flying") return;
    if (boss) {
      if (boss.hp <= 0) {
        this.sound("clear");
        this.points += 2500;
        this.enemies = [];
        this.shots = [];
        if (this.stage === 6) this.phase = "won";
        else this.nextStage();
      }
    } else if (dist(this.relay, p) < 85) {
      this.charge = Math.min(
        1,
        this.charge + dt / (3.6 + 0.23 * Math.min(10, this.stage)),
      );
      if (this.charge >= 1) {
        this.secured++;
        this.points += 600;
        this.offer();
      }
    }
  }
}
