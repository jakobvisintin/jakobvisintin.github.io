"use client";

import { useLanguage } from "@/components/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n";

interface SectionHeadingProps {
  label: TranslationKey;
  before?: TranslationKey;
  accent?: TranslationKey;
}

export default function SectionHeading({ label, before, accent }: SectionHeadingProps) {
  const { t } = useLanguage();

  return (
    <div className="section-head">
      <div className="label">
        <span>{t(label)}</span>
      </div>
      {before && accent ? (
        <h2 className="display section-title">
          {t(before)} <span className="outline">{t(accent)}</span>
        </h2>
      ) : (
        <h2 className="display section-title">{t(label)}</h2>
      )}
    </div>
  );
}
