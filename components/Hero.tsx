"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { photographer } from "@/lib/site";
import BackdropSlideshow from "@/components/BackdropSlideshow";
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
        <BackdropSlideshow color framed />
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
