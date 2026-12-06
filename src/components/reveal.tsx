"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const tags = {
  div: motion.div,
  figure: motion.figure,
  h3: motion.h3,
  section: motion.section,
  header: motion.header,
  article: motion.article,
  ol: motion.ol,
  ul: motion.ul,
  li: motion.li,
  dl: motion.dl,
  p: motion.p,
  a: motion.a,
};

type Tag = keyof typeof tags;
type RevealProps<T extends Tag> = { as?: T; delay?: number; y?: number } & HTMLMotionProps<T>;

/**
 * Fades and lifts content into view once. Renders as the element itself (`as="ol"`, `as="article"`…)
 * so it never adds a wrapper of its own.
 */
export function Reveal<T extends Tag = "div">({ as, delay = 0, y = 24, ...props }: RevealProps<T>) {
  const Comp = tags[as ?? "div"] as React.ElementType;
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
