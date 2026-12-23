const glyph = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 800,
  fontSize: "62px",
};

export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="#ff0000">
        <text x="40" y="72" textAnchor="middle" style={glyph}>
          J
        </text>
        <text x="60" y="72" textAnchor="middle" style={glyph}>
          V
        </text>
      </g>
    </svg>
  );
}
