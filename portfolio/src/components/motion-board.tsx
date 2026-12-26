"use client";

import { useState } from "react";
import { FiActivity } from "react-icons/fi";
import "../styles/board.css";

export function MotionBoard() {
  const [shakes, setShakes] = useState(0);
  const lit = shakes % 2 === 1;
  return (
    <div className="motion-board">
      <div>
        <small>Embedded systems · Simulation</small>
        <h4>Motion-triggered indicator</h4>
        <p>
          My ESP32 reads an MPU6050 motion sensor over I²C. Simulate a shake to
          follow the signal and toggle the LED.
        </p>
        <button
          type="button"
          className="pill"
          onClick={() => setShakes((n) => n + 1)}
        >
          <FiActivity aria-hidden="true" /> Simulate shake
        </button>
      </div>
      <div className="board-view">
        <svg
          key={shakes}
          className={shakes ? "triggered" : ""}
          viewBox="0 0 410 158"
          aria-hidden="true"
        >
          <g stroke="#6388b7" strokeWidth="2" fill="none">
            <path
              className="wiring"
              pathLength="1"
              d="M96 61H129L140 72H165M96 84H127L137 94H165M246 83H288L302 69H340"
            />
            <path
              className="transfer"
              d="M96 61H129L140 72H165M96 84H127L137 94H165"
              stroke="#ffb173"
              strokeWidth="4"
              pathLength="1"
            />
            <path
              className="toggle"
              d="M246 83H288L302 69H340"
              stroke="#ffb173"
              strokeWidth="4"
              pathLength="1"
            />
          </g>
          <g className="sensor">
            <rect
              x="17"
              y="37"
              width="85"
              height="70"
              rx="6"
              fill="#246899"
              stroke="#a3d6ff"
            />
            <path
              d="M25 44V102M94 44V102"
              stroke="#ffd08a"
              strokeWidth="6"
              strokeDasharray="4 5"
            />
            <rect
              x="43"
              y="55"
              width="33"
              height="33"
              rx="3"
              fill="#0a1a34"
              stroke="#93bbe2"
            />
            <path
              d="M35 49H53M66 49H82M36 96H47M68 96H82"
              stroke="#cae8f9"
              strokeWidth="3"
            />
            <circle cx="49" cy="61" r="2" fill="white" />
          </g>
          <g>
            <rect
              x="155"
              y="13"
              width="100"
              height="116"
              rx="6"
              fill="#0d2039"
              stroke="#8ab6dd"
            />
            <path
              d="M163 20V123M247 20V123"
              stroke="#ffbf80"
              strokeWidth="6"
              strokeDasharray="4 5"
            />
            <path
              d="M179 36V22H187V33H195V22H203V33H211V22H219V33H230"
              stroke="#e6af71"
              strokeWidth="2"
              fill="none"
            />
            <rect x="176" y="41" width="58" height="55" rx="4" fill="#b4d1ea" />
            <path d="M188 104h34M190 110h30" stroke="#a0b3d3" strokeWidth="3" />
            <rect
              x="192"
              y="116"
              width="26"
              height="14"
              rx="3"
              fill="#7895b9"
            />
          </g>
          <g transform="translate(345 69)">
            <circle r="31" fill={lit ? "#ff873532" : "#284669"} />
            <circle
              r="19"
              stroke={lit ? "#ffb875" : "#96b4d7"}
              strokeWidth="2"
              fill={lit ? "#ff712a" : "#102644"}
            />
            <path
              d="M-10 -2Q-9 -10 -1 -10"
              stroke="#ffefd2"
              strokeWidth="3"
              fill="none"
            />
          </g>
          <g
            textAnchor="middle"
            fill="#d8eaff"
            fontFamily="monospace"
            fontSize="16"
          >
            <text x="59" y="149">
              MPU6050
            </text>
            <text x="128" y="49">
              I²C
            </text>
            <text x="205" y="149">
              ESP32
            </text>
            <text x="345" y="149">
              LED
            </text>
            <text x="205" y="74" fill="#0b2140" fontSize="20" fontWeight="bold">
              &lt;/&gt;
            </text>
          </g>
        </svg>
        <div className="board-code">
          <code>
            <span>if</span> (shake) led = !led;
          </code>
          <output aria-live="polite">LED {lit ? "ON" : "OFF"}</output>
        </div>
      </div>
    </div>
  );
}
