"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number; as?: "div" | "li" };

/** Fades and lifts content into view once, as it scrolls into the viewport. */
export function Reveal({ delay = 0, y = 24, as = "div", ...props }: RevealProps) {
  const anim = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
  if (as === "li") return <motion.li {...anim} {...(props as HTMLMotionProps<"li">)} />;
  return <motion.div {...anim} {...props} />;
}
