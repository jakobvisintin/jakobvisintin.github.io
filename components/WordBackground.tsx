"use client";

import { useEffect, useRef, useState } from "react";

interface WordBackgroundProps {
  /** When set, the moving dots animate into this word. */
  word?: string;
  dotCount?: number;
  className?: string;
}

export default function WordBackground({ word, dotCount = 40, className }: WordBackgroundProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [dots, setDots] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const W = r.width || 800;
    const H = r.height || 400;
    const pad = Math.min(48, W * 0.07);
    const n = word ? word.length : dotCount;
    const step = Math.max(30, (W - pad * 2) / Math.max(1, n * 0.6));
    const next = Array.from({ length: n }, (_, i) => ({
      id: i,
      x: pad + i * step,
      y: H / 2 + (i % 2 === 0 ? 0 : -12),
    }));
    setDots(next);
  }, [word, dotCount]);

  return (
    <div ref={ref} className={`word-bg ${className ?? ""}`} aria-hidden="true">
      {dots.map((d) => (
        <span key={d.id} className="word-dot" style={{ left: `${d.x}px`, top: `${d.y}px` }} />
      ))}
    </div>
  );
}
