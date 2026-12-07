"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n";

interface SizeOption {
  value: string;
  label: TranslationKey;
  sample: number;
}

const SIZES: SizeOption[] = [
  { value: "small", label: "textSize.small", sample: 11 },
  { value: "medium", label: "textSize.medium", sample: 13 },
  { value: "large", label: "textSize.large", sample: 16 },
  { value: "xlarge", label: "textSize.xlarge", sample: 19 },
];

const KEY = "tlf-text-size";

export default function TextSizeMenu() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("medium");
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY) ?? "medium";
    setSize(stored);
    document.documentElement.dataset.textSize = stored;
  }, []);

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

  const choose = (value: string) => {
    setSize(value);
    setOpen(false);
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.dataset.textSize = value;
  };

  return (
    <div className="lang-switcher text-size-menu" ref={ref}>
      <button
        type="button"
        className="nav-icon-btn text-size-btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Text size"
        title="Text size"
      >
        Aa
      </button>
      {open ? (
        <div className="lang-menu text-size-options" role="menu" aria-label="Text size">
          {SIZES.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={size === option.value}
              className={`lang-option ${size === option.value ? "is-active" : ""}`}
              onClick={() => choose(option.value)}
            >
              <span>{t(option.label)}</span>
              <span className="text-size-sample" style={{ fontSize: option.sample }} aria-hidden="true">
                Aa
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
