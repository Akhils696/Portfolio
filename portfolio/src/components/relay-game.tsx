import { useEffect, useRef, useState } from "react";
import { flight, routes, zero } from "./flight";

type Phase = "ready" | "flying" | "paused" | "finished";

function bestScore(id: number) {
  try {
    return Number(localStorage.getItem("sky-relay-" + id)) || 0;
  } catch {
    return 0;
  }
}

export default function Game() {
  const [route, setRoute] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(zero);
  const [record, setRecord] = useState(() => bestScore(0));
  const [run, setRun] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof flight> | null>(null);
  const course = routes[route];
  const flying = phase === "flying";
  const finished = phase === "finished";
  const won = score.hits >= 9;

  useEffect(() => {
    const game = flight(canvas.current!, route, setScore, () =>
      setPhase("finished"),
    );
    engine.current = game;
    return () => game.destroy();
  }, [route, run]);
  useEffect(() => {
    const game = engine.current!;
    if (!flying) {
      game.pause();
      return;
    }
    canvas.current?.focus({ preventScroll: true });
    game.resume();
    function pause() {
      setPhase("paused");
    }
    function steer(event: KeyboardEvent) {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (["ArrowUp", "ArrowDown", "w", "s"].includes(key)) {
        event.preventDefault();
        game.key(key, event.type === "keydown");
      }
      if (key === "p" && event.type === "keydown") pause();
    }
    window.addEventListener("keydown", steer);
    window.addEventListener("keyup", steer);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      window.removeEventListener("keydown", steer);
      window.removeEventListener("keyup", steer);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
      game.pause();
    };
  }, [flying, route, run]);
  useEffect(() => {
    if (finished && score.points > record) {
      try {
        localStorage.setItem("sky-relay-" + route, String(score.points));
      } catch {
        /* Storage is optional. */
      }
    }
  }, [finished, score.points, record, route]);
  function reset(id: number, start = false) {
    setRoute(id);
    setScore(zero);
    setRecord(bestScore(id));
    setRun((n) => n + 1);
    setPhase(start ? "flying" : "ready");
  }
  return (
    <>
      <div className="flight-heading">
        <h2>
          Sky Relay<span>.</span>
        </h2>
        <span>{course.name}</span>
      </div>
      <div className="flight-hud">
        <span>
          <b>{score.points}</b> pts
        </span>
        <span>
          <b>{score.hits}/12</b> rings
        </span>
        <span>
          Best <b>{Math.max(record, score.points)}</b>
        </span>
        {flying && (
          <button type="button" onClick={() => setPhase("paused")}>
            Pause
          </button>
        )}
      </div>
      <div className="airspace">
        <canvas
          ref={canvas}
          tabIndex={flying ? 0 : -1}
          aria-label="Glider flight. Use up and down arrows or drag vertically to steer. Press P to pause."
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            engine.current?.pointer(e.clientY);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" || e.buttons)
              engine.current?.pointer(e.clientY);
          }}
        />
        {!flying && (
          <div className="flight-menu">
            <h3 aria-live="polite">
              {phase === "ready"
                ? "Catch the signal"
                : phase === "paused"
                  ? "Flight paused"
                  : won
                    ? "Relay complete"
                    : "Try another run"}
            </h3>
            <p>
              {finished
                ? score.hits +
                  " rings · " +
                  score.points +
                  " points" +
                  (score.points > record ? " · New best!" : "")
                : "Fly through 9 of 12 rings. Aim for the center to earn bonus points."}
            </p>
            {phase === "ready" && (
              <div className="courses" aria-label="Courses, from easy to hard">
                {routes.map((r, i) => (
                  <button
                    key={r.name}
                    aria-pressed={i === route}
                    onClick={() => reset(i)}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            )}
            <div className="flight-actions">
              <button
                className="pill"
                onClick={() =>
                  finished ? reset(route, true) : setPhase("flying")
                }
              >
                {phase === "ready"
                  ? "Start flight"
                  : finished
                    ? "Fly again"
                    : "Resume"}
              </button>
              {phase !== "ready" && (
                <button
                  onClick={() =>
                    reset(won && finished ? (route + 1) % routes.length : route)
                  }
                >
                  {won && finished ? "Next course" : "Courses"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="flight-instructions">
        <span>Drag up or down, move your mouse or use ↑ ↓ to steer.</span>
        <strong>
          {score.streak > 1
            ? score.streak + " in a row"
            : ["Easy", "Medium", "Hard"][route]}
        </strong>
      </div>
    </>
  );
}
