"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";

interface SlideshowProps {
  images: GalleryImage[];
  interval?: number;
}

export default function Slideshow({ images, interval = 6000 }: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = images[index];

  useEffect(() => {
    if (paused || images.length < 2) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => window.clearInterval(t);
  }, [paused, images.length, interval]);

  if (!current) return null;

  return (
    <div
      className="slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        key={current.src}
        className="slideshow-slide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="photo-fill">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(current.src)} alt={current.alt} className="photo-img" />
        </div>
      </motion.div>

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
  );
}
