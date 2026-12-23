"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { albums } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { contact } from "@/lib/site";

const strip = [
  "/photos/Jadran/img2811.jpg",
  "/photos/Dom/img0260.jpg",
  "/photos/Buducnost/s2151.jpg",
  "/photos/Jadran/img0948.jpg",
  "/photos/Dom/img0074.jpg",
  "/photos/Buducnost/s1970.jpg",
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      {/* Masthead */}
      <section className="home-mast">
        <div className="container">
          <div className="home-mast-top">
            <span className="label">Basketball photography</span>
            <span className="label">Italy / Slovenia</span>
            <span className="label">Est. 2024</span>
          </div>

          <h1 className="display home-mast-title">
            Jakob
            <br />
            Visintin
          </h1>

          <div className="home-mast-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/photos/Jadran/img0593.jpg")}
              alt="Basketball photography by Jakob Visintin"
            />
            <span className="home-mast-caption">Jadran · Trieste</span>
          </div>
        </div>
      </section>

      {/* Album index */}
      <section className="section section-black home-albums">
        <div className="container">
          <div className="home-block-head">
            <h2 className="display">{t("nav.myWork")}</h2>
            <span className="label">{String(albums.length).padStart(2, "0")} collections</span>
          </div>

          {albums.map((album, i) => (
            <Link
              key={album.slug}
              href={`/my-work/${album.slug}`}
              className={`home-album-row ${i % 2 === 1 ? "is-right" : ""}`}
            >
              <div className="home-album-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(album.cover)} alt={`${album.title} gallery cover`} loading="lazy" />
              </div>
              <div className="home-album-info">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display">{album.title}</h3>
                <span className="label">View gallery →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Photo strip */}
      <section className="home-strip" aria-hidden="true">
        {strip.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={asset(src)} alt="" loading="lazy" />
        ))}
      </section>

      {/* Contact */}
      <section className="section section-charcoal home-contact">
        <div className="container">
          <p className="label" style={{ marginBottom: 16 }}>
            <span>Contact</span>
          </p>
          <a className="display home-contact-title" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <div className="home-contact-links">
            <a
              className="btn fx-9"
              href="https://www.instagram.com/visintin.jakob/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="btn-label">Instagram</span>
            </a>
            <a
              className="btn fx-9"
              href="https://www.youtube.com/@JakobVisintin-jv"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="btn-label">YouTube</span>
            </a>
            <a className="btn fx-9" href={`mailto:${contact.email}`}>
              <span className="btn-label">Mail</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
