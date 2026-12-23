export default function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="square">
        <path d="M26 10 H10 V26" />
        <path d="M74 90 H90 V74" />
      </g>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M43 20 V52 C43 66 23 66 23 50" />
        <path d="M53 20 L65 66 L77 20" />
      </g>
    </svg>
  );
}
