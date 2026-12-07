import Monogram from "@/components/Monogram";
import Localized from "@/components/Localized";
import { asset } from "@/lib/asset";
import { instagram } from "@/lib/site";

const previews = [
  { src: "/photos/Jadran/img0386.jpg", alt: "Basketball action" },
  { src: "/photos/Dom/img0260.jpg", alt: "Courtside portrait" },
  { src: "/photos/Buducnost/s1928.jpg", alt: "Behind the scenes" },
];

export default function InstagramCard() {
  return (
    <div className="ig-card">
      <a
        className="ig-head"
        href={instagram.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="ig-avatar">
          <Monogram />
        </span>
        <span>
          <span className="ig-handle">{instagram.handle}</span>
          <span className="ig-name">
            <Localized k="instagram.bio" as="span" />
          </span>
        </span>
      </a>

      {instagram.embedUrl ? (
        <iframe
          className="ig-embed"
          src={instagram.embedUrl}
          title="Instagram feed"
          loading="lazy"
          allow="encrypted-media"
        />
      ) : (
        <div className="ig-grid">
          {previews.map((preview) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={preview.src} src={asset(preview.src)} alt={preview.alt} loading="lazy" />
          ))}
        </div>
      )}

      <a
        className="ig-cta"
        href={instagram.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Localized k="instagram.follow" as="span" />
      </a>
    </div>
  );
}
