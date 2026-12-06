"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { languages, type Language } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = languages.find((l) => l.code === lang);

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        type="button"
        className="nav-icon-btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change language"
        title="Change language"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" />
        </svg>
        <span className="lang-flag" aria-hidden="true">{current?.flag}</span>
      </button>
      {open ? (
        <div className="lang-menu" role="menu" aria-label="Choose language">
          {languages.map((l: { code: Language; label: string; flag: string }) => (
            <button
              key={l.code}
              type="button"
              role="menuitem"
              className={`lang-option ${l.code === lang ? "is-active" : ""}`}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              aria-pressed={l.code === lang}
            >
              <span>{l.label}</span>
              <span aria-hidden="true">{l.flag}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
