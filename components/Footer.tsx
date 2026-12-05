import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Link href="/" className="footer-big" aria-label="Back to top">
          The Last Frame
        </Link>
        <div className="footer-grid">
          <div>
            <p className="label">The Last Frame</p>
            <p style={{ marginTop: 16, maxWidth: 420, color: "var(--grey)", fontSize: 14 }}>
              Cinematic basketball photography. Action, atmosphere and intimate
              stories from the world of basketball.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <li>
                <Link href="/the-game" style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--offwhite)" }}>
                  The Game
                </Link>
              </li>
              <li>
                <Link href="/stories" style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--offwhite)" }}>
                  The Stories
                </Link>
              </li>
              <li>
                <Link href="/selected-works" style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--offwhite)" }}>
                  Works
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© MMXXV The Last Frame. All rights reserved.</span>
          <span>Made with obsession.</span>
        </div>
      </div>
    </footer>
  );
}
