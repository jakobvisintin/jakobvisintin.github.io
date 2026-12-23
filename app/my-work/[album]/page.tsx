import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { readdirSync } from "node:fs";
import path from "node:path";
import WordBackground from "@/components/WordBackground";
import Photo from "@/components/Photo";
import Localized from "@/components/Localized";
import Gallery from "@/components/Gallery";
import { albums, albumGroups, getAlbum, type GalleryImage } from "@/lib/projects";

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
  const base = "https://jakobvisintin.pntr.dev";
  const ogImage = `${base}${info.cover}`;
  return {
    title: info.title,
    description: `Basketball photography album ${info.title} (${info.subtitle}) by Jakob Visintin.`,
    alternates: { canonical: `/my-work/${info.slug}/` },
    openGraph: {
      title: `${info.title} (${info.subtitle}) — Jakob Visintin`,
      description: `Basketball photography by Jakob Visintin · @visintin.jakob on Instagram · ${info.subtitle}.`,
      url: `${base}/my-work/${info.slug}/`,
      siteName: "Jakob Visintin",
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, alt: `${info.title} album cover` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${info.title} (${info.subtitle}) — Jakob Visintin`,
      description: "Basketball photography by Jakob Visintin · @visintin.jakob on Instagram.",
      images: [ogImage],
    },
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

  const hero = images.find((image) => image.src === info.hero);
  const main = hero ?? images[0];
  const rest = images.filter((image) => image.src !== main.src);

  const groups = (albumGroups[album] ?? [])
    .map((group) => ({
      ...group,
      images: rest.filter((image) => {
        const match = image.src.match(/(\d+)\.[a-z]+$/i);
        const n = match ? Number(match[1]) : 0;
        return n >= group.min && n <= group.max;
      }),
    }))
    .filter((group) => group.images.length > 0);

  const index = albums.findIndex((a) => a.slug === album);
  const prev = albums[(index - 1 + albums.length) % albums.length];
  const next = albums[(index + 1) % albums.length];

  return (
    <>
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
          <Photo src={main.src} alt={main.alt} ratio={info.heroRatio ?? "16/9"} priority />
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
          {groups.length > 0 ? (
            groups.map((group) => (
              <div key={group.title} style={{ marginBottom: "clamp(56px, 9vh, 110px)" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 16,
                    borderBottom: "1px solid var(--line)",
                    paddingBottom: 12,
                    marginBottom: 24,
                  }}
                >
                  <h2
                    className="display"
                    style={{ fontSize: "clamp(28px, 4vw, 56px)" }}
                  >
                    {group.title}
                  </h2>
                  <span className="label">{group.images.length}</span>
                </div>
                <p className="label" style={{ marginBottom: 24 }}>
                  <span>
                    <Localized k={group.venueKey} as="span" /> · {group.date}
                  </span>
                </p>
                <Gallery images={group.images} variant="grid" natural masonry />
              </div>
            ))
          ) : (
            <Gallery images={rest} variant="grid" natural masonry />
          )}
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
          <p className="label" style={{ marginTop: 48, justifyContent: "center" }}>
            <span>
              © Jakob Visintin. <Localized k="footer.rights" as="span" />
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
