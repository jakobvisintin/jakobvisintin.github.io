"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import Photo from "@/components/Photo";
import type { GalleryImage } from "@/lib/projects";

interface AlbumCardProps {
  image: GalleryImage;
  album: GalleryImage[];
  title?: string;
  onHover?: () => void;
  href?: string;
}

export default function AlbumCard({ image, album, title, onHover, href }: AlbumCardProps) {
  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = r.width > 0 ? (e.clientX - r.left) / r.width - 0.5 : 0;
    const py = r.height > 0 ? (e.clientY - r.top) / r.height - 0.5 : 0;
    el.style.transform = `perspective(1000px) rotateY(${px * 10}deg) rotateX(${-py * 8}deg) scale(1.05)`;
  };

  const handleLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";
  };

  if (href) {
    return (
      <Link
        href={href}
        className="album-card album-preview"
        onMouseEnter={() => onHover?.()}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ textDecoration: "none", display: "block", color: "inherit" }}
      >
        <Photo
          src={image.src}
          alt={image.alt}
          caption={image.caption}
          ratio="2/3"
        />
        {title ? (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 16,
              marginTop: 16,
            }}
          >
            <span className="display" style={{ fontSize: "clamp(28px, 3vw, 48px)" }}>
              {title}
            </span>
          </div>
        ) : null}
      </Link>
    );
  }

  return (
    <div
      className="album-card"
      onMouseEnter={() => onHover?.()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Gallery images={[image]} album={album} variant="vertical" />
    </div>
  );
}
