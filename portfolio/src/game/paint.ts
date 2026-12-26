import {
  type Storm,
  type Point,
  angle,
  dist,
  offset,
  ships,
  tau,
} from "./storm";

type Pen = CanvasRenderingContext2D;
export function jet(
  c: Pen,
  id: number,
  x: number,
  y: number,
  a: number,
  size: number,
  t: number,
) {
  const tint = ships[id].color;
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(size, size);
  function part(d: string, color: string, stroke = false) {
    const path = new Path2D(d);
    c.fillStyle = color;
    c.fill(path);
    if (stroke) {
      c.strokeStyle = "#081528";
      c.lineWidth = 1.2;
      c.stroke(path);
    }
  }
  const wing = [
    "M22 0L-17 -19 -11 -5 -16 0 -11 5 -17 19Z",
    "M19 0L4 -8 10 -13 -11 -19 -17 -15 -14 -5 -18 0 -14 5 -17 15 -11 19 10 13 4 8Z",
    "M24 0L-11 -8 -20 -18 2 -15 -8 -20 -24 -19 -14 -3 -14 3 -24 19 -8 20 2 15 -20 18 -11 8Z",
    "M26 0L8 -6 -17 -21 -11 -8 -19 -11 -14 0 -19 11 -11 8 -17 21 8 6Z",
  ][id];
  part("M-9 -4L-" + (32 + 5 * Math.sin(t * 21)) + " 0 -9 4Z", tint);
  part("M-12 -2L-23 0 -12 2Z", "#fffadb");
  part(wing, "#fcf1da", true);
  part("M-10 -5L-17 -16 9 -3 19 0 9 3 -17 16 -10 5Z", tint);
  part("M-11 0L-18 13 17 0Z", "#17295188");
  part("M-15 -4L4 -5 22 0 4 5 -15 4 -10 0Z", "#31516b", true);
  part("M-4 -3L4 -3 13 0 4 3 -4 3Z", "#96edfa");
  part("M-4 0L13 0 4 3 -4 3Z", "#3589b6");
  part("M-16 -1L-3 0 -16 1Z", tint);
  c.restore();
}

const skies = [
  ["#0e2143", "#156877"],
  ["#152454", "#30559a"],
  ["#281948", "#a23e44"],
  ["#161941", "#66419b"],
  ["#061c34", "#09766b"],
  ["#18162c", "#83295a"],
];
function mod(x: number, d: number) {
  return ((x % d) + d) % d;
}
// Bake the orbital artwork once per sector, then scroll it behind the arena.
function orbitalSky(stage: number) {
  const layer = document.createElement("canvas");
  layer.width = 1200;
  layer.height = 900;
  const c = layer.getContext("2d")!;
  const tint = [
    "#69dfff",
    "#91afff",
    "#ff9865",
    "#d09aff",
    "#62ffcd",
    "#ff80ae",
  ][(stage - 1) % 6];
  c.translate(600, 450);
  c.scale(2, 2);
  c.rotate(stage % 2 ? -0.35 : 0.39);
  const glow = c.createRadialGradient(0, 0, 110, 0, 0, 218);
  glow.addColorStop(0, tint + "95");
  glow.addColorStop(1, tint + "00");
  c.fillStyle = glow;
  c.fillRect(-220, -220, 440, 440);
  function rings(start: number) {
    for (let j = 0; j < 43; j++) {
      c.beginPath();
      c.ellipse(0, 0, 178 + 2 * j, 37 + j * 0.52, 0, start, start + Math.PI);
      c.strokeStyle =
        tint + (j % 9 === 0 ? "99" : j > 26 && j < 32 ? "08" : "44");
      c.lineWidth = j % 9 === 0 ? 1.5 : 0.8;
      c.stroke();
    }
  }
  rings(Math.PI);
  c.save();
  c.beginPath();
  c.arc(0, 0, 130, 0, tau);
  c.clip();
  c.fillStyle = tint;
  c.fillRect(-130, -130, 260, 260);
  for (let j = -145; j < 160; j += 3) {
    c.beginPath();
    c.ellipse(0, j, 132, 24, 0, 0, Math.PI);
    c.strokeStyle = j % 7 === 0 ? "#ffffee44" : "#05133235";
    c.lineWidth = 2 + 2 * Math.sin(j * stage);
    c.stroke();
  }
  const shade = c.createRadialGradient(46, 56, 20, 0, 0, 131);
  shade.addColorStop(0, "#030a1aff");
  shade.addColorStop(0.7, "#071631e8");
  shade.addColorStop(0.97, "#10194140");
  shade.addColorStop(1, "#fffceeaa");
  c.fillStyle = shade;
  c.fillRect(-132, -132, 264, 264);
  c.restore();
  rings(0);
  return layer;
}
export function view(canvas: HTMLCanvasElement, world: Storm, id: number) {
  const c = canvas.getContext("2d")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0,
    h = 0,
    scale = 1;
  let planet: HTMLCanvasElement | undefined;
  let sector = 0;
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2),
      rect = canvas.getBoundingClientRect();
    scale = Math.min(rect.width, rect.height) / 540;
    if (!scale) return;
    w = rect.width / scale;
    h = rect.height / scale;
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    c.setTransform(ratio * scale, 0, 0, ratio * scale, 0, 0);
    draw();
  }
  function line(a: Point, b: Point, color: string, width = 2) {
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function circle(
    x: number,
    y: number,
    r: number,
    color: string,
    width = 0,
    portion = 1,
  ) {
    c.beginPath();
    c.arc(x, y, r, -Math.PI / 2, tau * portion - Math.PI / 2);
    if (width) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  function label(x: number, y: number, value: string, color: string) {
    c.font = "bold " + Math.max(13, 11 / scale) + "px monospace";
    c.textAlign = "center";
    c.strokeStyle = "#07182d";
    c.lineWidth = 4;
    c.strokeText(value, x, y);
    c.fillStyle = color;
    c.fillText(value, x, y);
  }
  function draw() {
    if (!scale) return;
    const p = world.player,
      t = world.time,
      relay = world.relay,
      boss = world.boss;
    const colors = skies[(world.stage - 1) % 6];
    const bg = c.createRadialGradient(
      w * 0.64,
      0,
      0,
      w * 0.52,
      h * 0.2,
      Math.max(w, h) * 0.86,
    );
    bg.addColorStop(0, colors[1]);
    bg.addColorStop(1, colors[0]);
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // A drifting star field and a fixed navigation grid give different depth cues.
    for (let i = 1; i < 170; i++) {
      const f = reduce ? 0 : ((i % 5) + 1) * 0.06;
      c.fillStyle = i % 6 ? "#efeffc55" : "#fdf1decc";
      c.fillRect(
        mod(i * 231.47 - p.x * f, w),
        mod(i * i * 4.2 - p.y * f, h),
        (i % 3) + 1,
        1.6,
      );
    }
    c.save();
    if (!planet || sector !== world.stage) {
      sector = world.stage;
      planet = orbitalSky(sector);
    }
    const drift = reduce ? 0 : 1;
    c.globalAlpha = 0.72;
    c.drawImage(
      planet,
      w * (sector % 2 ? 0.21 : 0.79) - 300 - 65 * drift * Math.sin(p.x / 800),
      h * 0.36 - 225 - 55 * drift * Math.sin(p.y / 800),
      600,
      450,
    );
    c.restore();
    c.save();
    c.translate(w / 2 - p.x, h / 2 - p.y);
    for (let i = Math.floor((p.x - w / 2) / 80); i * 80 < p.x + w / 2; i++)
      line(
        { x: i * 80, y: p.y - h / 2 },
        { x: i * 80, y: p.y + h / 2 },
        "#a9e6ff12",
        1,
      );
    for (let i = Math.floor((p.y - h / 2) / 80); i * 80 < p.y + h / 2; i++)
      line(
        { x: p.x - w / 2, y: i * 80 },
        { x: p.x + w / 2, y: i * 80 },
        "#a9e6ff12",
        1,
      );
    if (!boss) {
      const range = dist(p, relay),
        bearing = angle(p, relay);
      if (range > 100) {
        c.setLineDash([4, 11]);
        line(offset(p, bearing, 44), relay, "#94ffdc99", 2);
        c.setLineDash([]);
      }
      c.save();
      c.translate(relay.x, relay.y);
      c.rotate(reduce ? 0 : t * 0.54);
      c.strokeStyle = "#72ffe7";
      c.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        c.rotate(tau / 4);
        c.beginPath();
        c.arc(0, 0, 105, 0, 0.9);
        c.stroke();
        circle(105, 0, 4, "#edfffc");
        c.beginPath();
        c.moveTo(24, 0);
        c.lineTo(43, 0);
        c.lineTo(57, 14);
        c.lineTo(72, 14);
        c.strokeStyle = "#94ffdf60";
        c.stroke();
        c.strokeStyle = "#72ffe7";
        circle(72, 14, 3, "#afffe7");
      }
      c.restore();
      circle(relay.x, relay.y, 85, "#49ffd622");
      circle(relay.x, relay.y, 85, "#81ffe888", 3);
      circle(relay.x, relay.y, 85, "#a3ffcf", 8, world.charge);
      for (let i = 0; i < 12; i++) {
        const a = (i * tau) / 12 + (reduce ? 0 : t * 0.25);
        line(offset(relay, a, 94), offset(relay, a, 100), "#7bedd9", 3);
      }
      circle(relay.x, relay.y, 24, "#102841");
      circle(relay.x, relay.y, 14, "#7dffe2", 3);
      circle(relay.x, relay.y, 5, "#ceffef");
      label(
        relay.x,
        relay.y - 42,
        range < 85 ? "LINK " + Math.round(world.charge * 100) + "%" : "RELAY",
        "#b3ffe7",
      );
    }
    for (const zone of world.strikes) {
      const r = zone.radius;
      circle(zone.x, zone.y, r, "#fb254041");
      circle(zone.x, zone.y, r, "#ff8294", 2);
      circle(zone.x, zone.y, r * Math.min(1, zone.delay / 1.15), "#ff4668", 4);
      label(zone.x, zone.y - r - 8, "DODGE", "#ffe7dc");
    }
    for (const d of world.drops) {
      const color = d.repair ? "#75ffc3" : "#ffe485";
      circle(d.x, d.y, 14, color + "33");
      circle(d.x, d.y, 8, "#102344");
      circle(d.x, d.y, 8, color, 2);
      if (d.repair) {
        line(offset(d, 0, 5), offset(d, Math.PI, 5), color, 3);
        line(offset(d, tau / 4, 5), offset(d, -tau / 4, 5), color, 3);
      } else circle(d.x, d.y, 4, color);
    }
    for (const e of world.enemies) {
      const tint =
        e.flash > 0
          ? "#fff"
          : {
              scout: "#ff754e",
              hunter: "#ff4b86",
              ram: "#ffb242",
              gunner: "#fc73da",
              titan: "#ff4974",
            }[e.kind];
      if (e.kind === "ram" && e.timer < 0.68 && e.timer > 0) {
        c.setLineDash([10, 6]);
        line(e, offset(e, e.angle, 240), "#ffc567", 3);
        c.setLineDash([]);
      }
      c.save();
      c.translate(e.x, e.y);
      c.rotate(e.angle);
      const r = e.radius;
      if (e.kind === "titan") {
        c.save();
        c.rotate(reduce ? 0 : -t);
        for (let i = 0; i < 6; i++) {
          c.rotate(tau / 6);
          c.fillStyle = "#301438";
          c.strokeStyle = tint;
          c.lineWidth = 2;
          const plate = new Path2D("M35 -18 L49 -22 57 -12 54 9 44 17 34 16Z");
          c.fill(plate);
          c.stroke(plate);
          circle(48, 0, 4, "#fff1cd");
        }
        c.restore();
      }
      if (e.kind === "titan" || e.kind === "gunner") {
        circle(0, 0, r, "#211936");
        circle(0, 0, r, tint, 3);
        for (let k = 0; k < (e.kind === "titan" ? 8 : 4); k++) {
          c.rotate(e.kind === "titan" ? tau / 8 : tau / 4);
          c.fillStyle = tint;
          c.fillRect(r * 0.68, -r * 0.16, r * 0.52, r * 0.32);
          c.fillStyle = "#391636";
          c.fillRect(r * 0.68, -r * 0.07, r * 0.32, r * 0.14);
        }
        circle(0, 0, r * 0.53, tint, 2);
        circle(0, 0, r * (0.22 + 0.09 * Math.cos(t * 7)), tint);
      } else {
        c.scale(r / 15, r / 15);
        c.fillStyle = "#21162e";
        c.strokeStyle = tint;
        c.lineWidth = 2.4;
        const shape = new Path2D(
          e.kind === "ram"
            ? "M16 -7L6 -15 -15 -12 -9 0 -15 12 6 15 16 7 6 0Z"
            : e.kind === "hunter"
              ? "M17 0L-13 -15 -5 0 -13 15Z"
              : "M14 0L-6 -13 -13 0 -6 13Z",
        );
        c.fill(shape);
        c.stroke(shape);
        circle(1, 0, 4.5, tint);
      }
      c.restore();
    }
    for (const s of world.shots) {
      if (s.hostile) {
        circle(s.x, s.y, 11, "#ff537344");
        circle(s.x, s.y, 6, "#ff4365");
        circle(s.x, s.y, 3, "#fff7d3");
      } else
        line(s, { x: s.x - s.vx * 0.024, y: s.y - s.vy * 0.024 }, "#a8faff", 3);
    }
    if (!reduce)
      for (const spark of world.sparks) {
        c.globalAlpha = Math.min(1, spark.life * 3);
        circle(spark.x, spark.y, 3, spark.color);
      }
    c.globalAlpha = 1;
    if (world.wave) {
      const wave = world.wave;
      circle(wave.x, wave.y, wave.age * 560, "#86ffef", 4);
      circle(wave.x, wave.y, wave.age * 560, "#9afffa1c");
    }
    if (world.grace > 0 || world.shield) {
      circle(p.x, p.y, 29, "#6affda25");
      circle(p.x, p.y, 29, world.grace > 0 ? "#ffdbaf" : "#77fbee", 2);
    }
    for (let i = 0; i < world.wingmen; i++) {
      const o = world.wing(i);
      circle(o.x, o.y, 7, "#c1a7ff");
      circle(o.x, o.y, 4, "#122442");
    }
    if (!reduce && Math.hypot(p.vx, p.vy) > 60) {
      for (const side of [-1, 1]) {
        const wing = offset(p, p.angle + side * 2.34, 19);
        line(
          wing,
          { x: wing.x - p.vx * 0.25, y: wing.y - p.vy * 0.25 },
          ships[id].color + "66",
          3,
        );
      }
    }
    jet(c, id, p.x, p.y, p.angle, 1, reduce ? 0 : t);
    if (world.damageTime > 0) {
      circle(p.x, p.y, 39, "#ff6a60", 3);
      if (!reduce) {
        c.strokeStyle = "rgba(255,84,83," + world.damageTime * 2 + ")";
        c.lineWidth = 24;
        c.strokeRect(p.x - w / 2, p.y - h / 2, w, h);
      }
    }
    const goal = boss || relay;
    const dx = goal.x - p.x,
      dy = goal.y - p.y;
    const factor = Math.max(
      Math.abs(dx) / (w / 2 - 64),
      Math.abs(dy) / (h / 2 - 70),
    );
    if (factor > 1) {
      const x = p.x + dx / factor,
        y = p.y + dy / factor,
        a = angle(p, goal);
      c.save();
      c.translate(x, y);
      c.rotate(a);
      circle(0, 0, 22, "#071830ce");
      c.fillStyle = boss ? "#ff7590" : "#9affdc";
      c.fill(new Path2D("M14 0L-10 -12 -5 0 -10 12Z"));
      c.restore();
      label(
        x,
        y + 39,
        boss ? "BOSS" : Math.round(dist(p, relay)) + " m",
        "#fff2ce",
      );
    }
    c.restore();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return { draw, dispose: () => observer.disconnect() };
}
