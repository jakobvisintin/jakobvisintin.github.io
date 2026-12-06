"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n";

interface LocalizedProps {
  k: TranslationKey;
  as?: string;
  className?: string;
  style?: CSSProperties;
}

export default function Localized({ k, as = "p", className, style }: LocalizedProps) {
  const { t } = useLanguage();
  const Tag = as as "p" | "h1" | "h2" | "h3" | "span" | "div" | "label" | "li";
  return <Tag className={className} style={style}>{t(k)}</Tag>;
}
