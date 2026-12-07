import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for viewing and using Jakob Visintin's photography portfolio.",
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="7 December 2026">
      <p>
        By using this website you accept these terms. If you do not agree, please
        do not use the site.
      </p>

      <h2>Photographs and copyright</h2>
      <p>
        All photographs and text on this site are © Jakob Visintin, unless stated
        otherwise. All rights are reserved. You may view the work for personal,
        non-commercial purposes.
      </p>
      <p>
        You may download a photograph for personal, non-commercial reference
        using the download control on this site. You may not otherwise copy,
        screenshot, reproduce, edit, publish, sell or redistribute the
        photographs without written permission. Sharing a link to the site is
        always welcome. Album pages include a warning and technical measures
        against copying.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided &quot;as is&quot;. I try to keep it accurate and
        online, but I cannot guarantee that it will always be available or free of
        errors. Content may change without notice.
      </p>

      <h2>External links</h2>
      <p>
        Links to other sites (for example Instagram or YouTube) are provided for
        convenience. I am not responsible for their content or their privacy
        practices.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You may not attempt to disrupt the site, bypass its protections, scrape it
        at scale, or use its content in a way that infringes the photographer&apos;s
        rights or the rights of others.
      </p>

      <h2>Contact and commissions</h2>
      <p>
        For licensing, prints or commissions, write to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>. Nothing on this
        site is a binding offer for a service.
      </p>

      <h2>Changes</h2>
      <p>
        These terms may be updated from time to time. The date at the top shows
        the latest version.
      </p>
    </LegalPage>
  );
}
