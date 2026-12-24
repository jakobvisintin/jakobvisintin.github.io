"use client";

import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { albums } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { contact } from "@/lib/site";

const strip = [
  "/photos/Jadran/img2811.jpg",
  "/photos/Dom/img0260.jpg",
  "/photos/Buducnost/s2151.jpg",
  "/photos/Jadran/img0948.jpg",
  "/photos/Dom/img0074.jpg",
  "/photos/Buducnost/s1970.jpg",
];

export default function Home() {
  const { t } = useLanguage();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const liftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerRef = useRef({ clientX: 0, clientY: 0 });
  const pickedRef = useRef<{
    index: number;
    p: number;
    phase: "picked" | "returning";
    x: number;
    y: number;
  } | null>(null);
  const metricsRef = useRef({
    r: 1.94 * 300,
    perspective: 6 * 300,
    liftZ: 2.23 * 300,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;

    const STEP = 30;
    const DURATION = 30000;
    const LIFT_SCALE = 1.12;

    const measure = () => {
      const w = frameRefs.current[0]?.offsetWidth || 300;
      metricsRef.current = {
        r: w * 1.94,
        perspective: w * 6,
        liftZ: w * 2.23,
      };
    };
    measure();
    window.addEventListener("resize", measure);

    const release = () => {
      const pick = pickedRef.current;
      if (pick && pick.phase === "picked") pick.phase = "returning";
    };
    window.addEventListener("blur", release);

    let raf = 0;
    let last = performance.now();
    const start = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - start) / 1000;
      const rot = (-(now - start) / DURATION) * 360;
      ring.style.transform = `rotateY(${rot}deg)`;

      const pick = pickedRef.current;
      if (pick) {
        const frame = frameRefs.current[pick.index];
        const lift = liftRefs.current[pick.index];
        if (frame && lift) {
          const { r, perspective, liftZ } = metricsRef.current;
          const { index, phase } = pick;
          const targetP = phase === "picked" ? 1 : 0;
          const rate = phase === "picked" ? 11 : 9;
          pick.p += (targetP - pick.p) * (1 - Math.exp(-rate * dt));

          const rect = stage.getBoundingClientRect();
          const localX = pointerRef.current.clientX - rect.left - rect.width / 2;
          const localY = pointerRef.current.clientY - rect.top - rect.height / 2;
          const depth = perspective / (perspective - liftZ);
          const follow = 1 - Math.exp(-14 * dt);
          if (phase === "picked") {
            pick.x += (localX / depth - pick.x) * follow;
            pick.y += (localY / depth - pick.y) * follow;
          }

          const p = pick.p;
          const beta = index * STEP + rot;
          const driftX = Math.sin(t * 0.9) * r * 0.022;
          const driftY = Math.cos(t * 1.15) * r * 0.018;
          const dx = (pick.x + driftX) * p;
          const dy = (pick.y + driftY) * p;
          const tiltY = Math.sin(t * 0.75) * 11 * p;
          const wobble = Math.sin(t * 0.95) * 2.4 * p;
          const scale = 1 + (LIFT_SCALE - 1) * p;

          lift.style.transform =
            `translateZ(${-r * p}px) rotateY(${-beta * p}deg) ` +
            `translate3d(${dx}px, ${dy}px, ${liftZ * p}px) ` +
            `rotateZ(${wobble}deg) rotateY(${tiltY}deg) scale(${scale})`;

          if (phase === "returning" && p < 0.012) {
            lift.style.transform = "";
            frame.classList.remove("is-picked");
            pickedRef.current = null;
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.removeEventListener("blur", release);
    };
  }, []);

  const startPick = (index: number, e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (pickedRef.current) return;
    const stage = stageRef.current;
    if (!stage) return;
    pointerRef.current = { clientX: e.clientX, clientY: e.clientY };
    const rect = stage.getBoundingClientRect();
    const { perspective, liftZ } = metricsRef.current;
    const depth = perspective / (perspective - liftZ);
    pickedRef.current = {
      index,
      p: 0,
      phase: "picked",
      x: (e.clientX - rect.left - rect.width / 2) / depth,
      y: (e.clientY - rect.top - rect.height / 2) / depth,
    };
    frameRefs.current[index]?.classList.add("is-picked");
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    pointerRef.current.clientX = e.clientX;
    pointerRef.current.clientY = e.clientY;
  };

  const handlePointerLeave = () => {
    const pick = pickedRef.current;
    if (pick && pick.phase === "picked") pick.phase = "returning";
  };

  return (
    <>
      {/* Masthead */}
      <section className="home-mast">
        <div className="container">
          <div className="home-mast-top">
            <span className="label">Basketball photography</span>
            <span className="label">Italy / Slovenia</span>
          </div>

          <h1 className="display home-mast-title">
            Jakob
            <br />
            Visintin
          </h1>

          <div className="home-mast-sub">
            <p className="home-mast-role">{t("home.role")}</p>
            <p>{t("home.support")}</p>
          </div>
        </div>
      </section>

      {/* Album index */}
      <section className="section section-black home-albums">
        <div className="container">
          <div className="home-block-head">
            <h2 className="display">{t("nav.myWork")}</h2>
            <span className="label">{String(albums.length).padStart(2, "0")} collections</span>
          </div>

          {albums.map((album, i) => (
            <Link
              key={album.slug}
              href={`/my-work/${album.slug}`}
              className={`home-album-row ${i % 2 === 1 ? "is-right" : ""}`}
            >
              <div className="home-album-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(album.cover)} alt={`${album.title} gallery cover`} loading="lazy" />
              </div>
              <div className="home-album-info">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display">{album.title}</h3>
                <span className="label">
                  {album.count} {t("album.photographs")}
                </span>
                <span className="label">View gallery →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Photographer intro */}
      <section className="section section-black home-intro">
        <div className="container home-intro-grid">
          <span className="label">About</span>
          <p className="display home-intro-text">{t("home.intro")}</p>
        </div>
      </section>

      {/* Photo strip — 3D lens barrel with hover pickup */}
      <section
        className="home-strip"
        aria-hidden="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="home-strip-stage" ref={stageRef}>
          <div className="home-strip-ring" ref={ringRef}>
            {[...strip, ...strip].map((src, i) => (
              <div
                className="home-strip-frame"
                key={`${src}-${i}`}
                style={{ "--i": i } as CSSProperties}
                ref={(el) => {
                  frameRefs.current[i] = el;
                }}
                onPointerEnter={(e) => startPick(i, e)}
              >
                <div
                  className="home-strip-lift"
                  ref={(el) => {
                    liftRefs.current[i] = el;
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(src)} alt="" loading="lazy" draggable={false} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section section-charcoal home-contact">
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>
            <span>Contact</span>
          </p>
          <p className="display home-contact-title">{t("home.project")}</p>
          <div className="home-contact-links">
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
          <a className="home-contact-email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      </section>
    </>
  );
}
