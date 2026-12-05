"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Monogram from "@/components/Monogram";
import SoundToggle from "@/components/SoundToggle";
import { navLinks } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
          <Link href="/" className="nav-logo" aria-label="The Last Frame — home">
            <Monogram />
            <span>The Last Frame</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${pathname === link.href ? "is-active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="nav-right">
            <SoundToggle />
            <Link href="/contact" className="nav-contact">
              Contact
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
  { href: "/the-game", label: "The Game", index: "01" },
  { href: "/stories", label: "The Stories", index: "02" },
  { href: "/selected-works", label: "Works", index: "03" },
  { href: "/portraits", label: "Portraits", index: "04" },
  { href: "/about", label: "About", index: "05" },
  { href: "/contact", label: "Contact", index: "06" },
];

function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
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
              <span>Menu</span>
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
                    <span className="menu-index">{entry.index}</span>
                    <span className="menu-label">{entry.label}</span>
                    <span className="menu-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </nav>
            <div className="menu-footer">
              <a href="/contact">hello@jakob.photo</a>
              <span>Available for commissions</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
