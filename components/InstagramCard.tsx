import Monogram from "@/components/Monogram";
import Localized from "@/components/Localized";
import { asset } from "@/lib/asset";

const previews = [
  { src: "/photos/Jadran/img0386.jpg", alt: "Basketball action" },
  { src: "/photos/Dom/img0260.jpg", alt: "Courtside portrait" },
  { src: "/photos/Buducnost/s1928.jpg", alt: "Behind the scenes" },
];

export default function InstagramCard() {
  return (
    <a
      className="ig-card"
      href="https://www.instagram.com/visintin.jakob/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram profile of Jakob Visintin"
    >
      <div className="ig-head">
        <span className="ig-avatar">
          <Monogram />
        </span>
        <span>
          <span className="ig-handle">visintin.jakob</span>
          <span className="ig-name">
            <Localized k="instagram.bio" as="span" />
          </span>
        </span>
      </div>
      <div className="ig-grid">
        {previews.map((preview) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={preview.src} src={asset(preview.src)} alt={preview.alt} loading="lazy" />
        ))}
      </div>
      <span className="ig-cta">
        <Localized k="instagram.follow" as="span" />
      </span>
    </a>
  );
}
