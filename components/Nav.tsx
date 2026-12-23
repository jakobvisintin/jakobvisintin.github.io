"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Monogram from "@/components/Monogram";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";
import { navLinks } from "@/lib/site";

export default function Nav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="nav-logo" aria-label="Jakob Visintin — home">
          <Monogram />
          <span>Jakob Visintin</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "is-active" : ""}`}
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="nav-right">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
