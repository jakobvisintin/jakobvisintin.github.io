"use client";

import { useState } from "react";
import WordBackground from "@/components/WordBackground";
import AlbumCard from "@/components/AlbumCard";
import { albums } from "@/lib/projects";

export default function MyWorkAlbums() {
  const [active, setActive] = useState(0);
  const word = albums[active]?.title;

  return (
    <div id="works" style={{ position: "relative", minHeight: "70vh", scrollMarginTop: "calc(var(--nav-h) + 24px)" }}>
      <WordBackground word={word} />
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "clamp(24px, 4vw, 64px)",
          alignItems: "start",
        }}
      >
        {albums.map((album, i) => {
          const image = {
            src: album.cover,
            alt: `Basketball photography — ${album.title} album cover`,
          };
          return (
            <AlbumCard
              key={album.slug}
              image={image}
              album={[image]}
              title={album.title}
              onHover={() => setActive(i)}
              href={`/my-work/${album.slug}`}
            />
          );
        })}
      </div>
    </div>
  );
}
