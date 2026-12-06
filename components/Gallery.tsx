"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import Lightbox from "@/components/Lightbox";
import type { GalleryImage } from "@/lib/projects";

interface GalleryProps {
  images: GalleryImage[];
  firstFullBleed?: boolean;
  variant?: "grid" | "vertical";
  /** Optional full album used by the lightbox — clicking a teaser opens the whole album. */
  album?: GalleryImage[];
}

export default function Gallery({ images, firstFullBleed = false, variant = "vertical", album }: GalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const lightImages = album ?? images;

  const openIndex = (i: number) => {
    if (!album) return i;
    const found = album.findIndex((a) => a.src === images[i]?.src);
    return found === -1 ? i : found;
  };

  return (
    <>
      <div className={`gallery-grid ${firstFullBleed ? "has-fullbleed" : ""} ${variant === "vertical" ? "is-vertical" : ""}`}>
        {images.map((image, i) => (
          <Photo
            key={`${image.src}-${i}`}
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            meta={image.meta}
            ratio={image.ratio}
            interactive
            cursor="view"
            onOpen={() => setLightbox(openIndex(i))}
          />
        ))}
      </div>
      {lightbox !== null ? (
        <Lightbox
          images={lightImages}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={setLightbox}
        />
      ) : null}
    </>
  );
}
