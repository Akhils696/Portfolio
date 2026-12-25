"use client";

import { useEffect, useState } from "react";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import initial from "@/data/activity.json";
import "../styles/activity.css";

const source =
  "https://raw.githubusercontent.com/Akhils696/Akhils696/main/assets/activity.json";
const day = 86400000;
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const palette = ["#294569", "#426fab", "#7eafe4", "#ffb270", "#ff6429"];

function valid(d: typeof initial) {
  return (
    d &&
    [d.repos, d.commits, d.merged, d.total].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    ) &&
    Array.isArray(d.counts) &&
    d.counts.length >= 365 &&
    d.counts.length <= 372 &&
    d.counts.every((n) => Number.isSafeInteger(n) && n >= 0) &&
    d.counts.reduce((a, b) => a + b, 0) === d.total &&
    Date.parse(d.end) - Date.parse(d.start) === (d.counts.length - 1) * day &&
    Date.parse(d.updated) >= Date.parse(initial.updated)
  );
}

export function GitHubActivity() {
  const [data, setData] = useState(initial);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const res = await fetch(source, {
          signal: controller.signal,
          cache: "no-cache",
        });
        if (res.ok) {
          const next = await res.json();
          if (valid(next))
            setData((current) =>
              Date.parse(next.updated) >= Date.parse(current.updated)
                ? next
                : current,
            );
        }
      } catch {
        // Keep the last dated snapshot on offline visits and network failures.
      }
    };
    void refresh();
    const timer = setInterval(refresh, 3600000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);
  const start = Date.parse(data.start);
  const offset = new Date(start).getUTCDay();
  const max = Math.max(...data.counts, 1);
  const last = data.counts.length - 1;
  const index = Math.min(last, selected ?? last);
  const date = (i: number) => dateFormat.format(start + i * day);
  const reading =
    date(index) +
    " · " +
    data.counts[index] +
    " contribution" +
    (data.counts[index] === 1 ? "" : "s");
  const weeks = Math.ceil((offset + last + 1) / 7);
  const half = Math.ceil(weeks / 2);
  return (
    <section
      className="activity block wrap"
      id="github"
      aria-labelledby="github-title"
    >
      <div className="git-panel">
        <div className="git-title">
          <h2 id="github-title">
            <FiGithub aria-hidden="true" /> GitHub activity
          </h2>
          <a href="https://github.com/Akhils696">
            View profile <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <dl className="git-metrics">
          <div>
            <dt>Public repos</dt>
            <dd>{data.repos}</dd>
          </div>
          <div>
            <dt>Commits in my repos</dt>
            <dd>{data.commits}</dd>
          </div>
          <div>
            <dt>Merged PRs</dt>
            <dd>{data.merged}</dd>
          </div>
        </dl>
        <div className="git-period">
          <strong>{data.total} contributions</strong>
          <span>
            {date(0)} – {date(last)}
          </span>
        </div>
        <div className="git-calendar" aria-hidden="true">
          {[0, half].map((first) => {
            const cols = first === 0 ? half : weeks - half;
            return (
              <svg
                key={first}
                viewBox={`0 0 ${cols * 16} 134`}
                style={{ flexGrow: cols }}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse") {
                    const cell = (event.target as SVGElement).dataset.day;
                    if (cell) setSelected(Number(cell));
                  }
                }}
                onClick={(event) => {
                  const cell = (event.target as SVGElement).dataset.day;
                  if (cell) setSelected(Number(cell));
                }}
              >
                {Array.from({ length: cols }, (_, col) => {
                  const week = first + col;
                  const sunday = week * 7 - offset;
                  const stamp = new Date(start + sunday * day);
                  return (
                    <g
                      key={week}
                      transform={`translate(${col * 16} 0)`}
                      style={{ animationDelay: week * 30 + "ms" }}
                    >
                      {stamp.getUTCDate() <= 7 && col < cols - 1 && (
                        <text y="13">
                          {stamp.toLocaleDateString("en", {
                            timeZone: "UTC",
                            month: "short",
                          })}
                        </text>
                      )}
                      {Array.from({ length: 7 }, (_, row) => {
                        const i = sunday + row;
                        if (i < 0 || i > last) return null;
                        const n = data.counts[i];
                        const level = n
                          ? Math.ceil((4 * Math.log1p(n)) / Math.log1p(max))
                          : 0;
                        return (
                          <rect
                            key={row}
                            data-day={i}
                            x="1"
                            y={22 + row * 16}
                            width="13"
                            height="13"
                            rx="2.5"
                            fill={palette[level]}
                            stroke={i === index ? "white" : "none"}
                            strokeWidth="2"
                          />
                        );
                      })}
                    </g>
                  );
                })}
              </svg>
            );
          })}
        </div>
        <div className="git-readout">
          <output htmlFor="activity-date">{reading}</output>
          <span>
            Less{" "}
            {palette.map((color) => (
              <i key={color} style={{ background: color }} />
            ))}{" "}
            More
          </span>
        </div>
        <input
          id="activity-date"
          type="range"
          aria-label="Explore daily GitHub contributions"
          min="0"
          max={last}
          value={index}
          aria-valuetext={reading}
          onChange={(e) => setSelected(e.target.valueAsNumber)}
        />
        <p>
          Updated {dateFormat.format(Date.parse(data.updated))} UTC · Commit and
          pull request counts cover all time. The calendar shows the past year.
        </p>
      </div>
    </section>
  );
}
