/**
 * Prefixes public asset paths with an optional deployment base path.
 * Empty by default (the site is served from the domain root).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
