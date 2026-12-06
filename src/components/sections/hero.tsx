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
    reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <section id="top" className="relative p-2 sm:p-3">
      <div className="relative isolate flex h-[calc(100svh-1rem)] min-h-[620px] flex-col overflow-hidden rounded-[1.75rem] bg-forest-ink text-white sm:h-[calc(100svh-1.5rem)] sm:rounded-[2rem]">
        <div className="absolute inset-0 -z-10">
          <LowveldScene progress={scrollYProgress} />
        </div>
        {/* Legibility scrim */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-ink/85 via-forest-ink/40 to-transparent" />

        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-24 sm:px-10"
        >
          <motion.a
            href="#hr-day"
            {...fade(0.1)}
            className="inline-flex w-fit items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
          >
            <span className="rounded-full bg-ember px-2.5 py-0.5 font-mono text-xs text-white tabular-nums">20.05.27</span>
            {hrDay.name}
            <Arrow />
          </motion.a>

          <motion.h1
            {...fade(0.2)}
            className="mt-7 max-w-4xl text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.02] font-normal tracking-[-0.02em]"
          >
            HR events for the people who <span className="text-gold">look after people.</span>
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

        <div className="mx-auto flex w-full max-w-7xl items-end justify-end px-5 pb-6 sm:px-10 sm:pb-8">
          <div className="flex items-center gap-4 border-t border-white/20 pt-4">
            <span className="text-[0.65rem] tracking-[0.28em] text-white/60 uppercase">In partnership with</span>
            <ThirdEyeLogo tone="light" className="h-auto w-28 sm:w-32" />
          </div>
        </div>
      </div>
    </section>
  );
}
