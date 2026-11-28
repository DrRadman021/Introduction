import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/components/Reveal";
import { toFa } from "@/lib/utils";

interface SectionHeadProps {
  index: number;
  title: string;
  action?: ReactNode;
}

/** «۰۲ — نمونه‌کارها» with a hairline underneath. */
export function SectionHead({ index, title, action }: SectionHeadProps) {
  return (
    <div className="section-head">
      <p className="mono text-[11px] tracking-[0.06em] text-muted">
        <span className="text-accent-ink">{toFa(`0${index}`)}</span>
        <span aria-hidden="true"> — </span>
        {title}
      </p>
      {action}
    </div>
  );
}

/** A hand-drawn underline that draws itself once on mount. */
export function HandUnderline({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      <motion.path
        d="M3 9.5C38 4.5 92 3.5 217 6.2"
        stroke="#C8102E"
        strokeWidth="2"
        strokeLinecap="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.55, ease: EASE }}
      />
    </svg>
  );
}
