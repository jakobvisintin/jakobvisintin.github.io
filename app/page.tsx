"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import FilmRoll from "@/components/FilmRoll";
import { useLanguage } from "@/components/LanguageProvider";
import type { GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { contact } from "@/lib/site";

const frames: GalleryImage[] = [
  { src: "/photos/Jadran/img0593.jpg", alt: "Basketball photography — Jadran", caption: "Jadran" },
  { src: "/photos/Dom/img0346.jpg", alt: "Basketball photography — Dom", caption: "Dom" },
  { src: "/photos/Buducnost/s2151.jpg", alt: "Basketball photography — Buducnost", caption: "Buducnost" },
  { src: "/photos/Jadran/img0948.jpg", alt: "Basketball photography — Jadran", caption: "Jadran" },
  { src: "/photos/Dom/img0074.jpg", alt: "Basketball photography — Dom", caption: "Dom" },
  { src: "/photos/Buducnost/s1970.jpg", alt: "Basketball photography — Buducnost", caption: "Buducnost" },
  { src: "/photos/Jadran/img0540.jpg", alt: "Basketball photography — Jadran", caption: "Jadran" },
  { src: "/photos/Dom/img0227.jpg", alt: "Basketball photography — Dom", caption: "Dom" },
  { src: "/photos/Buducnost/s2053.jpg", alt: "Basketball photography — Buducnost", caption: "Buducnost" },
];

const bestPictures = [
  { src: "/photos/Jadran/img2811.jpg", alt: "Jadran basketball photograph", href: "/my-work/jadran" },
  { src: "/photos/Dom/img0260.jpg", alt: "Dom basketball photograph", href: "/my-work/dom" },
  { src: "/photos/Buducnost/s1928.jpg", alt: "Buducnost basketball photograph", href: "/my-work/buducnost" },
  { src: "/photos/Jadran/img0948.jpg", alt: "Jadran basketball photograph", href: "/my-work/jadran" },
  { src: "/photos/Dom/img0346.jpg", alt: "Dom basketball photograph", href: "/my-work/dom" },
  { src: "/photos/Buducnost/s2151.jpg", alt: "Buducnost basketball photograph", href: "/my-work/buducnost" },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />
      <FilmRoll frames={frames} />

      <section className="section section-black home-gallery">
        <div className="container">
          <div className="home-gallery-head">
            <span className="label">Selected frames</span>
            <span className="label">{String(bestPictures.length).padStart(2, "0")}</span>
          </div>
          <div className="home-gallery-grid">
            {bestPictures.map((picture) => (
              <Link key={picture.src} href={picture.href} className="home-gallery-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(picture.src)} alt={picture.alt} loading="lazy" />
              </Link>
            ))}
          </div>
          <div className="home-gallery-cta">
            <Link href="/selected-works" className="btn fx-9">
              <span className="btn-label">{t("works.theWorks")}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-charcoal home-statement">
        <div className="container">
          <p className="label" style={{ marginBottom: 28 }}>
            <span>Studio</span>
          </p>
          <p className="display home-statement-title">{t("contact.availabilityValue")}</p>
          <div className="home-statement-links">
            <Link href="/contact" className="btn fx-9">
              <span className="btn-label">{t("contact.start")}</span>
            </Link>
            <a href={`mailto:${contact.email}`} className="btn fx-9">
              <span className="btn-label">{contact.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
