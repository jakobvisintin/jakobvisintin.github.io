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

  const scale = useTransform(scrollYProgress, [0, 0.45], [1, 0.82]);
  const filter = useTransform(scrollYProgress, [0, 0.45], ["blur(0px)", "blur(22px)"]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.5]);

  return (
    <motion.div
      className="page-backdrop"
      aria-hidden="true"
      style={reduced ? undefined : { scale, filter, opacity }}
    >
      <BackdropSlideshow />
    </motion.div>
  );
}
