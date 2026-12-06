import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { readdirSync } from "node:fs";
import path from "node:path";
import WordBackground from "@/components/WordBackground";
import Photo from "@/components/Photo";
import ScreenshotGuard from "@/components/ScreenshotGuard";
import Localized from "@/components/Localized";
import { albums, getAlbum, type GalleryImage } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return albums.map((album) => ({ album: album.slug }));
}

const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

/** Every photo of the folder, read from disk at build time. */
function folderImages(folder: string): GalleryImage[] {
  const dir = path.join(process.cwd(), "public", "photos", folder);
  return readdirSync(dir)
    .filter((file) => IMAGE_EXT.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, i) => ({
      src: `/photos/${folder}/${file}`,
      alt: `Basketball photography — ${folder} album, photo ${i + 1}`,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ album: string }>;
}): Promise<Metadata> {
  const { album } = await params;
  const info = getAlbum(album);
  if (!info) return { title: "Album not found" };
  return {
    title: info.title,
    description: `Basketball photography album ${info.title} (${info.subtitle}) by Jakob Visintin.`,
  };
}

export default async function MyWorkAlbum({
  params,
}: {
  params: Promise<{ album: string }>;
}) {
  const { album } = await params;
  const info = getAlbum(album);
  if (!info) notFound();

  const images = folderImages(info.folder);
  if (!images.length) notFound();

  const [main, ...rest] = images;

  const index = albums.findIndex((a) => a.slug === album);
  const prev = albums[(index - 1 + albums.length) % albums.length];
  const next = albums[(index + 1) % albums.length];

  return (
    <>
      <ScreenshotGuard />

      {/* Main photo with the title on top */}
      <section
        className="section section-black album-protected"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)", position: "relative" }}
      >
        <WordBackground word={info.title} />
        <div className="container" style={{ position: "relative" }}>
          <h1
            className="display"
            style={{ fontSize: "clamp(64px, 12vw, 240px)", marginBottom: 40 }}
          >
            {info.title}
          </h1>
          <Photo src={main.src} alt={main.alt} ratio="16/9" priority />
        </div>
      </section>

      {/* Every other photo of the folder, in a grid */}
      <section
        className="section section-black album-protected"
        style={{ paddingTop: 0, position: "relative" }}
      >
        <div className="container" style={{ position: "relative" }}>
          <p className="label" style={{ marginBottom: 32 }}>
            <span>
              {images.length} <Localized k="album.photographs" as="span" />
            </span>
          </p>
          <div className="gallery-grid is-masonry">
            {rest.map((image) => (
              <Photo key={image.src} src={image.src} alt={image.alt} ratio="auto" />
            ))}
          </div>
        </div>
      </section>

      {/* Previous / next album */}
      <section className="section section-black" style={{ paddingTop: 0, paddingBottom: "clamp(60px, 8vh, 100px)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 24,
              flexWrap: "wrap",
              borderTop: "1px solid var(--line)",
              paddingTop: "clamp(32px, 5vh, 56px)",
            }}
          >
            <Link href={`/my-work/${prev.slug}`} className="btn fx-9">
              <span className="btn-label">← {prev.title}</span>
            </Link>
            <Link href={`/my-work/${next.slug}`} className="btn fx-9">
              <span className="btn-label">{next.title} →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
