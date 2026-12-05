import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Selected Works",
  description:
    "A curated selection of the photographer's strongest basketball photography projects.",
};

export default function SelectedWorks() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="section section-black" style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}>
      <div className="container">
        <SectionHeading
          index="03"
          label="Selected Works"
          title={
            <>
              The frames <span className="outline">that matter</span>
            </>
          }
        />

        {featured.map((project) => (
          <Link
            key={project.slug}
            href={`/works/${project.slug}`}
            className="work-feature"
            style={{ marginBottom: "clamp(70px, 10vh, 130px)" }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 9",
                overflow: "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.cover}
                alt={project.images[0]?.alt ?? project.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 32,
                flexWrap: "wrap",
                marginTop: 32,
              }}
            >
              <div>
                <h3 className="display" style={{ fontSize: "clamp(48px, 7vw, 140px)" }}>
                  {project.title}
                </h3>
                <p style={{ color: "var(--grey)", marginTop: 16, maxWidth: 460 }}>
                  {project.tagline} — {project.description}
                </p>
              </div>
              <span className="label">View project</span>
            </div>
          </Link>
        ))}

        <div>
          {rest.map((project) => (
            <Link
              key={project.slug}
              href={`/works/${project.slug}`}
              className="work-row"
            >
              <span className="work-row-title display">{project.title}</span>
              <span className="work-row-meta">
                <span>{project.tagline}</span>
                <span>{project.date}</span>
              </span>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "clamp(60px, 8vh, 100px)" }}>
          <Link href="/the-game" className="btn">
            Explore The Game
          </Link>
        </div>
      </div>
    </section>
  );
}
