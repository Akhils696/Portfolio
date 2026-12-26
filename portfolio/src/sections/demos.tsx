"use client";
import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import droplets from "@/data/droplets.json";

const reports = {
  airfoil:
    "Airfoil-Self-Noise-prediction/blob/528bb41b54d5b13b4c6f06c823ee4ef5d04193ec/metrics_summary.md",
  droplets:
    "sam3-cnn-shap-droplet-pipeline/blob/8abf86a688b0f2cdfa2c4772514c66f06fd0876e/March1finalrun/final_resultoutput/results/class_level.csv",
};
// Rounded test metrics as published in the linked report.
const models = [
  { name: "Linear + MLP", r2: 0.9346, rmse: 1.5826, mae: 1.1525 },
  { name: "MLP", r2: 0.7626, rmse: 3.015, mae: 2.3104 },
  { name: "Linear", r2: 0.5056, rmse: 4.3512, mae: 3.4314 },
  { name: "Ridge", r2: 0.4931, rmse: 4.4062, mae: 3.5078 },
  { name: "Elastic Net", r2: 0.2765, rmse: 5.2637, mae: 4.3421 },
  { name: "Lasso", r2: 0.2755, rmse: 5.2675, mae: 4.3376 },
];
const metrics = {
  r2: ["R²", "Share of variance explained. Higher is better."],
  rmse: [
    "RMSE",
    "Root mean square error. Larger misses carry more weight. Lower is better.",
  ],
  mae: [
    "MAE",
    "Mean absolute error. Each miss contributes its size. Lower is better.",
  ],
};
function Airfoil() {
  const [metric, choose] = useState<keyof typeof metrics>("r2");
  const max = metric === "r2" ? 1 : Math.max(...models.map((m) => m[metric]));
  return (
    <div className="plot">
      <div className="switch">
        {(Object.keys(metrics) as (keyof typeof metrics)[]).map((key) => (
          <button
            key={key}
            aria-pressed={metric === key}
            onClick={() => choose(key)}
          >
            {metrics[key][0]}
          </button>
        ))}
      </div>
      <p aria-live="polite">{metrics[metric][1]}</p>
      <ol className="ranking" aria-label={metrics[metric][0] + " by model"}>
        {models.map((model) => (
          <li key={model.name}>
            {model.name}
            <i
              aria-hidden="true"
              style={{ width: (model[metric] / max) * 100 + "%" }}
            />
            <b>{model[metric].toFixed(4)}</b>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Droplets() {
  const [index, choose] = useState(0);
  const row = droplets[index];
  const x = (i: number) => 10 + i * 20;
  const y = (n: number) => 168 - (n - 14) * 50;
  const line = droplets.map((r, i) => x(i) + "," + y(r.diameter)).join(" ");
  return (
    <div className="plot">
      <div className="reading" aria-live="polite">
        <strong>Class {String(index + 1).padStart(2, "0")}</strong>
        <b>{row.diameter.toFixed(2)} px</b>
        <span>{row.count.toLocaleString("en-US")} droplets</span>
      </div>
      <p>Sauter mean diameter (px) by experiment class</p>
      <svg
        viewBox="-36 0 516 208"
        aria-hidden="true"
        className="series"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") {
            const r = e.currentTarget.getBoundingClientRect();
            choose(
              Math.min(
                23,
                Math.max(
                  0,
                  Math.floor(
                    (((e.clientX - r.left) * 516) / r.width - 36) / 20,
                  ),
                ),
              ),
            );
          }
        }}
      >
        {[14, 15, 16, 17].map((value) => (
          <path
            key={value}
            d={"M0 " + y(value) + "h480"}
            stroke="#ffffff40"
            strokeDasharray="3 5"
          />
        ))}
        {[14, 15, 16, 17].map((v) => (
          <text key={v} x="-34" y={y(v) + 6}>
            {v}
          </text>
        ))}
        {[0, 5, 11, 17, 23].map((i) => (
          <text key={i} x={x(i)} y="201" textAnchor="middle">
            {i + 1}
          </text>
        ))}
        <polyline
          points={line}
          fill="none"
          stroke="#a7caff"
          strokeWidth="3"
          pathLength="1"
        />
        {droplets.map((r, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={y(r.diameter)}
            r={i === index ? 7 : 3.5}
            fill={i === index ? "#ff824b" : "#e1edff"}
          />
        ))}
      </svg>
      <label>
        Explore all 24 classes
        <input
          type="range"
          min={1}
          max={droplets.length}
          value={index + 1}
          onChange={(e) => choose(Number(e.target.value) - 1)}
        />
      </label>
    </div>
  );
}
export function Demos() {
  const [sample, choose] = useState<keyof typeof reports>("airfoil");
  useEffect(() => {
    const sync = () => {
      if (location.hash === "#droplet-demo") choose("droplets");
      if (location.hash === "#airfoil-demo") choose("airfoil");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <section id="demos" className="demos">
      <span id="airfoil-demo" />
      <span id="droplet-demo" />
      <div className="wrap block split">
        <div>
          <small className="chapter">03 / Interactive results</small>
          <h2>
            Data demos<span>.</span>
          </h2>
          <div className="switch">
            {(["airfoil", "droplets"] as const).map((key) => (
              <button
                key={key}
                aria-pressed={sample === key}
                onClick={() => {
                  choose(key);
                  history.replaceState(
                    null,
                    "",
                    key === "airfoil" ? "#airfoil-demo" : "#droplet-demo",
                  );
                }}
              >
                {key === "airfoil" ? "Airfoil noise" : "Droplet size"}
              </button>
            ))}
          </div>
          <p>
            {sample === "airfoil"
              ? "Which model best predicts sound pressure? Switch metrics to compare six models on 265 test samples. The hybrid model uses a neural network to learn the errors left by linear regression."
              : "The final run found 41,218 droplets across 1,200 images. Move through the 24 experiment classes to see how mean diameter changes. The Sauter mean weights larger droplets more heavily."}
          </p>
          <a
            className="textlink"
            href={"https://github.com/Akhils696/" + reports[sample]}
          >
            View source data <FiArrowUpRight />
          </a>
        </div>
        <div className="instrument">
          <svg
            viewBox="0 0 480 104"
            aria-hidden="true"
            className="schematic"
            key={sample}
          >
            {sample === "airfoil" ? (
              <>
                <path fill="#ff955e" d="M95 55 Q112 21 395 68 Q78 81 95 55" />
                {Array.from({ length: 8 }, (_, i) => (
                  <path
                    key={i}
                    stroke="#93c5ff"
                    fill="none"
                    strokeDasharray="18 8"
                    d={
                      i < 4
                        ? `M0 ${22 + i * 9} C100 ${22 + i * 9} 100 ${-27 + i * 15} 250 ${12 + i * 10} S380 ${46 + i * 6} 480 ${46 + i * 6}`
                        : `M0 ${57 + (i - 4) * 9} C125 ${58 + (i - 4) * 9} 46 ${88 + (i - 4) * 8} 285 ${76 + (i - 4) * 8} L480 ${72 + (i - 4) * 8}`
                    }
                  />
                ))}
              </>
            ) : (
              Array.from({ length: 26 }, (_, i) => (
                <circle
                  key={i}
                  cx={16 + i * 18}
                  cy={18 + ((i * 47) % 68)}
                  r={3 + (i % 10)}
                  stroke="#93c5ff"
                  fill={i % 5 ? "none" : "#ff955e"}
                />
              ))
            )}
          </svg>
          {sample === "airfoil" ? <Airfoil /> : <Droplets />}
        </div>
      </div>
    </section>
  );
}
