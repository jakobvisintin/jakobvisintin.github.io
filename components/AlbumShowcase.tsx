"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { albums, albumSlides } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { useLanguage } from "@/components/LanguageProvider";

const VISIBLE = 3;

export default function AlbumShowcase() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState(0);

  const album = albums[active];
  const slides = albumSlides[album.slug] ?? [];

  useEffect(() => {
    setIndex(0);
  }, [active]);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [active, slides.length]);

  const visible = Array.from(
    { length: Math.min(VISIBLE, slides.length) },
    (_, offset) => slides[(index + offset) % slides.length],
  );

  return (
    <section className="section section-charcoal album-showcase" id="albums">
      <div className="container">
        <div className="album-showcase-grid">
          <div className="album-showcase-text">
            <p className="label" style={{ marginBottom: 24 }}>
              <span>{t("albums.title")}</span>
            </p>
            {albums.map((entry, i) => (
              <button
                key={entry.slug}
                type="button"
                className={`album-showcase-word ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span className="display">{entry.title}</span>
              </button>
            ))}
            <div style={{ marginTop: 28 }}>
              <Link href={`/my-work/${album.slug}`} className="btn fx-9">
                <span className="btn-label">
                  {t("albums.view")} {album.title}
                </span>
              </Link>
            </div>
          </div>

          <div className="album-showcase-slides" aria-live="polite">
            {visible.map((image, slot) => (
              <div className="album-showcase-cell" key={slot}>
                <AnimatePresence>
                  <motion.img
                    key={image.src}
                    src={asset(image.src)}
                    alt={image.alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
