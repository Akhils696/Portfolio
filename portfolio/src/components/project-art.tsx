export function ProjectArt({ art }: { art: string }) {
  return (
    <svg className={"art " + art} viewBox="0 0 560 320" aria-hidden="true">
      {art === "drops" ? (
        <g fill="none" stroke="currentColor">
          {Array.from({ length: 72 }, (_, i) => {
            const x = 280 + Math.cos(i * 2.4) * Math.sqrt(i) * 36,
              y = 160 + Math.sin(i * 2.4) * Math.sqrt(i) * 27,
              r = i === 0 ? 52 : 5 + ((i * 13) % 17);
            if (i > 0 && Math.hypot(x - 280, y - 160) < 74) return null;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <circle r={r} strokeWidth={i ? 1 : 3} />
                <circle
                  r={r * 0.74}
                  strokeDasharray={`${r} ${r * 5}`}
                  strokeWidth={r * 0.14}
                  transform="rotate(205)"
                />
              </g>
            );
          })}
          <path strokeDasharray="4 5" d="M280 0v320M0 160h560" />
          <path
            strokeWidth="3"
            stroke="#ff6f36"
            d="M213 115V93h22m90 0h22v22m0 90v22h-22m-90 0h-22v-22"
          />
        </g>
      ) : (
        <g>
          {Array.from({ length: 89 }, (_, i) => {
            const h =
              7 +
              185 *
                Math.pow(Math.sin(i * 0.039), 4) *
                (0.25 + 0.75 * Math.abs(Math.cos(i * 0.77)));
            return (
              <rect
                key={i}
                x={16 + i * 6}
                y={160 - h / 2}
                width="3.5"
                height={h}
                rx="2"
                fill={i % 12 === 0 ? "#fff1d4" : "currentColor"}
              />
            );
          })}
        </g>
      )}
    </svg>
  );
}
