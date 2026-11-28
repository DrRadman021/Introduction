import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/Reveal";
import { toFa } from "@/lib/utils";

interface CounterProps {
  to: number;
  suffix?: string;
  duration?: number;
}

/** Counts up once, the first time it enters the viewport. */
export function Counter({ to, suffix = "", duration = 1.2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView) return;

    if (reduce) {
      setValue(to);
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className="num">
      {toFa(value)}
      {suffix ? <span className="text-[0.72em] text-muted">{suffix}</span> : null}
    </span>
  );
}
