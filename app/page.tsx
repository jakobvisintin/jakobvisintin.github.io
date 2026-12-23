"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import FilmRoll from "@/components/FilmRoll";
import { useLanguage } from "@/components/LanguageProvider";
import { albums, type GalleryImage } from "@/lib/projects";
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

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />
      <FilmRoll frames={frames} />

      <section className="section section-black home-index">
        <div className="container">
          <div className="home-index-head">
            <span className="label">Index / {String(albums.length).padStart(2, "0")}</span>
            <span className="label">2025 – 2026</span>
          </div>

          {albums.map((album, i) => (
            <Link key={album.slug} href={`/my-work/${album.slug}`} className="home-index-row">
              <span className="home-index-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="home-index-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(album.cover)} alt="" loading="lazy" />
              </span>
              <span className="display home-index-title">{album.title}</span>
              <span className="home-index-arrow" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </Link>
          ))}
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
