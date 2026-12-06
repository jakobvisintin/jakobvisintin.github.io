const DEPTH = [6, 5, 4, 3, 2, 1];

const textStyle = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 900,
  fontSize: "46px",
  letterSpacing: "-3px",
};

export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="rotate(-6 50 50)">
        {DEPTH.map((d, i) => (
          <text
            key={d}
            x={50 + d}
            y={50 + d}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            opacity={0.16 + i * 0.06}
            style={textStyle}
          >
            JV
          </text>
        ))}
        <text
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          style={textStyle}
        >
          JV
        </text>
      </g>
    </svg>
  );
}
