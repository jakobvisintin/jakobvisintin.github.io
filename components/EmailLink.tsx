"use client";

import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";

interface EmailLinkProps {
  email: string;
  subject?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const el = document.createElement("textarea");
  el.value = text;
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
  return Promise.resolve();
}

/**
 * Opens the mail app and, as a fallback for devices without one,
 * also copies the address so the click always does something.
 */
export default function EmailLink({
  email,
  subject,
  className,
  style,
  children,
}: EmailLinkProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  const onClick = () => {
    copyText(email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {
        /* clipboard unavailable */
      });
  };

  return (
    <>
      <a href={href} className={className} style={style} onClick={onClick}>
        {children}
      </a>
      {copied ? (
        <span className="email-toast" role="status">
          {t("email.copied")}
        </span>
      ) : null}
    </>
  );
}
