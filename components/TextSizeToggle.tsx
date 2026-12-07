"use client";

import { useEffect, useState } from "react";

const KEY = "tlf-text-size";

export default function TextSizeToggle() {
  const [large, setLarge] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY) === "large";
    setLarge(stored);
    document.documentElement.dataset.textSize = stored ? "large" : "normal";
  }, []);

  const toggle = () => {
    const next = !large;
    setLarge(next);
    try {
      window.localStorage.setItem(KEY, next ? "large" : "normal");
    } catch {
      /* storage unavailable */
    }
    document.documentElement.dataset.textSize = next ? "large" : "normal";
  };

  return (
    <button
      type="button"
      className="nav-icon-btn text-size-toggle"
      onClick={toggle}
      aria-pressed={large}
      aria-label={large ? "Use normal text size" : "Use larger text"}
      title={large ? "Use normal text size" : "Use larger text"}
    >
      Aa
    </button>
  );
}
