import type { Metadata } from "next";
import { Anton, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import type { CSSProperties } from "react";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import CookieNotice from "@/components/CookieNotice";
import PageBackdrop from "@/components/PageBackdrop";
import ContactFab from "@/components/ContactFab";
import ScrollTitles from "@/components/ScrollTitles";
import { LanguageProvider } from "@/components/LanguageProvider";
import { asset } from "@/lib/asset";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jakobvisintin.chickenkiller.com"),
  title: {
    default: "Jakob Visintin (JV) — Basketball Photographer",
    template: "%s — Jakob Visintin",
  },
  description:
    "Official portfolio of Jakob Visintin (JV), basketball photographer based in Italy and Slovenia. Action, arena atmosphere and human stories from the game.",
  keywords: [
    "Jakob Visintin",
    "Jakob Visintin photography",
    "Jakob Visintin photographer",
    "Jakob Visintin basketball",
    "Visintin Jakob",
    "JV photography",
    "JV basketball photography",
    "basketball photographer Italy",
    "basketball photographer Slovenia",
    "basketball photography",
    "sports photography",
    "cinematic photography",
    "player stories",
  ],
  authors: [{ name: "Jakob Visintin", url: "https://jakobvisintin.chickenkiller.com" }],
  creator: "Jakob Visintin",
  publisher: "Jakob Visintin",
  category: "photography",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jakob Visintin (JV) — Basketball Photographer",
    description:
      "Cinematic basketball photography by Jakob Visintin (JV) · @visintin.jakob on Instagram · Italy / Slovenia.",
    type: "website",
    siteName: "Jakob Visintin",
    locale: "en_US",
    url: "/",
    images: [
      {
        url: "/photos/Jadran/img0593.jpg",
        width: 2000,
        height: 1333,
        alt: "Basketball photography by Jakob Visintin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jakob Visintin (JV) — Basketball Photographer",
    description:
      "Cinematic basketball photography by Jakob Visintin (JV) · @visintin.jakob on Instagram.",
    images: ["/photos/Jadran/img0593.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://jakobvisintin.chickenkiller.com/#person",
      name: "Jakob Visintin",
      alternateName: [
        "Jakob Visintin Photography",
        "JV",
        "JV Photography",
        "Visintin Jakob",
        "Jakob Visintin photographer",
      ],
      jobTitle: "Basketball Photographer",
      description:
        "Basketball photographer based in Italy and Slovenia, shooting action, arena atmosphere and human stories.",
      url: "https://jakobvisintin.chickenkiller.com/",
      image: "https://jakobvisintin.chickenkiller.com/photos/Jadran/img0593.jpg",
      email: "jakob.visintin.dev@gmail.com",
      sameAs: [
        "https://www.instagram.com/visintin.jakob/",
        "https://www.youtube.com/@JakobVisintin-jv",
      ],
      knowsAbout: [
        "Basketball photography",
        "Sports photography",
        "Portrait photography",
      ],
      address: [
        { "@type": "PostalAddress", addressCountry: "IT" },
        { "@type": "PostalAddress", addressCountry: "SI" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://jakobvisintin.chickenkiller.com/#website",
      url: "https://jakobvisintin.chickenkiller.com/",
      name: "Jakob Visintin",
      alternateName: "Jakob Visintin Basketball Photography",
      inLanguage: ["en", "it", "sl"],
      publisher: { "@id": "https://jakobvisintin.chickenkiller.com/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.className} ${inter.className} ${instrumentSerif.className}`}
      style={
        {
          "--font-anton": anton.style.fontFamily,
          "--font-inter": inter.style.fontFamily,
          "--font-instrument-serif": instrumentSerif.style.fontFamily,
        } as CSSProperties
      }
    >
      <body>
        <PageBackdrop />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <ScrollTitles />
          <Nav />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <CookieNotice />
          <ContactFab />
        </LanguageProvider>
      </body>
    </html>
  );
}
