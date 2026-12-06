import type { Metadata } from "next";
import Link from "next/link";
import { photographer, contact } from "@/lib/site";
import Localized from "@/components/Localized";
import WordBackground from "@/components/WordBackground";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jakob Visintin — the photographer's passion, approach and ambition to shoot for professional basketball.",
};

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
              <p style={{ fontSize: 14, color: "var(--offwhite)" }}>{photographer.location}</p>
            </div>
            <div>
              <p className="label" style={{ marginBottom: 14 }}>
                <Localized k="about.age" as="span" />
              </p>
              <p style={{ fontSize: 14, color: "var(--offwhite)" }}>{photographer.age} Years Old</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-black" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <span>The Beginning</span>
            </p>
            <p style={{ fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.6, marginBottom: 28 }}>
              I started shooting basketball roughly two years ago, with a camera
              borrowed from a friend and an obsession I couldn&apos;t explain. What
              began as documenting pickup games turned into a visual language — one
              I&apos;m still building, frame by frame.
            </p>
            <p style={{ color: "var(--grey)", lineHeight: 1.8, fontSize: 15 }}>
              I&apos;m not here to make you forget the beginning. The beginning is
              the point.
            </p>
          </div>

          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <span>The First Camera</span>
            </p>
            <p style={{ fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.6, marginBottom: 28 }}>
              I got my first camera for a really low price — and it changed
              everything. What began as a cheap tool with a borrowed lens became the
              camera I still trust when the moment matters most.
            </p>
            <p style={{ color: "var(--grey)", lineHeight: 1.8, fontSize: 15 }}>
              The first camera was not expensive. That was the point.
            </p>
          </div>

          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <span>The Approach</span>
            </p>
            <ul className="about-list">
              {[
                "Patience over proximity — waiting for the honest moment.",
                "Emotion first, spectacle second — the breath matters.",
                "Light as a character — arenas are cathedrals of shadow.",
                "Ritual and repetition — the work is in the hours nobody sees.",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="about-block">
            <p className="label" style={{ marginBottom: 28 }}>
              <span>The Ambition</span>
            </p>
            <p style={{ fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.6, marginBottom: 28 }}>
              My ambition is simple and unreasonable: to photograph professional
              basketball at the highest level — teams, athletes and organisations
              that play for more than a paycheck.
            </p>
            <p style={{ color: "var(--grey)", lineHeight: 1.8, fontSize: 15 }}>
              To stand courtside with an athlete who has given everything, and make
              a frame that outlives the possession.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-charcoal cta">
        <div className="container">
          <h2 className="display cta-title">
            Let&apos;s make
            <br />
            something <span style={{ color: "var(--grey)" }}>cinematic.</span>
          </h2>
          <Link href="/contact" className="btn">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
