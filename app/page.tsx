"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/projects";
import { photographer } from "@/lib/site";

export default function Home() {
  const [introOpen, setIntroOpen] = useState(true);

  return (
    <>
      {introOpen ? <Intro onDone={() => setIntroOpen(false)} /> : null}
      <Hero />

      <Marquee />

      {/* ————— 00 · The Photographer ————— */}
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
            <span className="label">00 — The Photographer</span>
            <span className="label">Est. MMXXV</span>
          </div>

          <div className="intro-split">
            <h2
              className="display serif-accent"
              style={{ fontSize: "clamp(42px, 6.4vw, 108px)" }}
            >
              The game is chaos.
              <br />
              The moments are{" "}
              <span style={{ fontSize: "1.22em" }}>quiet.</span>
            </h2>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontSize: "clamp(22px, 2.6vw, 40px)",
                  lineHeight: 1.25,
                  marginBottom: 32,
                }}
              >
                Two years ago I picked up a camera. Today I chase the moments
                nobody else sees.
              </p>
              <p style={{ maxWidth: 480, color: "var(--grey)", fontSize: 15, lineHeight: 1.8 }}>
                I shoot basketball the way I always wanted to — with patience, with
                obsession, with the belief that the frame before the dunk and the
                breath after the buzzer carry the real story.
              </p>
            </div>
          </div>

          <div style={{ marginTop: "clamp(60px, 9vh, 120px)", maxWidth: 560 }}>
            <Photo
              src="/photos/s1928.jpg"
              alt={`Portrait photograph of ${photographer.fullName} — the photographer`}
              ratio="4/5"
              caption="The photographer — somewhere court-side"
            />
          </div>
        </div>
      </section>

      {/* ————— 01 · The Game ————— */}
      <section className="section section-black" id="the-game">
        <div className="container">
          <SectionHeading
            index="01"
            label="The Game"
            title={
              <>
                Built for the <span className="outline">split second</span>
              </>
            }
          />

          <Photo
            src="/photos/img0386.jpg"
            alt="Cinematic basketball action photograph"
            ratio="16/9"
            caption="The Game — full-bleed action"
          />

          <div
            className="two-col"
            style={{ marginTop: "clamp(40px, 6vw, 80px)" }}
          >
            <Photo
              src="/photos/img0540.jpg"
              alt="Basketball action photograph during play"
              caption="The Game — in possession"
              ratio="3/2"
            />
            <Photo
              src="/photos/img0074.jpg"
              alt="Basketball flight and action"
              caption="The Game — flight"
              ratio="3/2"
            />
          </div>

          <div
            style={{
              marginTop: "clamp(70px, 10vh, 130px)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
              flexWrap: "wrap",
            }}
          >
            <p
              style={{
                maxWidth: 520,
                color: "var(--grey)",
                fontSize: 15,
                lineHeight: 1.8,
              }}
            >
              Speed, flight and the split second that decides everything. This is
              the vocabulary I keep returning to — the spectacle, the silence
              between movements, the arena holding its breath.
            </p>
            <Link href="/the-game" className="btn">
              The Game — All Action
            </Link>
          </div>
        </div>
      </section>

      {/* ————— 02 · The Stories ————— */}
      <section className="section section-charcoal" id="stories">
        <div className="container">
          <SectionHeading
            index="02"
            label="The Stories"
            title={
              <>
                Quiet in the <span className="outline">chaos</span>
              </>
            }
          />

          <div className="intro-split">
            <Photo
              src="/photos/s1928.jpg"
              alt="Basketball photography — quiet moment before the storm"
              ratio="2/3"
              caption="The Stories — before the storm"
            />
            <div>
              <p
                className="serif-accent"
                style={{ fontSize: "clamp(28px, 3.6vw, 62px)", lineHeight: 1.15, marginBottom: 28 }}
              >
                Every possession has a before and after. The dunk is the sentence.
                The silence around it is the story.
              </p>
              <p style={{ color: "var(--grey)", maxWidth: 460, fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>
                I spend as much time listening to people as I do shooting. The
                emotions — the doubt, the joy, the exhaustion — live outside the
                highlight reel.
              </p>
              <Link href="/stories" className="btn">
                The Stories — All Emotion
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ————— Selected Works ————— */}
      <section className="section section-black" id="works">
        <div className="container">
          <SectionHeading
            index="03"
            label="Selected Works"
            title={
              <>
                The frames <span className="outline">that matter</span>
              </>
            }
          />

          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <Link
                key={project.slug}
                href={`/works/${project.slug}`}
                className="work-feature"
                style={{ marginBottom: "clamp(70px, 10vh, 130px)" }}
              >
                <Photo
                  src={project.cover}
                  alt={project.images[0]?.alt ?? project.title}
                  ratio="16/9"
                  caption={project.tagline}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    gap: 32,
                    flexWrap: "wrap",
                    marginTop: 32,
                  }}
                >
                  <div>
                    <h3
                      className="display"
                      style={{ fontSize: "clamp(48px, 7vw, 140px)" }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ color: "var(--grey)", marginTop: 16, maxWidth: 460 }}>
                      {project.description}
                    </p>
                  </div>
                  <span className="label">View project</span>
                </div>
              </Link>
            ))}

          <div style={{ textAlign: "center", marginTop: "clamp(60px, 8vh, 100px)" }}>
            <Link href="/selected-works" className="btn">
              Selected Works — Archive
            </Link>
          </div>
        </div>
      </section>

      {/* ————— Personal statement ————— */}
      <section className="section section-charcoal">
        <div className="container">
          <p
            className="serif-accent"
            style={{ fontSize: "clamp(36px, 5.6vw, 96px)", lineHeight: 1.12, maxWidth: 1100 }}
          >
            “I don&apos;t photograph basketball. I photograph what it feels like
            to fly.”
          </p>
          <p style={{ marginTop: 40, color: "var(--grey)", maxWidth: 560, fontSize: 15, lineHeight: 1.8 }}>
            — {photographer.firstName}, the photographer
          </p>
        </div>
      </section>

      {/* ————— Contact invitation ————— */}
      <section className="section section-black cta" id="contact">
        <div className="container">
          <span className="label" style={{ justifyContent: "center" }}>
            <span>04 — Contact</span>
          </span>
          <h2 className="display cta-title">
            Have a team.
            <br />
            Have an <span style={{ color: "var(--grey)" }}>athlete.</span>
            <br />
            Have a story?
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
            Commissions, pres shoots, documentary work, brand stories. If it
            happens in basketball, I want to be there.
          </p>
          <Link href="/contact" className="btn">
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
