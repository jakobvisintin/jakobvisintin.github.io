import type { Metadata } from "next";
import FavoritesGallery from "@/components/FavoritesGallery";

export const metadata: Metadata = {
  title: "Favourites",
  description: "The photographs you liked, kept in your browser.",
};

export default function FavoritesPage() {
  return (
    <section
      className="section section-black"
      style={{ paddingTop: "calc(var(--nav-h) + 40px)", minHeight: "70vh" }}
    >
      <div className="container">
        <FavoritesGallery />
      </div>
    </section>
  );
}
