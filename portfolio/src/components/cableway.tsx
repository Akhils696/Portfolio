export function Cableway() {
  return (
    <svg className="cableway" viewBox="0 0 1000 300" aria-hidden="true">
      <path stroke="#102341" strokeWidth="2" d="M-10 304 1010 -2" />
      <path stroke="#102341" d="M-10 310 1010 4" />
      <g className="ride">
        <g transform="translate(700 90)">
          <g className="traveller">
            <g
              className="cabin"
              stroke="#102341"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              <path
                d="M-13 4 13 -4 M0 0v11l-9 8v10h18"
                fill="none"
                strokeWidth="5"
              />
              <rect
                x="-32"
                y="25"
                width="64"
                height="54"
                rx="12"
                fill="#ff5618"
              />
              <path d="M-30 36h60v23h-60z" fill="#102341" />
              <path
                fill="#adcbe6"
                stroke="none"
                d="M-26 38h13v17h-13zm17 0H9v17H-9zm22 0h13v17H13z"
              />
              <path
                fill="#fff4dc"
                stroke="none"
                d="M-9 38H6L-9 52zm22 0h10L13 48zM-30 63h60v3h-60z"
              />
              <path d="M-20 81h40" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
