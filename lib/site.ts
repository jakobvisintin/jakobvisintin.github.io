/**
 * Central site identity & content configuration.
 * TODO: Replace placeholder photographer information with the real details.
 */

import type { TranslationKey } from "@/lib/i18n";

export const site = {
  title: "Jakob Visintin — Basketball Photography",
  tagline: "Cinematic stills from the world of basketball",
  photographer: {
    // Photographer identity.
    firstName: "Jakob",
    lastName: "Visintin",
    fullName: "Jakob Visintin",
    // PLACEHOLDER — real zone / age to be confirmed by the photographer.
    location: "Italy / Slovenia",
    age: 16,
  },
  meta: {
    description:
      "Cinematic basketball photography by Jakob Visintin. Action, atmosphere and intimate stories from the world of basketball.",
    author: "Jakob Visintin",
    keywords: ["basketball photography", "sports photography", "cinematic photography", "player stories"],
  },
};

export const photographer = site.photographer;

export const navLinks: Array<{ label: TranslationKey; href: string }> = [
  { label: "nav.home", href: "/" },
  { label: "nav.myWork", href: "/selected-works" },
  { label: "nav.aboutMe", href: "/about" },
  { label: "nav.contact", href: "/contact" },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/visintin.jakob/" },
  { label: "YouTube", href: "https://www.youtube.com/@JakobVisintin-jv" },
];

export const instagram = {
  handle: "visintin.jakob",
  profileUrl: "https://www.instagram.com/visintin.jakob/",
  /**
   * Live Instagram feed embed.
   * Create a free widget (e.g. snapwidget.com), then paste its iframe URL here.
   * Leave empty to show the profile preview card instead.
   */
  embedUrl: "",
};

export const contact = {
  email: "jakob.visintin.dev@gmail.com",
  // PLACEHOLDER — replace with the photographer's real details.
  phone: "+00 000 000 000",
  availability: "Open for team, athlete & organisation commissions",
};
