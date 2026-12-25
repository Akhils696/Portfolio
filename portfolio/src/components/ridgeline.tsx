// Shared layer coordinates keep the foreground continuous at phone widths.
const trees = Array.from({ length: 86 }, (_, i) => {
  const x = i * 18 - 35;
  return { x, y: (235 + 38 * Math.cos((x - 710) / 220)).toFixed(1) };
});
const slope = trees.map(({ x, y }) => x + " " + y).join(" ");

export function Ridgeline({ dusk = false }: { dusk?: boolean }) {
  return (
    <div className={dusk ? "pass dusk" : "pass dawn"} aria-hidden="true">
      <svg viewBox="0 0 1440 310" preserveAspectRatio="xMidYMax slice">
        <g className="orb">
          <circle cx={dusk ? 845 : 570} cy="141" r="95" fill="#ff692f" />
          <circle
            cx={dusk ? 845 : 570}
            cy="141"
            r="113"
            fill="none"
            stroke="#ff995c"
            strokeDasharray="2 6"
            strokeWidth="3"
          />
        </g>
        <g className="distant">
          <path
            fill="#6589ba"
            d="M-100 180 86 77 220 183 407 63 568 170 710 100 777 136 932 59 1104 178 1320 52 1540 166V380H-100Z"
          />
          <path
            fill="#dbe9f6"
            d="M320 119 407 63 464 101 423 92 409 108 393 86ZM845 102 932 59 1003 108 953 88 937 99 921 78ZM1245 96 1320 52 1390 88 1331 75 1315 90 1292 78Z"
          />
        </g>
        <path
          className="near"
          fill="#294f82"
          d="M-120 139 147 218 237 170 450 221 618 152 749 203 832 158 974 212 1120 136 1267 193 1540 98V380H-120Z"
        />
        <g className="gliders" fill={dusk ? "#10294e" : "#fff4db"}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              transform={`translate(${645 + i * 37} ${35 + [10, 30, 4, 18, 0][i]}) scale(${1 - i * 0.09})`}
              d="M0 1Q8 0 15 8Q21 0 31 1Q21 4 15 14Q10 5 0 1"
            />
          ))}
        </g>
        <g className="pines">
          <path d={"M" + slope + "V380H-35Z"} />
          {trees.map(({ x, y }, i) => {
            return (
              <path
                key={i}
                transform={`translate(${x} ${y}) scale(${0.6 + ((i * 7) % 11) * 0.08})`}
                d="M0 -52 -11 -29H-6L-15 -12H-9L-20 9H-4V50H4V9H20L9 -12H15L6 -29H11Z"
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
