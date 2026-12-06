"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpIcon } from "lucide-react";

/** Inertial smooth scrolling (skipped for reduced-motion users) and a back-to-top button. */
export function SmoothScroll() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce
      ? null
      : new Lenis({ autoRaf: true, anchors: { offset: -88 }, autoToggle: true, lerp: 0.09, wheelMultiplier: 0.9 });
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 1.5);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      lenis?.destroy();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {showTop ? (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full border border-border bg-background/80 shadow-xl backdrop-blur-xl transition-colors hover:bg-primary hover:text-primary-foreground sm:right-8 sm:bottom-8"
        >
          <ArrowUpIcon className="size-5" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
