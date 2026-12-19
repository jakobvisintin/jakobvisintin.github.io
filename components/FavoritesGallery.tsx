"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Photo from "@/components/Photo";
import Lightbox from "@/components/Lightbox";
import { useLanguage } from "@/components/LanguageProvider";
import { readLikes, subscribeLikes } from "@/lib/likes";
import type { GalleryImage } from "@/lib/projects";

export default function FavoritesGallery() {
  const { t } = useLanguage();
  const [likes, setLikes] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    setLikes(readLikes());
    return subscribeLikes(setLikes);
  }, []);

  const images: GalleryImage[] = likes.map((src, i) => ({
    src,
    alt: `Favourite photograph ${i + 1}`,
  }));

  return (
    <>
      <p className="label">
        <span>{t("favorites.label")}</span>
      </p>
      <h1 className="display section-title" style={{ marginBottom: 40 }}>
        {t("favorites.title")}
      </h1>

      {!mounted ? null : images.length === 0 ? (
        <p style={{ color: "var(--grey)", maxWidth: 520 }}>
          {t("favorites.empty")}{" "}
          <Link href="/selected-works" style={{ color: "var(--offwhite)", textDecoration: "underline" }}>
            {t("favorites.browse")}
          </Link>
        </p>
      ) : (
        <div className="gallery-grid is-masonry">
          {images.map((image, i) => (
            <Photo
              key={image.src}
              src={image.src}
              alt={image.alt}
              ratio="auto"
              interactive
              cursor="view"
              onOpen={() => setOpen(i)}
            />
          ))}
        </div>
      )}

      {open !== null && images[open] ? (
        <Lightbox
          images={images}
          index={open}
          onClose={() => setOpen(null)}
          onNavigate={setOpen}
        />
      ) : null}
    </>
  );
}
