"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arrow } from "@/components/arrow";
import { ThirdEyeLogo } from "@/components/logo";
import { LowveldScene } from "@/components/scene/lowveld-scene";
import { hrDay } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  // Parallax from page scroll in pixels: exact at load, no layout measurement needed.
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [0, 900], [0, 1], { clamp: true });
  const contentY = useTransform(scrollY, [0, 900], [0, 120]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <section
      id="top"
      className="relative isolate m-2 flex h-[calc(100svh-1rem)] min-h-[620px] flex-col overflow-hidden rounded-[1.75rem] bg-forest-ink text-white before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-r before:from-forest-ink/85 before:via-forest-ink/40 before:to-transparent sm:m-3 sm:h-[calc(100svh-1.5rem)] sm:rounded-[2rem]"
    >
      <LowveldScene progress={scrollYProgress} className="absolute inset-0 -z-20" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-24 sm:px-10"
      >
        <motion.a
          href="#hr-day"
          {...fade(0.1)}
          className="inline-flex w-fit items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
        >
          <span className="rounded-full bg-ember-cta px-2.5 py-0.5 font-mono text-xs text-white tabular-nums">
            20/05/27
          </span>
          {hrDay.name}
          <Arrow />
        </motion.a>

        <motion.h1
          {...fade(0.2)}
          className="mt-7 max-w-6xl font-hero text-[clamp(2.2rem,4.8vw,4.4rem)] leading-[1.06] font-semibold tracking-[-0.02em]"
        >
          HR Events for the People Who <span className="text-gold">Look After People</span>
        </motion.h1>

        <motion.p {...fade(0.35)} className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
          Conferences, awards, masterclasses and engagement days for the people profession, planned and run end to end.
        </motion.p>

        <motion.div {...fade(0.5)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#tickets" className="btn-ember">
            HR Day 2027 tickets <Arrow />
          </a>
          <a href="#contact" data-intent="event" className="btn-outline-dark">
            Plan an HR event <Arrow />
          </a>
        </motion.div>
      </motion.div>

      <p className="mr-5 mb-32 font-sans flex items-center gap-4 self-end border-t border-white/20 pt-4 text-[0.65rem] tracking-[0.28em] text-white/60 uppercase sm:mr-10 sm:mb-36 xl:mr-[calc((100%-80rem)/2+2.5rem)]">
        In partnership with
        <ThirdEyeLogo tone="light" className="h-auto w-28 sm:w-32" />
      </p>
    </section>
  );
}
