import BackdropSlideshow from "@/components/BackdropSlideshow";

/** Fixed, tinted slideshow behind every page; sections scroll over it as glass. */
export default function PageBackdrop() {
  return (
    <div className="page-backdrop" aria-hidden="true">
      <BackdropSlideshow />
    </div>
  );
}
