/**
 * Prefixes public asset paths with the deployment base path.
 * Empty in local development, "/photography-portfolio" on GitHub Pages.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
