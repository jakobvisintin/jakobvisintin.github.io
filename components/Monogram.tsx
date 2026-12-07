const DEPTH = [6, 5, 4, 3, 2, 1];

const textStyle = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 900,
  fontSize: "50px",
  letterSpacing: "-5px",
};

export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="rotate(-5 50 50)">
        {DEPTH.map((d, i) => (
          <text
            key={d}
            x={50 + d * 0.75}
            y={54 + d * 0.75}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            opacity={0.1 + i * 0.055}
            style={textStyle}
          >
            JV
          </text>
        ))}
        <text
          x="50"
          y="54"
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          style={textStyle}
        >
          JV
        </text>
      </g>
      <line x1="22" y1="82" x2="78" y2="82" stroke="currentColor" strokeWidth="2" opacity="0.45" />
    </svg>
  );
}
