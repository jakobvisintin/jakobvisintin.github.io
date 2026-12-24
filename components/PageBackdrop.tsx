"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import BackdropSlideshow from "@/components/BackdropSlideshow";

/**
 * Fixed photo backdrop. As you scroll down it zooms out, blurs and fades,
 * so the glass sections appear to move over a receding image.
 */
export default function PageBackdrop() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();

  // Animated filters on a full-screen fixed layer force expensive repaints on
  // every scroll frame. Scale + opacity stay on the compositor instead.
  const scale = useTransform(scrollYProgress, [0, 0.45], [1, 0.82]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.5]);

  return (
    <motion.div
      className="page-backdrop"
      aria-hidden="true"
      style={reduced ? undefined : { scale, opacity }}
    >
      <BackdropSlideshow />
    </motion.div>
  );
}
