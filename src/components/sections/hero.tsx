"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThirdEyeLogo } from "@/components/logo";
import { LowveldScene } from "@/components/scene/lowveld-scene";

const words = ["HR summits", "HR awards", "masterclasses", "HR forums", "wellness days"];
const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative grid overflow-hidden pb-[0.1em]">
      {/* Reserve width for the longest word so the line never jumps */}
      <span className="invisible col-start-1 row-start-1 not-italic">masterclasses</span>
      <span className="invisible col-start-1 row-start-1 not-italic">wellness days</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease }}
          className="text-gradient-gold col-start-1 row-start-1 not-italic"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">HR summits, HR awards, masterclasses, HR forums and wellness days</span>
    </span>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  // Drive parallax from page scroll in pixels: exact at load, no layout measurement needed.
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [0, 900], [0, 1], { clamp: true });
  const contentY = useTransform(scrollY, [0, 900], [0, 160]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const sceneScale = useTransform(scrollY, [0, 900], [1, 1.12]);

  return (
    <section id="top" className="relative p-2 sm:p-3">
      <div className="relative isolate flex h-[calc(100svh-1rem)] min-h-[640px] flex-col overflow-hidden rounded-[1.75rem] bg-forest-ink text-white sm:h-[calc(100svh-1.5rem)] sm:rounded-[2.25rem]">
        {/* Scene */}
        <motion.div
          className="absolute inset-0 -z-10"
          style={{ scale: sceneScale }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease }}
        >
          <LowveldScene progress={scrollYProgress} />
        </motion.div>
        {/* Legibility scrims */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-ink/85 via-forest-ink/35 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-forest-ink/70 to-transparent" />

        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-24 sm:px-10"
        >
          <motion.a
            href="#hr-day"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="group glass inline-flex w-fit items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
          >
            <span className="rounded-full bg-ember px-2.5 py-1 font-mono text-[0.65rem] tracking-wider text-white uppercase">20.05.27</span>
            International HR Day Zimbabwe
            <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <h1 className="mt-7 max-w-6xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[1] font-light tracking-[-0.025em]">
            <Line delay={0.35}>Unforgettable</Line>
            <Line delay={0.5}>
              <RotatingWord />
            </Line>
            <Line delay={0.65}>rooted in the Lowveld.</Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            We plan and produce events for the people profession: HR conferences, awards, masterclasses and engagement days that leaders talk about long after the last session.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              asChild
              className="group h-13 rounded-full bg-white px-7 text-base text-forest-ink shadow-[0_10px_40px_-10px_rgb(255_200_120/0.6)] hover:bg-gold hover:text-forest-ink"
            >
              <a href="#contact" data-intent="event">
                Plan your event
                <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild variant="ghost" className="glass h-13 rounded-full px-7 text-base text-white hover:bg-white/20 hover:text-white">
              <a href="#hr-day">
                <span className="size-2 rounded-full bg-ember shadow-[0_0_12px_var(--color-ember)]" />
                HR Day 2027
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 pb-6 sm:px-10 sm:pb-8"
        >
          <a href="#manifesto" className="group flex items-center gap-3 text-xs tracking-[0.3em] text-white/70 uppercase">
            <span className="relative grid h-12 w-7 place-items-start justify-center overflow-hidden rounded-full border border-white/30 pt-2">
              <span className="block h-4 w-px animate-scroll-cue bg-white" />
            </span>
            <span className="hidden transition-colors group-hover:text-white sm:inline">Scroll to explore</span>
            <ArrowDownIcon className="size-4 sm:hidden" />
          </a>
          <div className="glass flex items-center gap-4 rounded-2xl px-4 py-3">
            <span className="hidden text-[0.65rem] tracking-[0.28em] text-white/70 uppercase sm:inline">In partnership with</span>
            <ThirdEyeLogo tone="light" className="h-auto w-28 sm:w-32" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
