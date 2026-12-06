"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import AlbumShowcase from "@/components/AlbumShowcase";
import SectionHeading from "@/components/SectionHeading";
import { albums } from "@/lib/projects";
import { photographer } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      {/* ————— The Photographer ————— */}
      <section className="section section-black" id="photographer">
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 24,
              marginBottom: "clamp(40px, 6vh, 80px)",
            }}
          >
            <span className="label">{t("section.photographer")}</span>
          </div>

          <div className="intro-split">
            <h2
              className="display serif-accent"
              style={{ fontSize: "clamp(42px, 6.4vw, 108px)" }}
            >
              {t("home.photographer.chaos")}
              <br />
              <span style={{ fontSize: "1.22em" }}>{t("home.photographer.quiet")}.</span>
            </h2>
            <div>
              <p
                className="serif-accent"
                style={{ fontSize: "clamp(22px, 2.6vw, 40px)", lineHeight: 1.25, marginBottom: 32 }}
              >
                {t("home.photographer.p1")}
              </p>
              <p style={{ maxWidth: 480, color: "var(--grey)", fontSize: 15, lineHeight: 1.8 }}>
                {t("home.photographer.p2")}
              </p>
            </div>
          </div>

          <div style={{ marginTop: "clamp(60px, 9vh, 120px)", maxWidth: 560 }}>
            <Photo
              src="/photos/Buducnost/s2362.jpg"
              alt={`Portrait photograph of ${photographer.fullName} — the photographer`}
              ratio="4/5"
              caption="Jakob Visintin"
            />
          </div>
        </div>
      </section>

      {/* ————— Albums showcase ————— */}
      <AlbumShowcase />

      {/* ————— Selected Works ————— */}
      <section className="section section-black" id="works">
        <div className="container">
          <SectionHeading
            label="section.selectedWorks"
            before="home.selectedWorks.before"
            accent="home.selectedWorks.accent"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "clamp(24px, 4vw, 64px)",
            }}
          >
            {albums.map((album) => (
              <Link
                key={album.slug}
                href={`/my-work/${album.slug}`}
                className="album-preview"
                style={{ display: "block", color: "inherit", textDecoration: "none" }}
              >
                <Photo
                  src={album.cover}
                  alt={`Basketball photography — ${album.title} album`}
                  ratio="2/3"
                />
                <h3
                  className="display"
                  style={{ fontSize: "clamp(32px, 4vw, 64px)", marginTop: 16 }}
                >
                  {album.title}
                </h3>
                <p style={{ color: "var(--grey)", fontSize: 14, marginTop: 8 }}>
                  {t(album.descriptionKey)}
                </p>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "clamp(60px, 8vh, 100px)" }}>
            <Link href="/selected-works" className="btn">
              {t("works.theWorks")}
            </Link>
          </div>
        </div>
      </section>

      {/* ————— Contact invitation ————— */}
      <section className="section section-black cta" id="contact">
        <div className="container">
          <span className="label" style={{ justifyContent: "center" }}>
            <span>{t("section.contact")}</span>
          </span>
          <h2 className="display cta-title">
            {t("cta.line1")}
            <br />
            {t("cta.before2")} {" "}
            <span style={{ color: "var(--grey)" }}>{t("cta.accent")}</span>
            <br />
            {t("cta.line3")}
          </h2>
          <p
            style={{
              maxWidth: 560,
              margin: "0 auto 48px",
              color: "var(--grey)",
              fontSize: 15,
              lineHeight: 1.8,
              textAlign: "center",
            }}
          >
            {t("home.contact.p1")}
          </p>
          <Link href="/contact" className="btn">
            {t("contact.start")}
          </Link>
        </div>
      </section>
    </>
  );
}
