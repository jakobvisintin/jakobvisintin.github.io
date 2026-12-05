import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, projects } from "@/lib/projects";
import Photo from "@/components/Photo";
import Gallery from "@/components/Gallery";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project — The Last Frame" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== slug);
  const next = others[0];
  const prev = others[others.length - 1];

  return (
    <>
      <section
        className="section section-black"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}
      >
        <div className="container">
          <p className="label" style={{ marginBottom: 28 }}>
            <span>Project — {project.category}</span>
          </p>
          <h1
            className="display"
            style={{ fontSize: "clamp(72px, 12vw, 260px)", marginBottom: 28 }}
          >
            {project.title}
          </h1>
          <p
            className="serif-accent"
            style={{ fontSize: "clamp(24px, 3vw, 48px)", marginBottom: 48 }}
          >
            {project.tagline}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 32,
              borderTop: "1px solid var(--line)",
              paddingTop: 32,
              marginTop: 40,
            }}
          >
            {project.date ? (
              <div>
                <p className="label" style={{ marginBottom: 10 }}>
                  <span>Date</span>
                </p>
                <p style={{ fontSize: 14 }}>{project.date}</p>
              </div>
            ) : null}
            {project.location ? (
              <div>
                <p className="label" style={{ marginBottom: 10 }}>
                  <span>Location</span>
                </p>
                <p style={{ fontSize: 14 }}>{project.location}</p>
              </div>
            ) : null}
            {project.team ? (
              <div>
                <p className="label" style={{ marginBottom: 10 }}>
                  <span>Team / Event</span>
                </p>
                <p style={{ fontSize: 14 }}>{project.team}</p>
              </div>
            ) : null}
            <div>
              <p className="label" style={{ marginBottom: 10 }}>
                <span>Category</span>
              </p>
              <p style={{ fontSize: 14 }}>{project.category}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-black" style={{ paddingTop: 0 }}>
        <div className="container">
          <Photo
            src={project.cover}
            alt={project.images[0]?.alt ?? project.title}
            ratio="16/9"
            caption={project.tagline}
          />
        </div>
      </section>

      <section className="section section-black" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div style={{ maxWidth: 760 }}>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(22px, 2.8vw, 38px)",
                lineHeight: 1.35,
                marginBottom: 32,
              }}
            >
              {project.description}
            </p>
            <p style={{ color: "var(--grey)", fontSize: 15, lineHeight: 1.85 }}>
              PLACEHOLDER — editorial introduction for this project. Replace with
              the photographer's real project narrative.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-black" style={{ paddingTop: 0 }}>
        <div className="container">
          <Gallery images={project.images.slice(1)} />
        </div>
      </section>

      <section className="section section-black" style={{ paddingTop: 0 }}>
        <div className="container cta" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <p className="label" style={{ justifyContent: "center" }}>
            <span>More from the archive</span>
          </p>
          <h2 className="display" style={{ fontSize: "clamp(48px, 8vw, 160px)", margin: "24px 0 56px" }}>
            Keep watching.
          </h2>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            {prev ? (
              <Link href={`/works/${prev.slug}`} className="btn">
                ← {prev.title}
              </Link>
            ) : null}
            {next ? (
              <Link href={`/works/${next.slug}`} className="btn">
                {next.title} →
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
