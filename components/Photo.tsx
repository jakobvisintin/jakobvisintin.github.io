"use client";

import { motion } from "framer-motion";
import type { ImageRatio } from "@/lib/projects";
import { asset } from "@/lib/asset";
import type { CSSProperties } from "react";

interface PhotoProps {
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
  /** Fixed aspect box, or "auto" to let the image keep its natural, uncropped height. */
  ratio?: ImageRatio | "auto";
  className?: string;
  priority?: boolean;
  interactive?: boolean;
  cursor?: "hover" | "view";
  onOpen?: () => void;
}

export default function Photo({
  src,
  alt,
  caption,
  meta,
  ratio = "3/2",
  className,
  priority = false,
  interactive = false,
  cursor = "hover",
  onOpen,
}: PhotoProps) {
  return (
    <figure
      className={`photo ${className ?? ""}`}
      data-cursor={interactive ? cursor : undefined}
      onClick={interactive && onOpen ? onOpen : undefined}
      style={
        interactive && onOpen
          ? { cursor: "pointer" } as CSSProperties
          : undefined
      }
      role={interactive && onOpen ? "button" : undefined}
      tabIndex={interactive && onOpen ? 0 : undefined}
      onKeyDown={
        interactive && onOpen
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen();
              }
            }
          : undefined
      }
      aria-label={interactive && onOpen ? "Open image viewer" : undefined}
    >
      <div className={`photo-media ${ratio === "auto" ? "" : `r-${ratio.replace("/", "-")}`}`}>
        <motion.div
          initial={{ opacity: 0, scale: 1.08, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className={ratio === "auto" ? "photo-natural" : "photo-fill"}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(src)}
            alt={alt}
            className="photo-img"
            loading={priority ? "eager" : "lazy"}
          />
        </motion.div>
      </div>
      {caption ? (
        <figcaption className="photo-caption">
          <span>{caption}</span>
          {meta ? <span>{meta}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
