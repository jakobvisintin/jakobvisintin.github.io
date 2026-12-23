/**
 * Portfolio content structure.
 * Content lives here; presentation lives in components.
 * TODO: Replace placeholder copy and image metadata with the photographer's real narratives.
 */

export type ImageRatio = "3/2" | "2/3" | "1/1" | "16/9" | "4/5";

import type { TranslationKey } from "@/lib/i18n";

export interface GalleryImage {
  /** Image path, e.g. "/photos/Jadran/img0593.jpg" (real photography; swap paths to update the archive). */
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
  ratio?: ImageRatio;
}

export interface Album {
  slug: string;
  title: string;
  subtitle: string;
  /** Folder inside public/photos */
  folder: string;
  cover: string;
  hero: string;
  heroRatio?: ImageRatio;
  count: number;
  descriptionKey: TranslationKey;
}

export const albums: Album[] = [
  {
    slug: "jadran",
    title: "Jadran",
    subtitle: "The Gym",
    folder: "Jadran",
    cover: "/photos/Jadran/img2811.jpg",
    hero: "/photos/Jadran/img2413.jpg",
    heroRatio: "16/9",
    count: 75,
    descriptionKey: "album.jadran.desc",
  },
  {
    slug: "dom",
    title: "Dom",
    subtitle: "The Jerseys",
    folder: "Dom",
    cover: "/photos/Dom/img0260.jpg",
    hero: "/photos/Dom/img0260.jpg",
    heroRatio: "4/5",
    count: 24,
    descriptionKey: "album.dom.desc",
  },
  {
    slug: "buducnost",
    title: "Buducnost",
    subtitle: "The Personal",
    folder: "Buducnost",
    cover: "/photos/Buducnost/s2151.jpg",
    hero: "/photos/Buducnost/s2151.jpg",
    heroRatio: "4/5",
    count: 44,
    descriptionKey: "album.buducnost.desc",
  },
];

export const getAlbum = (slug: string) => albums.find((album) => album.slug === slug);

export interface GalleryCategory {
  labelKey: TranslationKey;
  value: string;
  images: GalleryImage[];
}

export const theGameCategories: GalleryCategory[] = [
  {
    labelKey: "category.action",
    value: "action",
    images: [
      { src: "/photos/Jadran/img0593.jpg", alt: "Basketball photography — in-game action", caption: "In-game action", ratio: "3/2" },
      { src: "/photos/Jadran/img0540.jpg", alt: "Basketball photography — in-game action", caption: "In-game action", ratio: "4/5" },
      { src: "/photos/Jadran/img0386.jpg", alt: "Basketball photography — in-game action", caption: "In-game action", ratio: "3/2" },
    ],
  },
  {
    labelKey: "category.competition",
    value: "competition",
    images: [
      { src: "/photos/Jadran/img0771.jpg", alt: "Basketball photography — competition", caption: "Competition", ratio: "3/2" },
      { src: "/photos/Jadran/img0850.jpg", alt: "Basketball photography — competition", caption: "Competition", ratio: "3/2" },
    ],
  },
  {
    labelKey: "category.arenas",
    value: "arenas",
    images: [
      { src: "/photos/Jadran/img0948.jpg", alt: "Basketball photography — arena atmosphere", caption: "Arena atmosphere", ratio: "3/2" },
    ],
  },
  {
    labelKey: "category.celebrations",
    value: "celebrations",
    images: [
      { src: "/photos/Jadran/img0960.jpg", alt: "Basketball photography — celebrations", caption: "Celebrations", ratio: "3/2" },
    ],
  },
  {
    labelKey: "category.team",
    value: "team",
    images: [
      { src: "/photos/Jadran/img0966.jpg", alt: "Basketball photography — team moments", caption: "Team moments", ratio: "3/2" },
    ],
  },
];

export const theStoryCategories: GalleryCategory[] = [
  {
    labelKey: "category.emotions",
    value: "emotions",
    images: [
      { src: "/photos/Jadran/img0386.jpg", alt: "Basketball photography — emotions", caption: "Emotions", ratio: "3/2" },
      { src: "/photos/Buducnost/s1970.jpg", alt: "Basketball photography — emotions", caption: "Emotions", ratio: "4/5" },
      { src: "/photos/Buducnost/s1979.jpg", alt: "Basketball photography — emotions", caption: "Emotions", ratio: "4/5" },
    ],
  },
  {
    labelKey: "category.details",
    value: "details",
    images: [
      { src: "/photos/Dom/img0364.jpg", alt: "Basketball photography — details", caption: "Details", ratio: "3/2" },
      { src: "/photos/Dom/img0214.jpg", alt: "Basketball photography — details", caption: "Details", ratio: "3/2" },
      { src: "/photos/Jadran/img0512.jpg", alt: "Basketball photography — details", caption: "Details", ratio: "3/2" },
    ],
  },
  {
    labelKey: "category.behind",
    value: "behind-the-scenes",
    images: [
      { src: "/photos/Dom/img0227.jpg", alt: "Basketball photography — behind the scenes", caption: "Behind the scenes", ratio: "4/5" },
      { src: "/photos/Jadran/img0540.jpg", alt: "Basketball photography — behind the scenes", caption: "Behind the scenes", ratio: "4/5" },
      { src: "/photos/Dom/img0253.jpg", alt: "Basketball photography — behind the scenes", caption: "Behind the scenes", ratio: "4/5" },
    ],
  },
  {
    labelKey: "category.human",
    value: "human-stories",
    images: [
      { src: "/photos/Dom/img0260.jpg", alt: "Basketball photography — human stories", caption: "Human stories", ratio: "4/5" },
      { src: "/photos/Jadran/img0614.jpg", alt: "Basketball photography — human stories", caption: "Human stories", ratio: "3/2" },
      { src: "/photos/Dom/img0214.jpg", alt: "Basketball photography — human stories", caption: "Human stories", ratio: "4/5" },
    ],
  },
];

/**
 * Similarity groups for the new work tab — "The Gym".
 * Divided by similarities: gym / action vs jerseys / uniform.
 */

export const theGym: GalleryImage[] = [
  { src: "/photos/Jadran/img0593.jpg", alt: "Basketball photography — the gym", caption: "The Gym — in-game action", ratio: "3/2" },
  { src: "/photos/Jadran/img0540.jpg", alt: "Basketball photography — the gym", caption: "The Gym — in-game action", ratio: "4/5" },
  { src: "/photos/Jadran/img0386.jpg", alt: "Basketball photography — the gym", caption: "The Gym — in-game action", ratio: "3/2" },
  { src: "/photos/Jadran/img0948.jpg", alt: "Basketball photography — the gym", caption: "The Gym — arena atmosphere", ratio: "3/2" },
];

export const theJerseys: GalleryImage[] = [
  { src: "/photos/Dom/img0074.jpg", alt: "Basketball photography — the jerseys", caption: "The Jerseys — portraits", ratio: "4/5" },
  { src: "/photos/Dom/img0095.jpg", alt: "Basketball photography — the jerseys", caption: "The Jerseys — portraits", ratio: "4/5" },
  { src: "/photos/Dom/img0130.jpg", alt: "Basketball photography — the jerseys", caption: "The Jerseys — portraits", ratio: "4/5" },
  { src: "/photos/Dom/img0145.jpg", alt: "Basketball photography — the jerseys", caption: "The Jerseys — portraits", ratio: "4/5" },
];

/**
 * Mega album for the main page — "TOP_IMAGES".
 * THE PHOTOGRAPHER manually curates the images for this slideshow.
 * No cropping: every image renders contained.
 */
export const topImages: GalleryImage[] = [
  { src: "/photos/Jadran/img0948.jpg", alt: "Basketball photography — Jadran, arena atmosphere", caption: "Jadran — arena atmosphere", ratio: "16/9" },
  { src: "/photos/Dom/img0253.jpg", alt: "Basketball photography — Dom, behind the scenes", caption: "Dom — behind the scenes", ratio: "16/9" },
  { src: "/photos/Buducnost/s1970.jpg", alt: "Basketball photography — Buducnost, emotions", caption: "Buducnost — emotions", ratio: "16/9" },
  { src: "/photos/Jadran/img0966.jpg", alt: "Basketball photography — Jadran, team moments", caption: "Jadran — team moments", ratio: "16/9" },
  { src: "/photos/Dom/img0364.jpg", alt: "Basketball photography — Dom, details", caption: "Dom — details", ratio: "16/9" },
  { src: "/photos/Buducnost/s2053.jpg", alt: "Basketball photography — Buducnost, behind the scenes", caption: "Buducnost — behind the scenes", ratio: "16/9" },
  { src: "/photos/Jadran/img0771.jpg", alt: "Basketball photography — Jadran, competition", caption: "Jadran — competition", ratio: "16/9" },
  { src: "/photos/Dom/img0227.jpg", alt: "Basketball photography — Dom, behind the scenes", caption: "Dom — behind the scenes", ratio: "16/9" },
  { src: "/photos/Buducnost/s2151.jpg", alt: "Basketball photography — Buducnost, human stories", caption: "Buducnost — human stories", ratio: "16/9" },
];

/**
 * Personal / stories album — mapped to the "Buducnost" folder.
 */
export const thePersonal: GalleryImage[] = [
  { src: "/photos/Buducnost/s1928.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s1930.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s1934.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s1949.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s1970.jpg", alt: "Basketball photography — personal", caption: "Personal — emotions", ratio: "4/5" },
  { src: "/photos/Buducnost/s1979.jpg", alt: "Basketball photography — personal", caption: "Personal — emotions", ratio: "4/5" },
  { src: "/photos/Buducnost/s1989.jpg", alt: "Basketball photography — personal", caption: "Personal — emotions", ratio: "4/5" },
  { src: "/photos/Buducnost/s2028.jpg", alt: "Basketball photography — personal", caption: "Personal — behind the scenes", ratio: "4/5" },
  { src: "/photos/Buducnost/s2053.jpg", alt: "Basketball photography — personal", caption: "Personal — behind the scenes", ratio: "4/5" },
  { src: "/photos/Buducnost/s2097.jpg", alt: "Basketball photography — personal", caption: "Personal — human stories", ratio: "4/5" },
  { src: "/photos/Buducnost/s2100.jpg", alt: "Basketball photography — personal", caption: "Personal — human stories", ratio: "4/5" },
  { src: "/photos/Buducnost/s2125.jpg", alt: "Basketball photography — personal", caption: "Personal — human stories", ratio: "4/5" },
  { src: "/photos/Buducnost/s2151.jpg", alt: "Basketball photography — personal", caption: "Personal — human stories", ratio: "4/5" },
  { src: "/photos/Buducnost/s2217.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s2266.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s2301.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s2362.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
  { src: "/photos/Buducnost/s2372.jpg", alt: "Basketball photography — personal", caption: "Personal — rituals before the noise", ratio: "4/5" },
];

/**
 * Hover-activated album slideshows on the home page.
 * Deliberately uses images that do not appear elsewhere on the home page.
 */
export const albumSlides: Record<string, GalleryImage[]> = {
  jadran: [
    { src: "/photos/Jadran/img0512.jpg", alt: "Basketball photography — Jadran" },
    { src: "/photos/Jadran/img0540.jpg", alt: "Basketball photography — Jadran" },
    { src: "/photos/Jadran/img0614.jpg", alt: "Basketball photography — Jadran" },
    { src: "/photos/Jadran/img0654.jpg", alt: "Basketball photography — Jadran" },
    { src: "/photos/Jadran/img0689.jpg", alt: "Basketball photography — Jadran" },
    { src: "/photos/Jadran/img0704.jpg", alt: "Basketball photography — Jadran" },
  ],
  dom: [
    { src: "/photos/Dom/img0074.jpg", alt: "Basketball photography — Dom" },
    { src: "/photos/Dom/img0095.jpg", alt: "Basketball photography — Dom" },
    { src: "/photos/Dom/img0130.jpg", alt: "Basketball photography — Dom" },
    { src: "/photos/Dom/img0145.jpg", alt: "Basketball photography — Dom" },
    { src: "/photos/Dom/img0152.jpg", alt: "Basketball photography — Dom" },
    { src: "/photos/Dom/img0191.jpg", alt: "Basketball photography — Dom" },
  ],
  buducnost: [
    { src: "/photos/Buducnost/s1930.jpg", alt: "Basketball photography — Buducnost" },
    { src: "/photos/Buducnost/s1934.jpg", alt: "Basketball photography — Buducnost" },
    { src: "/photos/Buducnost/s1949.jpg", alt: "Basketball photography — Buducnost" },
    { src: "/photos/Buducnost/s1979.jpg", alt: "Basketball photography — Buducnost" },
    { src: "/photos/Buducnost/s1989.jpg", alt: "Basketball photography — Buducnost" },
    { src: "/photos/Buducnost/s2028.jpg", alt: "Basketball photography — Buducnost" },
  ],
};

/**
 * Fixed slideshow behind every page. The sections scroll over it as tinted glass.
 * Images are chosen so they do not repeat the home page and album previews.
 */
export const backdropImages: GalleryImage[] = [
  { src: "/photos/Jadran/img3274.jpg", alt: "" },
  { src: "/photos/Jadran/img3284.jpg", alt: "" },
  { src: "/photos/Jadran/img3300.jpg", alt: "" },
  { src: "/photos/Jadran/img3305.jpg", alt: "" },
  { src: "/photos/Jadran/img3329.jpg", alt: "" },
  { src: "/photos/Jadran/img3334.jpg", alt: "" },
  { src: "/photos/Jadran/img3383.jpg", alt: "" },
  { src: "/photos/Jadran/img3409.jpg", alt: "" },
  { src: "/photos/Jadran/img3427.jpg", alt: "" },
  { src: "/photos/Jadran/img3439.jpg", alt: "" },
];

export interface AlbumGroup {
  /** Shown as-is in every language (team names, proper nouns). */
  title: string;
  venueKey: TranslationKey;
  date: string;
  /** Numeric range taken from the file name, e.g. img2413.jpg -> 2413. */
  min: number;
  max: number;
}

/**
 * Optional sub-galleries inside one album.
 * Jadran: the first game (img0xxx / img1xxx) and yesterday's set (img2xxx / img3xxx).
 */
export const albumGroups: Record<string, AlbumGroup[]> = {
  jadran: [
    { title: "Jadran - Pordenone", venueKey: "album.yesterday.venue", date: "06.12.2026", min: 2000, max: 3999 },
    { title: "Dinamo - Jadran", venueKey: "album.firstGame.venue", date: "31.10.2026", min: 0, max: 1999 },
  ],
};
