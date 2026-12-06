import type { Metadata } from "next";
import Link from "next/link";
import { photographer } from "@/lib/site";
import Localized from "@/components/Localized";
import WordBackground from "@/components/WordBackground";
import type { TranslationKey } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jakob Visintin — the photographer's passion, approach and ambition to shoot for professional basketball.",
};

const approachKeys: TranslationKey[] = [
  "about.approach.1",
  "about.approach.2",
  "about.approach.3",
  "about.approach.4",
];

export default function About() {
  return (
    <>
      <section
        className="section section-black"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)", position: "relative" }}
      >
        <WordBackground />
        <div className="container" style={{ position: "relative" }}>
          <p className="label" style={{ marginBottom: 32 }}>
            <Localized k="section.about" as="span" />
          </p>
          <h1
            className="display"
            style={{ fontSize: "clamp(72px, 12vw, 260px)", marginBottom: 32 }}
          >
            {photographer.fullName.toUpperCase()}
          </h1>
          <Localized
            k="about.subtitle"
            as="p"
            className="serif-accent"
            style={{ fontSize: "clamp(24px, 3vw, 48px)", maxWidth: 820 }}
          />
          <div style={{ display: "flex", gap: 56, flexWrap: "wrap", marginTop: 48, maxWidth: 900 }}>
            <div>
              <p className="label" style={{ marginBottom: 14 }}>
                <Localized k="about.zone" as="span" />
              </p>
              <p style={{ fontSize: 14, color: "var(--offwhite)" }}>
                <Localized k="hero.location" as="span" />
              </p>
            </div>
            <div>
              <p className="label" style={{ marginBottom: 14 }}>
                <Localized k="about.age" as="span" />
              </p>
              <p style={{ fontSize: 14, color: "var(--offwhite)" }}>
                {photographer.age} <Localized k="about.years" as="span" />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-black" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <Localized k="about.beginning.title" as="span" />
            </p>
            <Localized
              k="about.beginning.p1"
              as="p"
              style={{ fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.6, marginBottom: 28 }}
            />
            <Localized
              k="about.beginning.p2"
              as="p"
              style={{ color: "var(--grey)", lineHeight: 1.8, fontSize: 15 }}
            />
          </div>

          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <Localized k="about.camera.title" as="span" />
            </p>
            <Localized
              k="about.camera.p1"
              as="p"
              style={{ fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.6, marginBottom: 28 }}
            />
            <Localized
              k="about.camera.p2"
              as="p"
              style={{ color: "var(--grey)", lineHeight: 1.8, fontSize: 15 }}
            />
          </div>

          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <Localized k="about.approach.title" as="span" />
            </p>
            <ul className="about-list">
              {approachKeys.map((key) => (
                <Localized key={key} k={key} as="li" />
              ))}
            </ul>
          </div>

          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <Localized k="about.ambition.title" as="span" />
            </p>
            <Localized
              k="about.ambition.p1"
              as="p"
              style={{ fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.6, marginBottom: 28 }}
            />
            <Localized
              k="about.ambition.p2"
              as="p"
              style={{ color: "var(--grey)", lineHeight: 1.8, fontSize: 15 }}
            />
          </div>
        </div>
      </section>

      <section className="section section-charcoal cta">
        <div className="container">
          <h2 className="display cta-title">
            <Localized k="about.cta.line1" as="span" />
            <br />
            <Localized k="about.cta.line2" as="span" />{" "}
            <span style={{ color: "var(--grey)" }}>
              <Localized k="about.cta.accent" as="span" />
            </span>
          </h2>
          <Link href="/contact" className="btn fx-9">
            <Localized k="contact.getInTouch" as="span" className="btn-label" />
          </Link>
        </div>
      </section>
    </>
  );
}
