/**
 * Central site identity & content configuration.
 * TODO: Replace placeholder photographer information with the real details.
 */

export const site = {
  title: "The Last Frame — Basketball Photography",
  tagline: "Cinematic stills from the world of basketball",
  photographer: {
    // PLACEHOLDER — replace with the photographer's real full name.
    fullName: "Jakob",
    firstName: "Jakob",
    lastName: "",
    location: "Somewhere Court-side",
  },
  meta: {
    description:
      "Cinematic basketball photography by Jakob. Action, atmosphere and intimate stories from the world of basketball.",
    author: "Jakob",
    keywords: ["basketball photography", "sports photography", "cinematic photography"],
  },
};

export const photographer = site.photographer;

export const navLinks = [
  { label: "The Game", href: "/the-game" },
  { label: "The Stories", href: "/stories" },
  { label: "Works", href: "/selected-works" },
  { label: "Portraits", href: "/portraits" },
  { label: "About", href: "/about" },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com/", placeholder: true },
  { label: "Twitter / X", href: "https://x.com/", placeholder: true },
  { label: "YouTube", href: "https://youtube.com/", placeholder: true },
];

export const contact = {
  email: "hello@jakob.photo",
  // PLACEHOLDER — replace with the photographer's real details.
  phone: "+00 000 000 000",
  availability: "Open for team, athlete & organisation commissions",
};
