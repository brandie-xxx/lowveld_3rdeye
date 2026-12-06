"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const text =
  "We believe the best HR events feel *effortless.* That's because every detail behind them was anything but. From the first brief to the final session, we sweat the details so your people can *savour* the moment.";

// "savour" takes the Third Eye ember; "effortless" the Lowveld green.
const isEmberWord = (w: string) => w.includes("savour");

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const accent = word.startsWith("*");
  const ember = isEmberWord(word);
  const clean = word.replace(/\*/g, "");
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity, y }} className={cn("inline-block", accent && (ember ? "text-ember italic" : "text-forest italic dark:text-leaf"))}>
        {clean}
      </motion.span>
    </span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <section id="manifesto" className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="eyebrow">Our philosophy</p>
        <p
          ref={ref}
          className="mt-8 font-heading text-[clamp(2rem,4.6vw,4rem)] leading-[1.12] font-light tracking-[-0.02em] text-foreground"
          aria-label={text.replace(/\*/g, "")}
        >
          <span aria-hidden>
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </span>
        </p>
        <div className="mt-14 flex items-center gap-4">
          <Image src="/logos/lowveld-events-icon.svg" alt="" width={378} height={469} className="h-12 w-auto" />
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">The Lowveld Events promise</span>
        </div>
      </div>
    </section>
  );
}
