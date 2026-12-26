// Each contour is a cross-section of the same two peaks at a different depth.
export function Terrain() {
  return (
    <svg className="terrain" aria-hidden="true" viewBox="0 0 460 320">
      <circle cx="288" cy="105" r="80" fill="var(--orange)" />
      <g stroke="var(--blue)" strokeWidth="1.35" fill="var(--mist)">
        {Array.from({ length: 36 }, (_, i) => {
          const y = 174 + i * 3.65;
          const ridge = 146 - i * 3.8;
          const x = 154 + i * 3.8;
          return (
            <path
              key={i}
              pathLength="1"
              style={{ animationDelay: i * 16 + "ms" }}
              d={`M10 ${y} C90 ${y - 1} ${x - 44} ${y - ridge} ${x} ${y - ridge} S${x + 64} ${y - 18} ${x + 99} ${y - 30} S392 ${y + 3} 450 ${y}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
