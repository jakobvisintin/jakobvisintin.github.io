export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jakobvisintin.chickenkiller.com";
  const routes = [
    { path: "/", priority: 1, changeFrequency: "monthly" as const },
    { path: "/the-game", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/stories", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/selected-works", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/my-work/jadran", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/my-work/dom", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/my-work/buducnost", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/cookies", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" as const },
  ];
  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
