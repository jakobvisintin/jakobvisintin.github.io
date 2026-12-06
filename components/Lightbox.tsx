"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";

interface LightboxProps {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const image = images[index];
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const prev = () => onNavigate((index - 1 + images.length) % images.length);
  const next = () => onNavigate((index + 1) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, images.length, onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={image.alt}
      >
        <div className="lightbox-top" onClick={(e) => e.stopPropagation()}>
          <button
            ref={closeRef}
            type="button"
            className="lightbox-btn"
            onClick={onClose}
            aria-label="Close image viewer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <span className="label" style={{ color: "var(--offwhite)" }}>
            <span>
              {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
          </span>
          <span style={{ width: 52 }} aria-hidden="true" />
        </div>

        <button
          type="button"
          className="lightbox-btn lightbox-nav prev"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Previous image"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M19 12H5M5 12l7-7m-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          className="lightbox-btn lightbox-nav next"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Next image"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </button>

        <motion.div
          className="lightbox-media"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.img
            className="lightbox-img"
            src={asset(image.src)}
            alt={image.alt}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
          <div>
            <div className="cap-title">{image.caption ?? image.alt}</div>
          </div>
          <div className="cap-meta">{image.meta ?? "Basketball Photography"}</div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
