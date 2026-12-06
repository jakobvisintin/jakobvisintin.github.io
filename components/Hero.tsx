"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { photographer } from "@/lib/site";
import { asset } from "@/lib/asset";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const { t } = useLanguage();

  const name = photographer.fullName.toUpperCase();

  return (
    <section className="hero" ref={ref} id="top">
      <motion.div className="hero-img" style={{ y: reduced ? 0 : imgY }}>
        <motion.div
          initial={false}
          animate={reduced ? { scale: 1 } : { scale: 1 }}
          transition={{ duration: 30, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "absolute", inset: 0 }}
        >
          <Image
            src={asset("/photos/Jadran/img0593.jpg")}
            alt={`Cinematic basketball action photograph — ${photographer.fullName}`}
            fill
            priority
            sizes="100vw"
            className="hero-img-el"
          />
        </motion.div>
      </motion.div>
      <div className="hero-veil" />

      <div className="hero-top">
        <span className="label">{t("hero.basketball")}</span>
        <span className="label">{t("hero.location")}</span>
      </div>

      <div className="hero-content">
        <h1 className="display hero-title">
          <span className="mask-line">
            <span style={{ "--d": "0.7s" } as CSSProperties}>{name}</span>
          </span>
        </h1>

        <div className="hero-meta">
          <p className="hero-sub">{t("hero.subtitle")}</p>
          <div className="scroll-cue">
            <span>{t("hero.scroll")}</span>
            <div className="scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
