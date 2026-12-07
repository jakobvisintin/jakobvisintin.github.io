"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const KEY = "tlf-cookie-notice";

export default function CookieNotice() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setOpen(true);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* storage unavailable */
    }
  };

  if (!open) return null;

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>{t("cookie.notice")}</p>
      <button type="button" className="btn fx-9" onClick={dismiss}>
        <span className="btn-label">{t("cookie.accept")}</span>
      </button>
    </div>
  );
}
