"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";

function Frame({
  frame,
  index,
  total,
  progress,
}: {
  frame: GalleryImage;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;

  const local = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(local, [0, 0.5, 1], [1.02, 1.08, 1.16]);
  const fadeIn = index === 0 ? 1 : 0;
  const fadeOut = index === total - 1 ? 1 : 0;
  const opacity = useTransform(local, [0, 0.1, 0.9, 1], [fadeIn, 1, 1, fadeOut]);

  return (
    <motion.figure className="film-frame" style={{ scale, opacity }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(frame.src)}
        alt={frame.alt}
        loading={index < 2 ? "eager" : "lazy"}
      />
      <figcaption>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{frame.caption ?? ""}</span>
      </figcaption>
    </motion.figure>
  );
}

export default function FilmRoll({ frames }: { frames: GalleryImage[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={ref}
      className="film-roll"
      style={{ height: `${frames.length * 100}svh` }}
    >
      <div className="film-sticky">
        {frames.map((frame, index) => (
          <Frame
            key={`${frame.src}-${index}`}
            frame={frame}
            index={index}
            total={frames.length}
            progress={scrollYProgress}
          />
        ))}
        <div className="film-bar" aria-hidden="true">
          <motion.span style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </div>
  );
}
