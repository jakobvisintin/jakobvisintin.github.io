import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/selected-works", label: "My Work" },
  { href: "/about", label: "About Me" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <nav aria-label="Footer">
          <ul style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-bottom">
          <span>© {year} Jakob Visintin. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
