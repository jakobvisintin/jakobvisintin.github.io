import type { Metadata } from "next";
import { portraits } from "@/lib/projects";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Portraits",
  description:
    "Expressive basketball player portraits — the faces, the focus, the emotion of the game.",
};

export default function Portraits() {
  return (
    <section className="section section-black" style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}>
      <div className="container">
        <h1
          className="display"
          style={{ fontSize: "clamp(80px, 14vw, 280px)", marginBottom: 40 }}
        >
          Portraits
        </h1>
        <p
          className="serif-accent"
          style={{ fontSize: "clamp(24px, 3vw, 48px)", marginBottom: 56 }}
        >
          Faces in the game.
        </p>
      </div>
      <div className="container">
        <Gallery images={portraits} firstFullBleed />
      </div>
    </section>
  );
}
