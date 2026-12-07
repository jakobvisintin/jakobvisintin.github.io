import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Jakob Visintin's photography portfolio handles personal data.",
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="7 December 2026">
      <p>
        This website is the photography portfolio of Jakob Visintin, a basketball
        photographer based in Italy and Slovenia. This policy explains what
        happens to personal data when you visit it.
      </p>

      <h2>Who is responsible</h2>
      <p>
        The person responsible for this website is Jakob Visintin. For any privacy
        question or request, write to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>

      <h2>What I collect</h2>
      <p>
        The site has no accounts, no forms, no newsletter, no advertising and no
        analytics or tracking scripts. I do not build profiles of visitors.
      </p>
      <ul>
        <li>
          <strong>Preferences stored on your device.</strong> Your language choice
          and text-size choice are saved in your browser&apos;s local storage. They
          stay on your device and are never sent to me. See the Cookie Policy.
        </li>
        <li>
          <strong>Technical data from hosting.</strong> The site is served through
          GitHub Pages (GitHub, Inc.) with Cloudflare, Inc. providing DNS/CDN. Like
          any web host, they may process your IP address, browser information,
          the pages requested and timestamps in technical logs for security and
          delivery. I do not receive or use these logs to identify visitors.
        </li>
        <li>
          <strong>Email.</strong> If you write to me, I receive your email address
          and whatever you include in the message.
        </li>
      </ul>

      <h2>Why and on what basis</h2>
      <ul>
        <li>Serving the website securely: legitimate interest of the site operator, and the technical necessity of the hosting providers.</li>
        <li>Remembering your language and text size: strictly necessary for the feature, stored only on your device.</li>
        <li>Answering your email: based on your request and, where required, legitimate interest in replying.</li>
      </ul>

      <h2>How long it is kept</h2>
      <p>
        Preferences stay on your device until you clear them. Hosting logs are
        kept according to GitHub&apos;s and Cloudflare&apos;s policies. Emails are
        kept for as long as needed to answer and for ordinary correspondence, then
        deleted.
      </p>

      <h2>Sharing</h2>
      <p>
        I do not sell personal data. The only third parties involved are the
        hosting and network providers that deliver the site (GitHub and
        Cloudflare), which process technical data under their own terms and
        privacy policies. Data may be processed outside the European Union by
        those providers; they rely on their own transfer mechanisms.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the GDPR you have the right to access, correct, delete, restrict or
        object to the processing of your personal data, and to data portability
        where it applies. You can also complain to a supervisory authority in your
        country. To exercise a right, email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>

      <h2>Children</h2>
      <p>
        The site is not directed at children under 13 and I do not knowingly
        collect data from them.
      </p>

      <h2>Changes</h2>
      <p>
        I may update this policy as the site changes. The date at the top shows the
        latest version.
      </p>
    </LegalPage>
  );
}
