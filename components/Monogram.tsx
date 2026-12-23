const glyph = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 800,
  fontSize: "40px",
};

export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="square"
      >
        <path d="M26 10 H10 V26" />
        <path d="M74 90 H90 V74" />
      </g>
      <g fill="currentColor">
        <text x="43" y="64" textAnchor="middle" style={glyph}>
          J
        </text>
        <text x="57" y="64" textAnchor="middle" style={glyph}>
          V
        </text>
      </g>
    </svg>
  );
}
