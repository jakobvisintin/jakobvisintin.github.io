"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readLikes, subscribeLikes } from "@/lib/likes";

export default function FavoritesButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(readLikes().length);
    return subscribeLikes((likes) => setCount(likes.length));
  }, []);

  return (
    <Link
      href="/favorites"
      className="nav-icon-btn favorites-btn"
      aria-label={`Favourites${count ? ` (${count})` : ""}`}
      title="Favourites"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />
      </svg>
      {count ? <span className="favorites-count">{count}</span> : null}
    </Link>
  );
}
