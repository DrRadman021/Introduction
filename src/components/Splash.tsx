import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/Reveal";

const KEY = "jr-splash-seen";
let claimed = false;

/**
 * Decides once per page load. The `claimed` flag keeps React StrictMode's
 * double mount from swallowing the intro in development.
 */
function shouldShow(): boolean {
  if (claimed) return true;
  claimed = true;

  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, "1");
  } catch {
    return false;
  }

  return true;
}

/** 600ms monogram wipe on the first page load of a session. */
export function Splash() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => (reduce ? false : shouldShow()));

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1500);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (reduce || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050506]"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.62, delay: 0.38, ease: EASE }}
    >
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -8] }}
        transition={{ duration: 0.9, times: [0, 0.25, 0.65, 1], ease: EASE }}
      >
        <span className="mono border border-line-strong px-4 py-3 text-[15px] tracking-[0.18em] text-text">
          JR
        </span>
        <span className="mono text-[10px] tracking-[0.24em] text-muted/70 uppercase">
          Portfolio
        </span>
      </motion.div>
    </motion.div>
  );
}
