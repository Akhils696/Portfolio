"use client";
import { useState } from "react";
import { FiArrowUpRight, FiCornerDownLeft, FiTerminal } from "react-icons/fi";

const commands = {
  whoami: [
    ["degree", "B.Tech · CSE", "#achievements"],
    ["campus", "Amrita, Coimbatore", "#about"],
    ["graduation", "2028 (expected)", "#achievements"],
    ["interests", "ML + embedded systems", "#engineering"],
  ],
  projects: [
    ["PricePilot", "Demand forecasting", "#projects"],
    ["TrustLens", "Document privacy", "#projects"],
    ["ESP32", "Motion indicator", "#experiments"],
    ["Sky Relay", "Play Stormfront", "#stormfront"],
  ],
  skills: [
    ["languages", "Python · TypeScript", "#engineering"],
    ["vision", "OpenCV · PyTorch", "#research"],
    ["web", "React · FastAPI", "#projects"],
    ["hardware", "ESP32 · Arduino", "#experiments"],
  ],
  research: [
    ["vision", "Spray droplets", "#droplet-demo"],
    ["regression", "Airfoil noise", "#airfoil-demo"],
    ["GPU", "Swin-UMamba", "#research"],
    ["fieldwork", "Water scarcity", "#research"],
  ],
};
type Command = keyof typeof commands;

export function ProfileConsole() {
  const [page, show] = useState<Command>("whoami");
  const [value, set] = useState("");
  const [note, notify] = useState("");
  function select(cmd: Command) {
    show(cmd);
    set("");
    notify("");
  }
  function run() {
    const cmd = value.trim().toLowerCase();
    if (Object.hasOwn(commands, cmd)) select(cmd as Command);
    else if (cmd === "play") {
      set("");
      notify("");
      location.hash = "stormfront";
    } else notify("Try whoami, projects, skills, research or play.");
  }
  return (
    <section className="console" aria-label="Interactive profile">
      <div className="console-top">
        <FiTerminal aria-hidden="true" />
        akhil@amrita <span>~/portfolio</span>
      </div>
      <div className="console-tabs">
        {(Object.keys(commands) as Command[]).map((cmd) => (
          <button
            key={cmd}
            aria-pressed={page === cmd}
            onClick={() => select(cmd)}
          >
            {cmd}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="console-body" key={page}>
        <div>
          <b>$</b> {page}
        </div>
        {commands[page].map(([field, label, href]) => (
          <a href={href} key={field}>
            <span>{field}</span>
            {label}
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="console-input">
        <b aria-hidden="true">›</b>
        <input
          aria-label="Profile command"
          value={value}
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          placeholder="Type help or play"
          onChange={(e) => {
            set(e.target.value);
            notify("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") run();
          }}
        />
        <button onClick={run} aria-label="Run profile command">
          <FiCornerDownLeft />
        </button>
      </div>
      {note && <p role="status">{note}</p>}
    </section>
  );
}
