"use client";

import LegalLinks from "@/components/LegalLinks";
import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <LegalLinks />
        <div className="footer-bottom">
          <span>
            © {year} Jakob Visintin. {t("footer.rights")}
          </span>
        </div>
      </div>
    </footer>
  );
}
