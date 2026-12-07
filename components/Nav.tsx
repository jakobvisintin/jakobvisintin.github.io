"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Monogram from "@/components/Monogram";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import TextSizeToggle from "@/components/TextSizeToggle";
import { useLanguage } from "@/components/LanguageProvider";
import type { TranslationKey } from "@/lib/i18n";
import { navLinks } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${open ? "is-menu-open" : ""}`}>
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
            <TextSizeToggle />
            <LanguageSwitcher />
            <Link href="/contact" className="nav-contact">
              {t("nav.contact")}
            </Link>
            <button
              type="button"
              className={`burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const menuEntries = [
  { href: "/", key: "menu.home" },
  { href: "/selected-works", key: "menu.myWork" },
  { href: "/about", key: "menu.aboutMe" },
  { href: "/contact", key: "menu.contact" },
];

function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className={`menu-overlay ${open ? "is-open" : ""}`}
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="container">
            <div className="label" style={{ marginBottom: 40 }}>
              <span>{t("menu.title")}</span>
            </div>
            <nav className="menu-list" aria-label="Menu">
              {menuEntries.map((entry, i) => (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className="menu-link"
                  onClick={onClose}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="menu-link-inner">
                    <span className="menu-label">{t(entry.key as TranslationKey)}</span>
                  </span>
                </Link>
              ))}
            </nav>
            <div className="menu-footer">
              <a href="mailto:jakob.visintin.dev@gmail.com">jakob.visintin.dev@gmail.com</a>
              <span>{t("menu.available")}</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
