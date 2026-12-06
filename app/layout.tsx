import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import type { CSSProperties } from "react";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import ScrollTitles from "@/components/ScrollTitles";
import { LanguageProvider } from "@/components/LanguageProvider";
import { asset } from "@/lib/asset";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "700"],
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
      className={`${sora.className} ${manrope.className}`}
      style={
        {
          "--font-sora": sora.style.fontFamily,
          "--font-manrope": manrope.style.fontFamily,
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
