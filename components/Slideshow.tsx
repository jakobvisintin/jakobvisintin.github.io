"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";

interface SlideshowProps {
  images: GalleryImage[];
  interval?: number;
  /** How many images are visible side by side. */
  visibleCount?: number;
}

export default function Slideshow({
  images,
  interval = 3000,
  visibleCount = 3,
}: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [paused, images.length, interval]);

  if (!images.length) return null;

  const visible = Array.from(
    { length: Math.min(visibleCount, images.length) },
    (_, offset) => images[(index + offset) % images.length],
  );

  return (
    <div
      className="slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="slideshow-stage">
        <div className="slideshow-row">
          {visible.map((image, slot) => (
            <div className="slideshow-cell" key={slot}>
              <AnimatePresence>
                <motion.img
                  key={image.src}
                  src={asset(image.src)}
                  alt={image.alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="slideshow-arrow is-prev"
          onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
          aria-label="Previous image"
        >
          ←
        </button>
        <button
          type="button"
          className="slideshow-arrow is-next"
          onClick={() => setIndex((i) => (i + 1) % images.length)}
          aria-label="Next image"
        >
          →
        </button>
      </div>

      <div className="slideshow-dots">
        {images.map((image, i) => (
          <button
            key={`${image.src}-${i}`}
            type="button"
            className={`slideshow-dot ${i === index ? "is-active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Top image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
