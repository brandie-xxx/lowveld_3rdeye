"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { CompassIcon, PenToolIcon, SparklesIcon, WineIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";

const steps = [
  {
    icon: CompassIcon,
    title: "Discover",
    text: "We listen first: your objectives, your audience, your budget, and what you want people to take back to work.",
    tags: ["Objectives", "Audience", "Budget"],
  },
  {
    icon: PenToolIcon,
    title: "Design",
    text: "A programme, venue and speaker plan, with a transparent proposal you can sign off on with confidence.",
    tags: ["Programme", "Venue", "Proposal"],
  },
  {
    icon: SparklesIcon,
    title: "Produce",
    text: "We coordinate every supplier, timeline and detail so that nothing is left to chance.",
    tags: ["Speakers", "Registration", "Run-sheet"],
  },
  {
    icon: WineIcon,
    title: "Deliver",
    text: "On the day, our team runs the programme quietly in the background, so you can focus on your people.",
    tags: ["Check-in", "Coordination", "Debrief"],
  },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="process" className="relative bg-muted/50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-normal sm:text-5xl">
              A calm, <em className="text-gradient-brand not-italic">considered</em> process.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              Four clear stages, one dedicated team, and no surprises along the way. You always know what happens next.
            </p>
          </Reveal>
        </div>

        <ol ref={ref} className="relative space-y-6 pl-10 sm:pl-14">
          <li aria-hidden className="absolute top-2 bottom-2 left-[0.6rem] w-px bg-border sm:left-[1.1rem]">
            <motion.span style={{ scaleY }} className="absolute inset-0 origin-top bg-gradient-to-b from-leaf via-gold to-ember" />
          </li>
          {steps.map(({ icon: Icon, title, text, tags }, i) => (
            <Reveal as="li" key={title} delay={0.05} className="relative">
              <span className="absolute top-8 -left-10 grid size-5 place-items-center rounded-full border-2 border-leaf bg-background sm:-left-14 sm:size-9">
                <span className="hidden font-heading text-xs text-forest sm:block dark:text-leaf">{i + 1}</span>
              </span>
              <article className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:shadow-2xl hover:shadow-forest/10 sm:p-9">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-6 right-4 font-heading text-[8rem] leading-none font-light text-transparent [-webkit-text-stroke:1px_var(--color-border)] transition-transform duration-700 group-hover:-translate-y-2"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 text-3xl font-normal">{title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <li key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
