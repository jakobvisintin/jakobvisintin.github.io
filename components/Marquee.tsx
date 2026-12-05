const ITEMS = ["The Game", "The Story", "The Flight", "The Ritual", "The Fight"];

export default function Marquee() {
  const row = (key: string) => (
    <div className="marquee-chunk" key={key} aria-hidden={key === "b"}>
      {ITEMS.map((item) => (
        <span className="marquee-item" key={item}>
          {item}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 0 L24 12 L12 24 L0 12 Z" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
