const glyph = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 900,
  fontSize: "42px",
};

export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="7"
        y="7"
        width="86"
        height="86"
        rx="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <text
        x="42"
        y="49"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        style={glyph}
      >
        J
      </text>
      <text
        x="58"
        y="49"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        style={glyph}
      >
        V
      </text>
      <line
        x1="38"
        y1="76"
        x2="62"
        y2="76"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
