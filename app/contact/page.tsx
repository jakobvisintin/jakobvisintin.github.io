import type { Metadata } from "next";
import Link from "next/link";
import { contact, socials, photographer } from "@/lib/site";
import Localized from "@/components/Localized";
import WordBackground from "@/components/WordBackground";
import InstagramCard from "@/components/InstagramCard";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Commission enquiries for basketball photography — teams, athletes, organisations, media and brands.",
};

export default function Contact() {
  return (
    <section className="section section-black cta" id="contact" style={{ position: "relative" }}>
      <WordBackground />
      <div className="container" style={{ position: "relative" }}>
        <span className="label" style={{ justifyContent: "center" }}>
          <span>Contact</span>
        </span>
        <h2 className="display cta-title">
          <Localized k="cta.line1" as="span" />
          <br />
          <span style={{ color: "var(--grey)" }}>
            <Localized k="cta.before2" as="span" />{" "}
            <Localized k="cta.accent" as="span" />
          </span>
          <br />
          <Localized k="cta.line3" as="span" />
        </h2>
        <p
          style={{
            maxWidth: 560,
            margin: "0 auto 56px",
            color: "var(--grey)",
            fontSize: 15,
            lineHeight: 1.8,
            textAlign: "center",
          }}
        >
          Commissions, pre-season shoots, game-day coverage, documentary work, brand
          stories. If it happens in basketball, I want to be there.
        </p>

        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 80 }}>
          <a className="btn" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <Link href="/about" className="btn">
            More About Me
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 40,
            borderTop: "1px solid var(--line)",
            paddingTop: 56,
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          <div>
            <p className="label" style={{ marginBottom: 14 }}>
              <span>Availability</span>
            </p>
            <p style={{ fontSize: 14, color: "var(--offwhite)" }}>{contact.availability}</p>
          </div>
          <div>
            <p className="label" style={{ marginBottom: 14 }}>
              <span>Email</span>
            </p>
            <a href={`mailto:${contact.email}`} style={{ fontSize: 14, color: "var(--offwhite)" }}>
              {contact.email}
            </a>
          </div>
          <div>
            <p className="label" style={{ marginBottom: 14 }}>
              <span>Location</span>
            </p>
            <p style={{ fontSize: 14, color: "var(--offwhite)" }}>{photographer.location}</p>
          </div>
        </div>

        <div style={{ marginTop: 80 }}>
          <p className="label" style={{ justifyContent: "center", marginBottom: 28 }}>
            <span>Elsewhere</span>
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
            <InstagramCard />
            <ul style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
              {socials
                .filter((social) => social.label !== "Instagram")
                .map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
