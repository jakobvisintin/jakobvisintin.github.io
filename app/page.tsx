"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import { useLanguage } from "@/components/LanguageProvider";
import { contact } from "@/lib/site";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      <section className="section section-charcoal home-statement">
        <div className="container">
          <p className="label" style={{ marginBottom: 28 }}>
            <span>Studio</span>
          </p>
          <p className="display home-statement-title">{t("contact.availabilityValue")}</p>
          <div className="home-statement-links">
            <Link href="/contact" className="btn fx-9">
              <span className="btn-label">{t("contact.start")}</span>
            </Link>
            <a href={`mailto:${contact.email}`} className="btn fx-9">
              <span className="btn-label">{contact.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
