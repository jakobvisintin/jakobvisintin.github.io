import type { Metadata } from "next";
import Link from "next/link";
import { contact, socials } from "@/lib/site";
import Localized from "@/components/Localized";
import WordBackground from "@/components/WordBackground";
import InstagramCard from "@/components/InstagramCard";
import EmailLink from "@/components/EmailLink";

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
          <Localized k="section.contact" as="span" />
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
        <Localized
          k="contact.paragraph"
          as="p"
          style={{
            maxWidth: 560,
            margin: "0 auto 56px",
            color: "var(--grey)",
            fontSize: 15,
            lineHeight: 1.8,
            textAlign: "center",
          }}
        />

        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 80 }}>
          <EmailLink className="btn fx-9" email={contact.email} subject="Photography enquiry">
            <span className="btn-label">{contact.email}</span>
          </EmailLink>
          <Link href="/about" className="btn fx-9">
            <Localized k="contact.moreAbout" as="span" className="btn-label" />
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
              <Localized k="contact.availability" as="span" />
            </p>
            <Localized k="contact.availabilityValue" as="p" style={{ fontSize: 14, color: "var(--offwhite)" }} />
          </div>
          <div>
            <p className="label" style={{ marginBottom: 14 }}>
              <Localized k="contact.email" as="span" />
            </p>
            <EmailLink
              email={contact.email}
              subject="Photography enquiry"
              style={{
                fontSize: 14,
                color: "var(--offwhite)",
                textDecoration: "underline",
                textUnderlineOffset: 3,
                wordBreak: "break-word",
              }}
            >
              {contact.email}
            </EmailLink>
          </div>
          <div>
            <p className="label" style={{ marginBottom: 14 }}>
              <Localized k="contact.location" as="span" />
            </p>
            <p style={{ fontSize: 14, color: "var(--offwhite)" }}>
              <Localized k="hero.location" as="span" />
            </p>
          </div>
        </div>

        <div style={{ marginTop: 80 }}>
          <p className="label" style={{ justifyContent: "center", marginBottom: 28 }}>
            <Localized k="contact.elsewhere" as="span" />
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
