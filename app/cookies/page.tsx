import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookies and local storage used by Jakob Visintin's portfolio.",
};

export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy" updated="7 December 2026">
      <p>
        This site does not use cookies for tracking, advertising or analytics. It
        does not show personalised ads and does not share data with ad networks.
      </p>

      <h2>What is stored, and why</h2>
      <p>
        The site uses your browser&apos;s <strong>local storage</strong> (not
        cookies) for a few small preferences:
      </p>
      <ul>
        <li>
          <code>tlf-lang</code> — the language you picked (English, Italian or
          Slovenian).
        </li>
        <li>
          <code>tlf-text-size</code> — whether you enabled larger text.
        </li>
        <li>
          <code>tlf-cookie-notice</code> — remembers that you closed this notice.
        </li>
        <li>
          <code>tlf-album-warning</code> (session only) — avoids showing the album
          warning again in the same visit.
        </li>
      </ul>
      <p>
        These values never leave your device and are not sent to any server. They
        are not used to identify you.
      </p>

      <h2>Third-party infrastructure</h2>
      <p>
        The site is hosted on GitHub Pages and delivered through Cloudflare. Our
        CDN provider may set strictly necessary security cookies (for example
        Cloudflare&apos;s bot-management cookie) to protect the service. I do not
        control these cookies; check Cloudflare&apos;s and GitHub&apos;s cookie
        documentation for details.
      </p>

      <h2>How to clear them</h2>
      <p>
        You can delete local storage and cookies at any time from your browser
        settings (for example &quot;Clear browsing data&quot;). The site will keep
        working; your preferences will simply reset.
      </p>

      <h2>Questions</h2>
      <p>
        Write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    </LegalPage>
  );
}
