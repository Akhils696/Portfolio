import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  FiAward,
  FiZap,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiArrowRight,
} from "react-icons/fi";
import {
  dist,
  Storm,
  ships,
  regions,
  upgrades,
  type Cue,
  type Mod,
} from "./storm";
import { jet, view } from "./paint";
import "./storm.css";

const Classic = dynamic(() => import("../components/relay-game"));
type Results = { points: number; stage: number; kills: number };
const empty = { points: 0, stage: 0, kills: 0 };
const saveKey = "sky-relay-storm-v1";
function readBest(): Results {
  try {
    const record = JSON.parse(localStorage.getItem(saveKey) || "null");
    if (
      record &&
      [record.points, record.stage, record.kills].every(Number.isSafeInteger)
    )
      return record;
  } catch {}
  return empty;
}

function ShipArt({ id }: { id: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current!.getContext("2d")!;
    c.clearRect(0, 0, 700, 420);
    c.save();
    c.translate(390, 208);
    c.rotate(-0.43);
    const trail = c.createLinearGradient(-465, 0, -105, 0);
    trail.addColorStop(0, "#ff8d4a00");
    trail.addColorStop(1, ships[id].color);
    c.fillStyle = trail;
    for (let i = -1; i <= 1; i++)
      c.fillRect(-465, i * 59, 380, i === 0 ? 10 : 3);
    jet(c, id, 0, 0, 0, 8, 0);
    c.restore();
  }, [id]);
  return (
    <canvas
      width={700}
      height={420}
      className="hangar-jet"
      aria-hidden="true"
      ref={canvas}
    />
  );
}

function snapshot(w: Storm) {
  return {
    hp: w.hp,
    max: w.maxHP,
    stage: w.stage,
    inside: dist(w.player, w.relay) < 85,
    secured: w.secured,
    total: w.progress,
    kills: w.kills,
    points: w.points,
    chain: w.chain,
    phase: w.phase,
    choices: w.choices,
    charge: Math.floor(w.charge * 100),
    cooldown: Math.ceil(w.cooldown),
    boss: w.boss ? Math.ceil((100 * w.boss.hp) / w.boss.max) : 0,
  };
}

function Battle({
  id,
  run,
  record,
  save,
  hangar,
  replay,
}: {
  id: number;
  run: number;
  record: Results;
  save: (s: Results) => void;
  hangar: () => void;
  replay: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const [sound, toggle] = useState(false);
  const [world] = useState(() => new Storm(id, run));
  useEffect(() => {
    world.setSound((cue: Cue) => {
      const ctx = audio.current;
      if (!ctx || ctx.state !== "running") return;
      const osc = ctx.createOscillator(),
        gain = ctx.createGain(),
        t = ctx.currentTime;
      const pitch = {
        kill: 175,
        hit: 100,
        loot: 750,
        clear: 510,
        pulse: 340,
        boss: 70,
      }[cue];
      const duration =
        cue === "clear" || cue === "boss" || cue === "pulse" ? 0.42 : 0.1;
      osc.type = cue === "hit" ? "triangle" : "sine";
      osc.frequency.value = pitch;
      osc.frequency.exponentialRampToValueAtTime(
        pitch * (cue === "loot" || cue === "clear" ? 2 : 0.28),
        t + duration,
      );
      gain.gain.value = 0.075;
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(t + duration);
    });
  }, [world]);
  const [hud, show] = useState(() => snapshot(world));
  const [paused, pause] = useState(false);
  const playing = hud.phase === "flying" && !paused;
  const keys = useRef(new Set<string>());
  const stick = useRef({ x: 0, y: 0 });
  const touch = useRef<{ id: number; x: number; y: number } | null>(null);
  const indicator = useRef<HTMLDivElement>(null);
  function release() {
    stick.current = { x: 0, y: 0 };
    touch.current = null;
    if (indicator.current) indicator.current.hidden = true;
  }
  function update() {
    show(snapshot(world));
  }
  function choose(key: Mod) {
    world.install(key);
    update();
  }
  useEffect(() => {
    const el = canvas.current!;
    const painter = view(el, world, id);
    if (!playing) return painter.dispose;
    el.focus({ preventScroll: true });
    let frame = 0,
      previous = 0,
      lastUpdate = 0;
    const pressed = keys.current;
    function loop(now: number) {
      const dt = previous ? Math.min(0.075, (now - previous) / 1000) : 0;
      previous = now;
      const axis = (key: string, other: string) =>
        Number(pressed.has(key) || pressed.has(other));
      const keyboard = {
        x: axis("d", "arrowright") - axis("a", "arrowleft"),
        y: axis("s", "arrowdown") - axis("w", "arrowup"),
      };
      const input = pressed.size ? keyboard : stick.current;
      const steps = Math.max(1, Math.ceil(dt * 90));
      for (let i = 0; i < steps; i++) world.step(dt / steps, input);
      painter.draw();
      if (now - lastUpdate > 85 || world.phase !== "flying") {
        show(snapshot(world));
        lastUpdate = now;
      }
      if (world.phase === "flying") frame = requestAnimationFrame(loop);
    }
    function key(e: KeyboardEvent) {
      const k = e.key.toLowerCase();
      if (
        [
          "w",
          "a",
          "s",
          "d",
          "arrowup",
          "arrowdown",
          "arrowleft",
          "arrowright",
        ].includes(k)
      ) {
        e.preventDefault();
        if (e.type === "keydown") pressed.add(k);
        else pressed.delete(k);
      } else if (e.type === "keydown" && !e.repeat) {
        if (k === "p") pause(true);
        if (k === " " && e.target === el) {
          e.preventDefault();
          world.pulse();
        }
      }
    }
    function blur() {
      if (world.phase === "flying") pause(true);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("blur", blur);
    document.addEventListener("visibilitychange", blur);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("blur", blur);
      document.removeEventListener("visibilitychange", blur);
      pressed.clear();
      release();
      painter.dispose();
      cancelAnimationFrame(frame);
    };
  }, [world, id, playing]);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  const ended = hud.phase === "lost" || hud.phase === "won";
  useEffect(() => {
    if (ended || paused || hud.phase === "upgrade" || hud.stage > 1)
      save({ points: world.points, stage: world.stage, kills: world.kills });
  }, [ended, paused, hud.phase, hud.stage, save, world]);
  useEffect(
    () => () => {
      if (world.points > 0)
        save({ points: world.points, stage: world.stage, kills: world.kills });
    },
    [save, world],
  );
  function volume() {
    if (!audio.current) audio.current = new AudioContext();
    if (sound) void audio.current.suspend();
    else void audio.current.resume();
    toggle(!sound);
    canvas.current?.focus();
  }
  return (
    <div className="battle">
      <div className="storm-hud">
        <div>
          <strong>
            {hud.stage <= 6 ? hud.stage + "/6" : "∞ " + (hud.stage - 6)} ·{" "}
            {regions[(hud.stage - 1) % 6]}
          </strong>
          <div
            className="health"
            role="meter"
            aria-label="Hull"
            aria-valuemin={0}
            aria-valuemax={hud.max}
            aria-valuenow={hud.hp}
          >
            <i style={{ width: (hud.hp / hud.max) * 100 + "%" }} />
          </div>
        </div>
        <span>{hud.hp} HP</span>
        <b>{hud.points.toLocaleString("en-US")} pts</b>
        <button
          onClick={volume}
          aria-label="Sound effects"
          aria-pressed={sound}
        >
          {sound ? <FiVolume2 /> : <FiVolumeX />}
        </button>
        <button
          aria-label="Pause game"
          disabled={!playing}
          onClick={() => pause(true)}
        >
          <FiPause />
        </button>
      </div>
      <div className="storm-field">
        <canvas
          tabIndex={playing ? 0 : -1}
          aria-label="Move with WASD or arrows, or drag anywhere. Space fires a pulse. P pauses."
          ref={canvas}
          onPointerDown={(e) => {
            if (!playing || touch.current) return;
            touch.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            const pad = indicator.current!;
            pad.style.setProperty("--dx", "0px");
            pad.style.setProperty("--dy", "0px");
            pad.hidden = false;
            pad.style.left = e.nativeEvent.offsetX + "px";
            pad.style.top = e.nativeEvent.offsetY + "px";
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const start = touch.current;
            if (!start || start.id !== e.pointerId) return;
            const x = e.clientX - start.x,
              y = e.clientY - start.y;
            const length = Math.max(40, Math.hypot(x, y));
            stick.current = { x: x / length, y: y / length };
            indicator.current!.style.setProperty(
              "--dx",
              (x / length) * 30 + "px",
            );
            indicator.current!.style.setProperty(
              "--dy",
              (y / length) * 30 + "px",
            );
          }}
          onLostPointerCapture={(e) => {
            if (touch.current?.id === e.pointerId) release();
          }}
        />
        <div className="flight-stick" hidden ref={indicator} />
        {playing && (
          <>
            <div className="objective">
              {hud.boss ? (
                <>
                  Dodge &amp; fire · Titan {hud.boss}%
                  <span className="titan-life">
                    <i style={{ width: hud.boss + "%" }} />
                  </span>
                </>
              ) : (
                <>
                  Relay {hud.secured + 1}/{hud.total} ·{" "}
                  {hud.inside
                    ? "Hold position " + hud.charge + "%"
                    : "Fly into green ring"}
                </>
              )}
              {hud.stage <= 6 && (
                <div className="flight-route" aria-hidden="true">
                  {regions.map((region, i) => (
                    <i
                      key={region}
                      className={
                        i + 1 < hud.stage
                          ? "done"
                          : i + 1 === hud.stage
                            ? "current"
                            : ""
                      }
                    />
                  ))}
                </div>
              )}
            </div>
            <div className="kill-count">
              {hud.kills} down {hud.chain > 1 && " · " + hud.chain + " streak"}
            </div>
            <button
              className="emp"
              aria-label="Fire pulse"
              disabled={hud.cooldown > 0}
              onClick={() => {
                world.pulse();
                canvas.current?.focus({ preventScroll: true });
              }}
            >
              <FiZap />
              {hud.cooldown ? hud.cooldown + "s" : "Pulse"}
            </button>
          </>
        )}
        {!playing && (
          <div className="storm-overlay">
            <div className="storm-choice">
              <small>
                Sector {hud.stage} · {hud.points.toLocaleString("en-US")} pts
              </small>
              {hud.phase === "won" ? (
                <div className="victory" role="status">
                  <FiAward aria-hidden="true" />
                  <h3>Campaign complete</h3>
                  <p>All six sectors are online. The storm has cleared.</p>
                  <dl>
                    {[
                      ["Relays", "16/16"],
                      ["Titans", "2/2"],
                      [
                        "Flight time",
                        Math.floor(world.time / 60) +
                          ":" +
                          String(Math.floor(world.time % 60)).padStart(2, "0"),
                      ],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="storm-actions">
                    <button className="pill" onClick={hangar}>
                      Finish
                    </button>
                    <button onClick={replay}>Play again</button>
                    <button
                      onClick={() => {
                        world.nextStage();
                        update();
                      }}
                    >
                      Bonus · Endless
                    </button>
                  </div>
                </div>
              ) : hud.phase === "upgrade" ? (
                <>
                  <h3>Choose an upgrade</h3>
                  <p>Relay secured. Pick one for this run.</p>
                  <div className="mods">
                    {hud.choices.map((key) => (
                      <button key={key} onClick={() => choose(key)}>
                        <strong>
                          {upgrades[key][0]} · Lv {world.level(key) + 1}
                        </strong>
                        <span>{upgrades[key][1]}</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3>{paused ? "Flight paused" : "Ship down"}</h3>
                  <p>
                    {paused
                      ? "Follow the arrow and stay in the green circle. Weapons fire automatically. Dodge red strike zones or pulse just before impact. Gold drops recharge pulse. Green crosses repair hull."
                      : hud.kills +
                        " enemies defeated · Best " +
                        Math.max(record.points, hud.points).toLocaleString(
                          "en-US",
                        ) +
                        " pts"}
                  </p>
                  <div className="storm-actions">
                    <button
                      className="pill"
                      onClick={() => {
                        if (paused) pause(false);
                        else replay();
                      }}
                    >
                      {paused ? "Resume" : "Retry"}
                    </button>
                    <button onClick={hangar}>Hangar</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="storm-controls">
        <span>Drag or WASD to move · Auto-fire</span>
        <span>Space / Pulse · P to pause</span>
      </div>
    </div>
  );
}

export default function Stormfront() {
  const [mode, setMode] = useState<"hangar" | "battle" | "classic">("hangar");
  const [id, select] = useState(0);
  const [run, start] = useState(0);
  const [record, setRecord] = useState(readBest);
  const save = useCallback((result: Results) => {
    const old = readBest();
    const next = {
      points: Math.max(old.points, result.points),
      stage: Math.max(old.stage, result.stage),
      kills: Math.max(old.kills, result.kills),
    };
    try {
      localStorage.setItem(saveKey, JSON.stringify(next));
    } catch {}
    setRecord(next);
  }, []);
  function launch() {
    start(Math.floor(Math.random() * 4294967296));
    setMode("battle");
  }
  if (mode === "classic")
    return (
      <>
        <Classic />
        <button className="back-hangar" onClick={() => setMode("hangar")}>
          Back to hangar
        </button>
      </>
    );
  if (mode === "battle")
    return (
      <Battle
        key={run}
        id={id}
        run={run}
        record={record}
        save={save}
        hangar={() => setMode("hangar")}
        replay={launch}
      />
    );
  return (
    <div className="hangar">
      <div className="storm-banner">
        <div className="storm-brand">
          <small>Sky Relay / 6 sectors</small>
          <h2>Stormfront</h2>
          <p>Link 16 relays. Defeat the Titans in sectors 3 and 6 to win.</p>
        </div>
        <ShipArt id={id} />
      </div>
      <div className="hangar-body">
        <div>
          <small>Choose your ship</small>
          <div className="ship-list">
            {ships.map((ship, index) => (
              <button
                key={ship.name}
                disabled={index === 3 && record.stage < 4}
                aria-pressed={id === index}
                onClick={() => select(index)}
              >
                <i style={{ background: ship.color }} />
                {ship.name}
              </button>
            ))}
          </div>
          <p>
            {ships[id].description} · {ships[id].hp} HP
          </p>
        </div>
        <div className="storm-start">
          <button className="pill" onClick={launch}>
            Launch campaign <FiArrowRight />
          </button>
          <button onClick={() => setMode("classic")}>Play Classic</button>
        </div>
      </div>
      <div className="storm-record">
        {record.stage > 0 && (
          <span>
            Best {record.points.toLocaleString("en-US")} pts · Sector{" "}
            {record.stage} · {record.kills} kills
          </span>
        )}
        <span>
          {record.stage < 4
            ? "Defeat the first Titan to unlock Lynx."
            : "Lynx unlocked · Homing rounds available"}
        </span>
      </div>
    </div>
  );
}
