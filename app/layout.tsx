import type { Metadata } from "next";
import { Anton, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import type { CSSProperties } from "react";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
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
  metadataBase: new URL("https://jakobvisintin.github.io/photography-portfolio"),
  title: {
    default: "Jakob Visintin — Basketball Photography",
    template: "%s — Jakob Visintin",
  },
  description:
    "Cinematic basketball photography by Jakob Visintin. Action, atmosphere and intimate stories from the world of basketball.",
  keywords: [
    "basketball photography",
    "sports photography",
    "cinematic photography",
    "player stories",
  ],
  authors: [{ name: "Jakob Visintin" }],
  creator: "Jakob Visintin",
  openGraph: {
    title: "Jakob Visintin — Basketball Photography",
    description:
      "Cinematic basketball photography — action, atmosphere and intimate stories.",
    type: "website",
    siteName: "Jakob Visintin",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jakob Visintin — Basketball Photography",
    description:
      "Cinematic basketball photography — action, atmosphere and intimate stories.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }],
  },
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
        <LanguageProvider>
          <ScrollTitles />
          <Nav />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
