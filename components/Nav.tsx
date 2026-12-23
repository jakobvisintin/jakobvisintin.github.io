"use client";

import Link from "next/link";
import Monogram from "@/components/Monogram";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="nav-logo" aria-label="Jakob Visintin — home">
          <Monogram />
          <span>Jakob Visintin</span>
        </Link>

        <div className="nav-right">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
