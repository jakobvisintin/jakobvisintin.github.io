/**
 * Portfolio content structure.
 * Content lives here; presentation lives in components.
 * TODO: Replace placeholder copy and image metadata with the photographer's real narratives.
 */

export type ImageRatio = "3/2" | "2/3" | "1/1" | "16/9" | "4/5";

export interface GalleryImage {
  /** Image path, e.g. "/photos/img0593.jpg" (real photography; swap paths to update the archive). */
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
  ratio?: ImageRatio;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  date?: string;
  location?: string;
  team?: string;
  category: string;
  cover: string;
  images: GalleryImage[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "the-beginning",
    title: "The Beginning",
    tagline: "Rituals before the noise",
    description:
      "PLACEHOLDER — early personal work on devotion, ritual and the hours before tip-off. Replace with the photographer's real opening chapter.",
    date: "PLACEHOLDER — 2025",
    location: "PLACEHOLDER",
    category: "Personal",
    cover: "/photos/s2362.jpg",
    featured: true,
    images: [
      { src: "/photos/s1928.jpg", alt: "Basketball photography — early personal work", caption: "Rituals before the noise", ratio: "4/5" },
      { src: "/photos/s1930.jpg", alt: "Basketball photography — early personal work", caption: "Rituals before the noise", ratio: "4/5" },
      { src: "/photos/s1934.jpg", alt: "Basketball photography — early personal work", caption: "Rituals before the noise", ratio: "4/5" },
      { src: "/photos/s1949.jpg", alt: "Basketball photography — early personal work", caption: "Rituals before the noise", ratio: "4/5" },
    ],
  },
  {
    slug: "the-sky",
    title: "The Sky",
    tagline: "Flight above the rim",
    description:
      "PLACEHOLDER — exploration of flight, elevation and the split second before gravity remembers its job. Replace with real dunk and athletic work.",
    date: "PLACEHOLDER — 2025",
    location: "PLACEHOLDER",
    category: "Action",
    cover: "/photos/s2372.jpg",
    images: [
      { src: "/photos/img0512.jpg", alt: "Basketball photography — flight work", caption: "Flight above the rim", ratio: "3/2" },
      { src: "/photos/img0593.jpg", alt: "Basketball photography — flight work", caption: "Flight above the rim", ratio: "3/2" },
      { src: "/photos/img0386.jpg", alt: "Basketball photography — flight work", caption: "Flight above the rim", ratio: "3/2" },
    ],
  },
  {
    slug: "forty-minutes",
    title: "Forty Minutes",
    tagline: "The full story of a game",
    description:
      "PLACEHOLDER — single-game visual narrative. Replace with the photographer's real game-day sequences.",
    date: "PLACEHOLDER — 2025",
    location: "PLACEHOLDER",
    team: "PLACEHOLDER — team",
    category: "Game Day",
    cover: "/photos/img0540.jpg",
    images: [
      { src: "/photos/img0074.jpg", alt: "Basketball photography — game day", caption: "The full story of a game", ratio: "3/2" },
      { src: "/photos/s1930.jpg", alt: "Basketball photography — game day", caption: "The full story of a game", ratio: "4/5" },
      { src: "/photos/img0512.jpg", alt: "Basketball photography — game day", caption: "The full story of a game", ratio: "3/2" },
      { src: "/photos/s1928.jpg", alt: "Basketball photography — game day", caption: "The full story of a game", ratio: "4/5" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export interface GalleryCategory {
  label: string;
  value: string;
  images: GalleryImage[];
}

export const theGameCategories: GalleryCategory[] = [
  {
    label: "Action",
    value: "action",
    images: [
      { src: "/photos/img0593.jpg", alt: "Basketball photography — in-game action", caption: "In-game action", ratio: "3/2" },
      { src: "/photos/img0540.jpg", alt: "Basketball photography — in-game action", caption: "In-game action", ratio: "4/5" },
      { src: "/photos/img0386.jpg", alt: "Basketball photography — in-game action", caption: "In-game action", ratio: "3/2" },
    ],
  },
  {
    label: "Competition",
    value: "competition",
    images: [
      { src: "/photos/img0771.jpg", alt: "Basketball photography — competition", caption: "Competition", ratio: "3/2" },
      { src: "/photos/img0850.jpg", alt: "Basketball photography — competition", caption: "Competition", ratio: "3/2" },
    ],
  },
  {
    label: "Arenas",
    value: "arenas",
    images: [
      { src: "/photos/img0948.jpg", alt: "Basketball photography — arena atmosphere", caption: "Arena atmosphere", ratio: "3/2" },
    ],
  },
  {
    label: "Celebrations",
    value: "celebrations",
    images: [
      { src: "/photos/img0960.jpg", alt: "Basketball photography — celebrations", caption: "Celebrations", ratio: "3/2" },
    ],
  },
  {
    label: "Team Moments",
    value: "team",
    images: [
      { src: "/photos/img0966.jpg", alt: "Basketball photography — team moments", caption: "Team moments", ratio: "3/2" },
    ],
  },
];

export const theStoryCategories: GalleryCategory[] = [
  {
    label: "Portraits",
    value: "portraits",
    images: [
      { src: "/photos/s1928.jpg", alt: "Basketball photography — player portraits", caption: "Player portraits", ratio: "4/5" },
      { src: "/photos/s1930.jpg", alt: "Basketball photography — player portraits", caption: "Player portraits", ratio: "4/5" },
      { src: "/photos/s1934.jpg", alt: "Basketball photography — player portraits", caption: "Player portraits", ratio: "4/5" },
      { src: "/photos/s1949.jpg", alt: "Basketball photography — player portraits", caption: "Player portraits", ratio: "4/5" },
      { src: "/photos/s1970.jpg", alt: "Basketball photography — player portraits", caption: "Player portraits", ratio: "4/5" },
      { src: "/photos/s1979.jpg", alt: "Basketball photography — player portraits", caption: "Player portraits", ratio: "4/5" },
    ],
  },
  {
    label: "Emotions",
    value: "emotions",
    images: [
      { src: "/photos/img0386.jpg", alt: "Basketball photography — emotions", caption: "Emotions", ratio: "3/2" },
      { src: "/photos/s1970.jpg", alt: "Basketball photography — emotions", caption: "Emotions", ratio: "4/5" },
      { src: "/photos/s1979.jpg", alt: "Basketball photography — emotions", caption: "Emotions", ratio: "4/5" },
    ],
  },
  {
    label: "Details",
    value: "details",
    images: [
      { src: "/photos/img0364.jpg", alt: "Basketball photography — details", caption: "Details", ratio: "3/2" },
      { src: "/photos/s1989.jpg", alt: "Basketball photography — details", caption: "Details", ratio: "3/2" },
      { src: "/photos/img0512.jpg", alt: "Basketball photography — details", caption: "Details", ratio: "3/2" },
    ],
  },
  {
    label: "Behind the Scenes",
    value: "behind-the-scenes",
    images: [
      { src: "/photos/s2028.jpg", alt: "Basketball photography — behind the scenes", caption: "Behind the scenes", ratio: "4/5" },
      { src: "/photos/img0540.jpg", alt: "Basketball photography — behind the scenes", caption: "Behind the scenes", ratio: "4/5" },
      { src: "/photos/s2053.jpg", alt: "Basketball photography — behind the scenes", caption: "Behind the scenes", ratio: "4/5" },
    ],
  },
  {
    label: "Human Stories",
    value: "human-stories",
    images: [
      { src: "/photos/s2097.jpg", alt: "Basketball photography — human stories", caption: "Human stories", ratio: "4/5" },
      { src: "/photos/img0614.jpg", alt: "Basketball photography — human stories", caption: "Human stories", ratio: "3/2" },
      { src: "/photos/s2100.jpg", alt: "Basketball photography — human stories", caption: "Human stories", ratio: "4/5" },
    ],
  },
];

export const portraits: GalleryImage[] = [
  { src: "/photos/s1928.jpg", alt: "Basketball photography — player portrait", caption: "Portrait study", ratio: "4/5" },
  { src: "/photos/s1930.jpg", alt: "Basketball photography — player portrait", caption: "Portrait study", ratio: "4/5" },
  { src: "/photos/s1934.jpg", alt: "Basketball photography — player portrait", caption: "Portrait study", ratio: "4/5" },
  { src: "/photos/s1949.jpg", alt: "Basketball photography — player portrait", caption: "Portrait study", ratio: "4/5" },
  { src: "/photos/s1970.jpg", alt: "Basketball photography — player portrait", caption: "Portrait study", ratio: "4/5" },
  { src: "/photos/s1979.jpg", alt: "Basketball photography — player portrait", caption: "Portrait study", ratio: "4/5" },
];
