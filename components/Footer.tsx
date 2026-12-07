"use client";

import Link from "next/link";
import LegalLinks from "@/components/LegalLinks";
import { useLanguage } from "@/components/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n";

const footerLinks: Array<{ href: string; label: TranslationKey }> = [
  { href: "/", label: "nav.home" },
  { href: "/selected-works", label: "nav.myWork" },
  { href: "/about", label: "nav.aboutMe" },
  { href: "/contact", label: "nav.contact" },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <nav aria-label="Footer">
          <ul style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="footer-link">
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div style={{ marginTop: 22 }}>
          <LegalLinks />
        </div>
        <div className="footer-bottom">
          <span>
            © {year} Jakob Visintin. {t("footer.rights")}
          </span>
        </div>
      </div>
    </footer>
  );
}
