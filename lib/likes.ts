export const LIKES_KEY = "tlf-likes";
export const LIKES_EVENT = "tlf-likes-changed";

export function readLikes(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LIKES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function toggleLike(src: string): boolean {
  const current = readLikes();
  const next = current.includes(src)
    ? current.filter((s) => s !== src)
    : [...current, src];
  try {
    window.localStorage.setItem(LIKES_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent(LIKES_EVENT, { detail: next }));
  return next.includes(src);
}

export function subscribeLikes(cb: (likes: string[]) => void): () => void {
  const onCustom = (e: Event) => {
    const detail = (e as CustomEvent<string[]>).detail;
    cb(Array.isArray(detail) ? detail : readLikes());
  };
  const onStorage = () => cb(readLikes());
  window.addEventListener(LIKES_EVENT, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(LIKES_EVENT, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}
