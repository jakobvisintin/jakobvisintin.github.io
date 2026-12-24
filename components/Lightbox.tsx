"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { useLanguage } from "@/components/LanguageProvider";
import { readLikes, subscribeLikes, toggleLike } from "@/lib/likes";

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
  const { t } = useLanguage();
  const image = images[index];
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const prev = () => onNavigate((index - 1 + images.length) % images.length);
  const next = () => onNavigate((index + 1) % images.length);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!image) return;
    setLiked(readLikes().includes(image.src));
    return subscribeLikes((likes) => setLiked(likes.includes(image.src)));
  }, [image]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.dispatchEvent(new CustomEvent("tlf:scroll-lock", { detail: true }));
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.dispatchEvent(new CustomEvent("tlf:scroll-lock", { detail: false }));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, images.length, onClose]);

  useEffect(() => {
    if (!playing || images.length < 2) return;
    const timer = window.setInterval(() => {
      onNavigate((index + 1) % images.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [playing, index, images.length, onNavigate]);

  if (!image || !mounted) return null;

  const handleLike = () => {
    setLiked(toggleLike(image.src));
  };

  const share = async () => {
    const url = window.location.href.split("#")[0];
    const data = {
      title: "Jakob Visintin",
      text: "Jakob Visintin (@visintin.jakob) · Basketball photography",
      url,
    };
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={() => {
          if (swiped.current) {
            swiped.current = false;
            return;
          }
          onClose();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
          swiped.current = false;
        }}
        onTouchMove={(e) => {
          if (touchX.current === null) return;
          const dx = (e.touches[0]?.clientX ?? touchX.current) - touchX.current;
          if (Math.abs(dx) > 10) swiped.current = true;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) {
            if (dx > 0) prev();
            else next();
          }
        }}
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

        <div className="lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
          {images.map((thumb, i) => (
            <button
              key={`${thumb.src}-${i}`}
              type="button"
              className={`lightbox-thumb ${i === index ? "is-active" : ""}`}
              onClick={() => onNavigate(i)}
              aria-label={`Image ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(thumb.src)} alt="" loading="lazy" />
            </button>
          ))}
        </div>

        <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
          <div>
            <div className="cap-title">{image.caption ?? image.alt}</div>
          </div>
          <div className="cap-meta">{image.meta ?? "Basketball Photography"}</div>
        </div>

        <div className="lightbox-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="lightbox-action"
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={playing}
          >
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" />
                <rect x="14" y="5" width="4" height="14" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
            {playing ? t("lightbox.pause") : t("lightbox.play")}
          </button>

          <button
            type="button"
            className={`lightbox-action ${liked ? "is-liked" : ""}`}
            onClick={handleLike}
            aria-pressed={liked}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />
            </svg>
            {liked ? t("lightbox.liked") : t("lightbox.like")}
          </button>

          <a
            className="lightbox-action"
            href={asset(image.src)}
            download={image.src.split("/").pop()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19h16" />
            </svg>
            {t("lightbox.download")}
          </a>

          <button type="button" className="lightbox-action" onClick={share}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="2.5" />
              <circle cx="6" cy="12" r="2.5" />
              <circle cx="18" cy="19" r="2.5" />
              <path d="m8.2 10.8 7.6-4.2M8.2 13.2l7.6 4.2" />
            </svg>
            {copied ? t("lightbox.copied") : t("lightbox.share")}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
