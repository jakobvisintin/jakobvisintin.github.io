"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import FilmRoll from "@/components/FilmRoll";
import { useLanguage } from "@/components/LanguageProvider";
import { albums, type GalleryImage } from "@/lib/projects";
import { asset } from "@/lib/asset";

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

      <section className="section section-black home-albums">
        <div className="container">
          {albums.map((album) => (
            <Link key={album.slug} href={`/my-work/${album.slug}`} className="home-album">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(album.cover)}
                alt={`${album.title} gallery cover`}
                loading="lazy"
              />
              <span className="display">{album.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-charcoal home-contact">
        <div className="container">
          <Link href="/contact" className="display home-contact-link">
            {t("contact.start")}
          </Link>
        </div>
      </section>
    </>
  );
}
