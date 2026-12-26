export const routes = [
  {
    name: "Sunrise",
    interval: 1.65,
    radius: 0.112,
    sky: ["#83c4ed", "#ffedc8"],
    mountains: ["#91b6d3", "#47749e", "#1d446c", "#0b2646"],
    gates: [
      0.46, 0.31, 0.43, 0.64, 0.57, 0.35, 0.23, 0.4, 0.62, 0.7, 0.52, 0.34,
    ],
  },
  {
    name: "Sunset",
    interval: 1.35,
    radius: 0.094,
    sky: ["#6865aa", "#ffb57a"],
    mountains: ["#b37888", "#685185", "#393969", "#191e44"],
    gates: [0.4, 0.2, 0.44, 0.67, 0.5, 0.27, 0.54, 0.7, 0.43, 0.23, 0.52, 0.36],
  },
  {
    name: "Midnight",
    interval: 1.12,
    radius: 0.085,
    sky: ["#081536", "#297a99"],
    mountains: ["#305685", "#1e3d6d", "#142948", "#081733"],
    gates: [
      0.55, 0.26, 0.63, 0.39, 0.18, 0.53, 0.74, 0.43, 0.2, 0.6, 0.35, 0.66,
    ],
  },
];

export type Score = {
  points: number;
  hits: number;
  passed: number;
  streak: number;
};
export const zero: Score = { points: 0, hits: 0, passed: 0, streak: 0 };
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(n, max));
const noise = (n: number) => Math.sin(n * 83.2 + 5) * 0.5 + 0.5;

export function flight(
  canvas: HTMLCanvasElement,
  route: number,
  onScore: (s: Score) => void,
  finish: () => void,
) {
  const c = canvas.getContext("2d")!;
  const course = routes[route];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const score = { ...zero };
  let time = 0,
    y = 0.46,
    target = y,
    velocity = 0,
    width = 0,
    height = 0;
  let frame = 0,
    previous = 0,
    running = false;
  const keys = new Set<string>();
  const trail: number[] = [];
  let feedback = "",
    burstY = 0;
  const first = 2.6;
  const crossing = (i: number) => first + i * course.interval;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  function polygon(color: string, ...pts: number[]) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fill();
  }
  function circle(x: number, y: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  function scenery() {
    const sky = c.createLinearGradient(0, 0, 0, height * 0.76);
    sky.addColorStop(0, course.sky[0]);
    sky.addColorStop(1, course.sky[1]);
    c.fillStyle = sky;
    c.fillRect(0, 0, width, height);
    const t = reduced ? 0 : time;
    if (route === 2)
      for (let i = 0; i < 80; i++)
        circle(
          noise(i) * width,
          noise(i + 140) * height * 0.6,
          noise(i + 32) * 1.8,
          "#dcfaffbb",
        );
    const sunX = width * 0.73,
      sunY = height * 0.34,
      sun = Math.min(width, height) * 0.15;
    circle(sunX, sunY, sun * 1.2, "#fff0c02e");
    circle(sunX, sunY, sun, route === 2 ? "#edfcff" : "#ff763e");
    for (let i = 0; i < 10; i++) {
      const x =
        ((noise(i) * (width + 220) + width + 220 - ((t * 7) % (width + 220))) %
          (width + 220)) -
        110;
      const cy = (0.1 + noise(i + 9) * 0.48) * height;
      polygon("#fff7e53b", x - 90, cy, x + 5, cy - 5, x + 75, cy, x, cy + 2);
    }
    // Overlapping peaks scroll at different speeds. Their shape stays fixed in world space.
    for (let layer = 0; layer < 3; layer++) {
      const span = height * (0.67 - layer * 0.1),
        scroll = t * (14 + layer * 20);
      for (
        let i = Math.floor(scroll / span) - 1;
        i <= Math.ceil((width + scroll) / span) + 1;
        i++
      ) {
        const x = i * span - scroll;
        const peak =
          height * (0.31 + layer * 0.195 + noise(i + layer * 19) * 0.21);
        const base = height * (0.87 + layer * 0.1);
        const side = span * 1.13;
        polygon(
          course.mountains[layer],
          x - side,
          base,
          x - side * 0.58,
          peak + (base - peak) * 0.46,
          x - side * 0.45,
          peak + (base - peak) * 0.49,
          x,
          peak,
          x + side,
          base,
          x + side,
          height,
          x - side,
          height,
        );
        polygon(
          "#08184033",
          x,
          peak,
          x + side,
          base,
          x + side * 0.34,
          base,
          x + side * 0.06,
          peak + (base - peak) * 0.32,
        );
        if (layer < 2) {
          const cap = (base - peak) * 0.25;
          polygon(
            route === 2 ? "#92c7df" : "#fff3dc",
            x,
            peak,
            x + side * 0.25,
            peak + cap,
            x + side * 0.06,
            peak + cap * 0.6,
            x,
            peak + cap,
            x - side * 0.06,
            peak + cap * 0.5,
            x - side * 0.23,
            peak + cap,
          );
        }
      }
    }
    const drift = t * 110;
    for (
      let i = Math.floor(drift / 14) - 1;
      i < (width + drift) / 14 + 2;
      i++
    ) {
      const x = i * 14 - drift,
        base = height * (0.95 + 0.024 * Math.sin(i / 5)),
        h = height * (0.04 + noise(i) * 0.1);
      c.fillStyle = course.mountains[3];
      c.fillRect(x - 8, base, 17, height - base);
      for (let j = 0; j < 3; j++)
        polygon(
          course.mountains[3],
          x,
          base - h + j * h * 0.25,
          x - 9 - j * 3,
          base - h * 0.46 + j * h * 0.25,
          x + 9 + j * 3,
          base - h * 0.46 + j * h * 0.25,
        );
    }
  }
  function draw() {
    scenery();
    const px = width * 0.21,
      py = y * height,
      radius = course.radius * height;
    const speed = (width * 0.32) / course.interval;
    for (let i = score.passed; i < course.gates.length; i++) {
      const x = px + (crossing(i) - time) * speed,
        cy = course.gates[i] * height;
      if (x > width + radius) break;
      c.beginPath();
      c.ellipse(x, cy, radius * 0.48, radius, 0, 0, Math.PI * 2);
      c.strokeStyle = "#132846";
      c.lineWidth = 9;
      c.stroke();
      c.strokeStyle = i === score.passed ? "#ff8539" : "#ffefb7";
      c.lineWidth = 5;
      c.stroke();
      circle(x, cy, 3, "#10294e");
    }
    if (!reduced)
      trail.forEach((v, i) =>
        circle(
          px - 18 - i * 4,
          v * height,
          Math.max(0.5, 2.3 - i * 0.12),
          "#fff7dbbd",
        ),
      );
    c.save();
    c.translate(px, py);
    c.rotate(velocity * 0.45);
    const size = clamp(width / 760, 0.66, 1.16);
    c.scale(size, size);
    polygon("#0d2340", -35, -18, 39, 0, -34, 17, -20, 0);
    polygon("#fff4d8", -30, -15, 32, 0, -16, -1);
    polygon("#ff5d21", -16, 2, 30, 1, -29, 14);
    c.restore();
    const age = time - crossing(score.passed - 1);
    if (score.passed && age < 0.85) {
      const x = px,
        y = burstY * height;
      c.save();
      c.globalAlpha = 1 - age / 0.85;
      if (!reduced && feedback !== "Miss")
        for (let i = 0; i < 14; i++) {
          const dist = radius * (0.55 + age * 2);
          circle(
            x + Math.cos(i * 2.4) * dist,
            y + Math.sin(i * 2.4) * dist,
            3,
            "#ffe497",
          );
        }
      c.font = "bold 17px sans-serif";
      c.textAlign = "center";
      c.lineWidth = 4;
      c.strokeStyle = "#102341";
      c.fillStyle = "#fff3c9";
      const labelY = Math.max(22, y - radius - (reduced ? 0 : age * 24));
      c.strokeText(feedback, x, labelY);
      c.fillText(feedback, x, labelY);
      c.restore();
    }
  }
  function step(now: number) {
    if (!running) return;
    const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
    previous = now;
    time += dt;
    const direction =
      Number(keys.has("ArrowDown") || keys.has("s")) -
      Number(keys.has("ArrowUp") || keys.has("w"));
    if (direction) target = clamp(target + direction * dt * 0.67, 0.09, 0.84);
    velocity += (110 * (target - y) - 18 * velocity) * dt;
    y = clamp(y + velocity * dt, 0.09, 0.84);
    trail.unshift(y);
    trail.length = Math.min(17, trail.length);
    if (score.passed < course.gates.length && time >= crossing(score.passed)) {
      const distance = Math.abs(y - course.gates[score.passed++]);
      burstY = y;
      if (distance <= course.radius) {
        const points =
          (distance < course.radius * 0.35 ? 150 : 100) +
          Math.min(5, score.streak) * 10;
        score.hits++;
        score.streak++;
        score.points += points;
        feedback = "+" + points;
      } else {
        score.streak = 0;
        feedback = "Miss";
      }
      onScore({ ...score });
    }
    draw();
    if (time > crossing(course.gates.length - 1) + 0.85) {
      running = false;
      finish();
      return;
    }
    frame = requestAnimationFrame(step);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  function pause() {
    running = false;
    keys.clear();
    cancelAnimationFrame(frame);
  }
  return {
    resume() {
      if (running) return;
      running = true;
      previous = 0;
      frame = requestAnimationFrame(step);
    },
    pause,
    pointer(clientY: number) {
      if (running)
        target = clamp(
          (clientY - canvas.getBoundingClientRect().top) / height,
          0.09,
          0.84,
        );
    },
    key(key: string, down: boolean) {
      if (down) keys.add(key);
      else keys.delete(key);
    },
    destroy() {
      pause();
      observer.disconnect();
    },
  };
}
