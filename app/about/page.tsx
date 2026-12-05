import type { Metadata } from "next";
import Link from "next/link";
import { photographer, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The photographer behind The Last Frame — the passion, the approach and the ambition to shoot for professional basketball.",
};

export default function About() {
  return (
    <>
      <section
        className="section section-black"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}
      >
        <div className="container">
          <p className="label" style={{ marginBottom: 32 }}>
            <span>04 — About</span>
          </p>
          <h1
            className="display"
            style={{ fontSize: "clamp(72px, 12vw, 260px)", marginBottom: 32 }}
          >
            {photographer.fullName.toUpperCase()}
          </h1>
          <p
            className="serif-accent"
            style={{ fontSize: "clamp(24px, 3vw, 48px)", maxWidth: 820 }}
          >
            The game is chaos. The moments are quiet.
          </p>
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
