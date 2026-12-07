import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  updated: string;
  children: ReactNode;
}

export default function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <section
      className="section section-black"
      style={{ paddingTop: "calc(var(--nav-h) + 40px)" }}
    >
      <div className="container container-narrow legal">
        <h1
          className="display"
          style={{ fontSize: "clamp(48px, 9vw, 140px)", marginBottom: 16 }}
        >
          {title}
        </h1>
        <p className="label" style={{ marginBottom: 48 }}>
          <span>Last updated {updated}</span>
        </p>
        {children}
      </div>
    </section>
  );
}
