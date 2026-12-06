"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Exposes the current scroll velocity as a CSS variable so display type can
 * lean/stretch with the motion while staying sharp.
 */
export default function ScrollTitles() {
  const pathname = usePathname();

  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0;
    let raf = 0;
    const root = document.documentElement;

    const tick = () => {
      velocity *= 0.9;
      if (Math.abs(velocity) < 0.05) {
        root.style.setProperty("--scroll-velocity", "0");
        raf = 0;
        return;
      }
      root.style.setProperty("--scroll-velocity", velocity.toFixed(3));
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.max(16, now - lastT);
      const next = ((y - lastY) / dt) * 16;
      velocity = Math.max(-40, Math.min(40, next));
      lastY = y;
      lastT = now;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.style.setProperty("--scroll-velocity", "0");
    };
  }, [pathname]);

  return null;
}
