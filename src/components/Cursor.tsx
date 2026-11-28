import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type CursorMode = "default" | "view" | "text";

/**
 * An 8px red dot with a 32px ring that trails behind on a spring. Over project
 * cards the ring grows to 48px and shows «دیدن». Fine pointers only.
 */
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 160, damping: 22, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 160, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!query.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest("input, textarea, select")) {
        setMode("text");
        return;
      }

      const carrier = target.closest<HTMLElement>("[data-cursor]");
      setMode(carrier?.dataset.cursor === "view" ? "view" : "default");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const hidden = !visible || mode === "text";
  const expanded = mode === "view";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95]">
      <motion.div
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x, y, width: 8, height: 8 }}
        animate={{
          opacity: hidden ? 0 : 1,
          scale: pressed ? 0.6 : 1,
        }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        className="absolute top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: expanded ? 48 : 32,
          height: expanded ? 48 : 32,
          opacity: hidden ? 0 : expanded ? 1 : 0.5,
          borderColor: expanded ? "rgba(200,16,46,0.8)" : "rgba(237,234,228,0.45)",
          backgroundColor: expanded ? "rgba(8,8,10,0.65)" : "rgba(8,8,10,0)",
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="fa-label text-[10px] text-text"
          animate={{ opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          دیدن
        </motion.span>
      </motion.div>
    </div>
  );
}
