"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { backdropImages } from "@/lib/projects";
import { asset } from "@/lib/asset";

/**
 * Fixed photographic slideshow sitting behind every page.
 * Because it is fixed, the sections scroll over it like tinted glass.
 */
export default function PageBackdrop() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (backdropImages.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % backdropImages.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const current = backdropImages[index];
  if (!current) return null;

  return (
    <div className="page-backdrop" aria-hidden="true">
      <AnimatePresence>
        <motion.img
          key={current.src}
          src={asset(current.src)}
          alt=""
          className="page-backdrop-img"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>
      <div className="page-backdrop-tint" />
    </div>
  );
}
