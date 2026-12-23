"use client";

import MyWorkAlbums from "@/components/MyWorkAlbums";
import { useLanguage } from "@/components/LanguageProvider";
import { contact } from "@/lib/site";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <section
        className="section section-black"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}
      >
        <div className="container">
          <h1
            className="display"
            style={{ fontSize: "clamp(48px, 9vw, 160px)", marginBottom: 48 }}
          >
            {t("nav.myWork")}
          </h1>
          <MyWorkAlbums />
        </div>
      </section>

      <section className="section section-charcoal home-contact">
        <div className="container home-contact-links">
          <a
            className="btn fx-9"
            href="https://www.instagram.com/visintin.jakob/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="btn-label">Instagram</span>
          </a>
          <a
            className="btn fx-9"
            href="https://www.youtube.com/@JakobVisintin-jv"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="btn-label">YouTube</span>
          </a>
          <a className="btn fx-9" href={`mailto:${contact.email}`}>
            <span className="btn-label">Mail</span>
          </a>
        </div>
      </section>
    </>
  );
}
