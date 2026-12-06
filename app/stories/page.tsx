import type { Metadata } from "next";
import { theStoryCategories } from "@/lib/projects";
import Localized from "@/components/Localized";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "The Moments",
  description:
    "Documentary basketball photography — emotions, details and behind-the-scenes human stories.",
};

export default function Stories() {
  return (
    <>
      <section
        className="section section-charcoal"
        style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}
      >
        <div className="container">
          <Localized
            k="section.theStories"
            as="h1"
            className="display"
            style={{ fontSize: "clamp(80px, 14vw, 280px)", marginBottom: 40 }}
          />
          <Localized
            k="stories.subtitle"
            as="p"
            className="serif-accent"
            style={{ fontSize: "clamp(24px, 3vw, 48px)", marginBottom: 56 }}
          />
        </div>
        <div className="container">
          <Gallery
            images={theStoryCategories[0].images}
            firstFullBleed
          />
        </div>
      </section>

      {theStoryCategories.map((category) => (
        <section
          className="section section-black"
          key={category.value}
          style={{ paddingTop: 0, paddingBottom: 0, background: "var(--charcoal)" }}
        >
          <div className="container">
            <div
              className="eyebrow-row"
              style={{ marginBottom: category.images.length > 1 ? 56 : 0 }}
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
