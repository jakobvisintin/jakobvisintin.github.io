import { useState } from "react";
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section className="section section-black" style={{ minHeight: "70vh" }}>
      <div className="container cta">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="label" style={{ justifyContent: "center" }}>
            <span>Error 404</span>
          </p>
          <h1 className="display cta-title">Lost in the Offense</h1>
          <p style={{ color: "var(--grey)", marginBottom: 48 }}>
            This frame doesn&apos;t exist. Let&apos;s get you back to the game.
          </p>
          <Link href="/" className="btn">
            Back to the Beginning
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

