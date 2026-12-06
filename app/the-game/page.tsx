import type { Metadata } from "next";
import { theGameCategories } from "@/lib/projects";
import Localized from "@/components/Localized";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "The Game",
  description:
    "Cinematic basketball action and atmosphere photography — the energy, the competition, the arenas, the celebrations.",
};

export default function TheGame() {
  return (
    <>
      <section
        className="section section-black"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}
      >
        <div className="container">
          <Localized
            k="section.theGame"
            as="h1"
            className="display"
            style={{ fontSize: "clamp(80px, 14vw, 280px)", marginBottom: 40 }}
          />
          <Localized
            k="theGame.subtitle"
            as="p"
            className="serif-accent"
            style={{ fontSize: "clamp(24px, 3vw, 48px)", marginBottom: 56 }}
          />
        </div>
        <div className="container">
          <Gallery
            images={theGameCategories[0].images}
            firstFullBleed
          />
        </div>
      </section>

      {theGameCategories.map((category) => (
        <section
          className="section section-black"
          key={category.value}
          style={{ paddingTop: 0, paddingBottom: 0 }}
        >
          <div className="container">
            <div
              className="eyebrow-row"
              style={{
                marginBottom: category.images.length > 1 ? 56 : 0,
              }}
            >
              <span className="label">
                <Localized k={category.labelKey} as="span" />
              </span>
              <span className="label">
                <span>
                  {String(category.images.length).padStart(2, "0")}{" "}
                  <Localized k="images.count" as="span" />
                </span>
              </span>
            </div>
            <Gallery images={category.images} />
          </div>
        </section>
      ))}
    </>
  );
}
