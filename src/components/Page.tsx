import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/components/Reveal";
import { Meta } from "@/components/Meta";

interface PageProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** Every route: meta, top offset for the fixed header, and the fade+rise. */
export function Page({ title, description, children }: PageProps) {
  const reduce = useReducedMotion();

  return (
    <>
      <Meta title={title} description={description} />
      <motion.main
        id="main"
        tabIndex={-1}
        className="min-h-[70vh] pt-16 outline-none"
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
        transition={{ duration: reduce ? 0 : 0.42, ease: EASE }}
      >
        {children}
      </motion.main>
    </>
  );
}
