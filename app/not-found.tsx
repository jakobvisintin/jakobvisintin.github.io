import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section section-black" style={{ minHeight: "70vh" }}>
      <div className="container cta">
        <p className="label" style={{ justifyContent: "center" }}>
          <span>Error 404</span>
        </p>
        <h1 className="display cta-title">Lost in the Offense</h1>
        <p style={{ color: "var(--grey)", marginBottom: 48 }}>
          This frame doesn&apos;t exist. Let&apos;s get you back to the game.
        </p>
        <Link href="/" className="btn">
          Back to the Beginning
        </Link>
      </div>
    </section>
  );
}
