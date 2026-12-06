"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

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
          <h1 className="display cta-title">{t("notFound.title")}</h1>
          <p style={{ color: "var(--grey)", marginBottom: 48 }}>{t("notFound.body")}</p>
          <Link href="/" className="btn fx-9">
            <span className="btn-label">{t("notFound.cta")}</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
