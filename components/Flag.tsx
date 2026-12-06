import type { Language } from "@/lib/i18n";

interface FlagProps {
  code: Language;
  className?: string;
}

export default function Flag({ code, className }: FlagProps) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`flag ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      {code === "it" ? (
        <>
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#f4f3ef" />
          <rect x="16" width="8" height="16" fill="#ce2b37" />
        </>
      ) : null}

      {code === "sl" ? (
        <>
          <rect width="24" height="16" fill="#f4f3ef" />
          <rect y="5.34" width="24" height="5.33" fill="#005da4" />
          <rect y="10.67" width="24" height="5.33" fill="#ed1c24" />
          <path
            d="M5.6 3.8h5.3v5.5c0 2.3-1.4 3.7-2.65 4.3C6.9 13 5.6 11.6 5.6 9.3V3.8Z"
            fill="#005da4"
            stroke="#f4f3ef"
            strokeWidth="0.5"
          />
          <path
            d="m8.25 5.2-1.6 1v1.5c0 1.1.75 1.85 1.6 2.15.85-.3 1.6-1.05 1.6-2.15V6.2l-1.6-1Z"
            fill="#f4f3ef"
          />
          <path d="M7.1 7.2h2.3M8.25 6v2.9" stroke="#ed1c24" strokeWidth="0.45" />
        </>
      ) : null}

      {code === "en" ? (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 24 16M24 0 0 16" stroke="#f4f3ef" strokeWidth="3.2" />
          <path d="M0 0 24 16M24 0 0 16" stroke="#c8102e" strokeWidth="1.7" />
          <path d="M12 0v16M0 8h24" stroke="#f4f3ef" strokeWidth="5.2" />
          <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3" />
        </>
      ) : null}
    </svg>
  );
}
