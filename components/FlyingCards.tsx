"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { asset } from "@/lib/asset";

const rows = [
  [
    "/photos/Jadran/img0386.jpg",
    "/photos/Dom/img0260.jpg",
    "/photos/Buducnost/s1928.jpg",
    "/photos/Jadran/img0948.jpg",
    "/photos/Dom/img0074.jpg",
    "/photos/Buducnost/s1970.jpg",
  ],
  [
    "/photos/Buducnost/s2151.jpg",
    "/photos/Jadran/img2811.jpg",
    "/photos/Dom/img0346.jpg",
    "/photos/Buducnost/s2053.jpg",
    "/photos/Jadran/img0540.jpg",
    "/photos/Dom/img0227.jpg",
  ],
  [
    "/photos/Dom/img0346.jpg",
    "/photos/Buducnost/s1970.jpg",
    "/photos/Jadran/img0948.jpg",
    "/photos/Dom/img0260.jpg",
    "/photos/Buducnost/s1928.jpg",
    "/photos/Jadran/img0386.jpg",
  ],
];

function Row({
  images,
  progress,
  direction,
  speed,
}: {
  images: string[];
  progress: MotionValue<number>;
  direction: 1 | -1;
  speed: number;
}) {
  const x = useTransform(
    progress,
    [0, 1],
    direction === 1 ? [`-${speed}%`, `${speed * 0.4}%`] : [`${speed * 0.4}%`, `-${speed}%`],
  );

  return (
    <motion.div className="flying-row" style={{ x }}>
      {[...images, ...images].map((src, i) => (
        <div className="flying-card" key={`${src}-${i}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(src)} alt="" loading="lazy" />
        </div>
      ))}
    </motion.div>
  );
}

export default function FlyingCards() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className="flying-cards" aria-hidden="true">
      <Row images={rows[0]} progress={scrollYProgress} direction={-1} speed={40} />
      <Row images={rows[1]} progress={scrollYProgress} direction={1} speed={50} />
      <Row images={rows[2]} progress={scrollYProgress} direction={-1} speed={60} />
    </div>
  );
}
