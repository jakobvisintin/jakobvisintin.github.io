export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {/* J */}
        <rect x="24" y="16" width="14" height="52" />
        <rect x="10" y="54" width="28" height="14" />
        {/* V */}
        <polygon points="44,16 56,16 66,62 76,16 88,16 70,84 62,84" />
      </g>
    </svg>
  );
}
