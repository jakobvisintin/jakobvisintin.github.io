import type { Metadata } from "next";
import Link from "next/link";
import Localized from "@/components/Localized";
import MyWorkAlbums from "@/components/MyWorkAlbums";

export const metadata: Metadata = {
  title: "Selected Works",
  description:
    "The work — from the gym to the flight. Cinematic basketball photography: in-game action, arena atmosphere and the jerseys that carry the story.",
};

export default function SelectedWorks() {
  return (
    <>
      <section className="section section-black" style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}>
        <div className="container">
          <Localized k="section.projects" as="h2" className="display section-title" />

          {/* ————— My Work — the albums ————— */}
          <div style={{ paddingTop: "clamp(48px, 8vh, 96px)", paddingBottom: "clamp(140px, 20vh, 260px)" }}>
            <MyWorkAlbums />
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/selected-works#works" className="btn fx-9">
              <Localized k="works.theWorks" as="span" className="btn-label" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
