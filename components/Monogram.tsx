const frame =
  "M22 6 H78 A16 16 0 0 1 94 22 V70 L70 94 H22 A16 16 0 0 1 6 78 V22 A16 16 0 0 1 22 6 Z";

const textStyle = {
  fontFamily: "var(--font-display), Arial Black, sans-serif",
  fontWeight: 900,
  fontSize: "42px",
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
      <path d={frame} fill="none" stroke="currentColor" strokeWidth="4" />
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
    </svg>
  );
}
