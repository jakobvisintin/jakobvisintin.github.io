"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { backdropImages } from "@/lib/projects";
import { asset } from "@/lib/asset";

interface BackdropSlideshowProps {
  /** Colour version (clear, no tint) for the hero. */
  color?: boolean;
  /** Show one smaller, fully visible photo with a shadow instead of a full-bleed cover. */
  framed?: boolean;
  interval?: number;
  className?: string;
}

export default function BackdropSlideshow({
  color = false,
  framed = false,
  interval = 6000,
  className,
}: BackdropSlideshowProps) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (backdropImages.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % backdropImages.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [interval]);

  const current = backdropImages[index];
  if (!current) return null;

  return (
    <div
      className={`backdrop-slideshow ${color ? "is-color" : ""} ${framed ? "is-framed" : ""} ${className ?? ""}`}
      aria-hidden="true"
    >
      <AnimatePresence>
        <motion.img
          key={current.src}
          src={asset(current.src)}
          alt=""
          className="backdrop-slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>
      {color ? null : <div className="page-backdrop-tint" />}
    </div>
  );
}
