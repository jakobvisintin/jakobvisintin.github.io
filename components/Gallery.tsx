"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import Lightbox from "@/components/Lightbox";
import type { GalleryImage } from "@/lib/projects";

interface GalleryProps {
  images: GalleryImage[];
  firstFullBleed?: boolean;
}

export default function Gallery({ images, firstFullBleed = false }: GalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div className={`gallery-grid ${firstFullBleed ? "has-fullbleed" : ""}`}>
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
            onOpen={() => setLightbox(i)}
          />
        ))}
      </div>
      {lightbox !== null ? (
        <Lightbox
          images={images}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={setLightbox}
        />
      ) : null}
    </>
  );
}
