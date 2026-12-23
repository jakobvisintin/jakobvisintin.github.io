const glyph = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 800,
  fontSize: "46px",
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
        <text x="43" y="50" textAnchor="middle" dominantBaseline="central" style={glyph}>
          J
        </text>
        <text x="57" y="50" textAnchor="middle" dominantBaseline="central" style={glyph}>
          V
        </text>
      </g>
    </svg>
  );
}
