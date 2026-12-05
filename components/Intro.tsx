"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Monogram from "@/components/Monogram";
import { photographer } from "@/lib/site";

const TITLE = photographer.fullName.toUpperCase();

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"play" | "out">("play");
  const [skip, setSkip] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const skipFlag = sessionStorage.getItem("tlf-intro-skip");
    if (reduced || skipFlag) {
      setSkip(true);
      return;
    }
    const t = window.setTimeout(() => setPhase("out"), 3400);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase === "out") {
      const t = window.setTimeout(() => doneRef.current(), 1700);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  if (skip) return null;

  const leaving = phase === "out";

  return (
    <motion.div
      className="intro-overlay"
      initial={false}
      animate={{
        opacity: leaving ? 0 : 1,
        scale: leaving ? 1.05 : 1,
      }}
      transition={{ duration: leaving ? 1.4 : 1.6, ease: EASE }}
    >
      <div className="intro-inner">
        <motion.div
          className="intro-mono"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <Monogram className="intro-mono-svg" />
        </motion.div>
        <h1 className="intro-title" aria-label={TITLE}>
          <span className="mask-line">
            <span>{TITLE}</span>
          </span>
        </h1>
        <div className="intro-sub">
          <span className="label" style={{ justifyContent: "center" }}>
            Cinematic Basketball Photography
          </span>
        </div>
      </div>
      <button type="button" className="intro-skip" onClick={() => setPhase("out")}>
        Skip intro
      </button>
    </motion.div>
  );
}
