import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** A 2px red line at the very top, scaled to page scroll progress. */
export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-right bg-accent"
      style={{ scaleX }}
    />
  );
}
