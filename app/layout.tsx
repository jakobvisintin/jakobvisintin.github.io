import type { Metadata } from "next";
import { Syne, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import type { CSSProperties } from "react";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import CookieNotice from "@/components/CookieNotice";
import PageBackdrop from "@/components/PageBackdrop";
import ContactFab from "@/components/ContactFab";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import { asset } from "@/lib/asset";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const archivoItalic = Archivo({
  subsets: ["latin"],
  weight: ["400"],
  style: "italic",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jakobvisintin.pntr.dev"),
  title: {
    default: "Jakob Visintin",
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
  authors: [{ name: "Jakob Visintin", url: "https://jakobvisintin.pntr.dev" }],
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
      "@id": "https://jakobvisintin.pntr.dev/#person",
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
      url: "https://jakobvisintin.pntr.dev/",
      image: "https://jakobvisintin.pntr.dev/photos/Jadran/img0593.jpg",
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
      "@id": "https://jakobvisintin.pntr.dev/#website",
      url: "https://jakobvisintin.pntr.dev/",
      name: "Jakob Visintin",
      alternateName: "Jakob Visintin Basketball Photography",
      inLanguage: ["en", "it", "sl"],
      publisher: { "@id": "https://jakobvisintin.pntr.dev/#person" },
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
      className={`${syne.className} ${archivo.className} ${archivoItalic.className} ${plexMono.className}`}
      style={
        {
          "--font-syne": syne.style.fontFamily,
          "--font-archivo": archivo.style.fontFamily,
          "--font-archivo-italic": archivoItalic.style.fontFamily,
          "--font-plex-mono": plexMono.style.fontFamily,
        } as CSSProperties
      }
    >
      <body>
        <PageBackdrop />
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <Nav />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <CookieNotice />
          <ContactFab />
        </LanguageProvider>
      </body>
    </html>
  );
}
