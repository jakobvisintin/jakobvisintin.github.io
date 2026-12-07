import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const links = [
  { href: "/privacy", label: "footer.privacy" as const },
  { href: "/cookies", label: "footer.cookies" as const },
  { href: "/terms", label: "footer.terms" as const },
];

export default function LegalLinks() {
  const { t } = useLanguage();

  return (
    <ul style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="footer-link">
            {t(link.label)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
