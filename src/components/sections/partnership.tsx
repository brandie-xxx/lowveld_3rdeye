import Image from "next/image";
import { Reveal } from "@/components/reveal";

const pillars = [
  {
    lead: "Lowveld Events",
    text: "Event design, production and on-the-day delivery.",
  },
  {
    lead: "Third Eye Africa",
    text: "HR, strategy and business consulting expertise.",
  },
];

export function Partnership() {
  return (
    <section
      id="partnership"
      className="relative isolate mx-2 my-12 overflow-hidden rounded-[2rem] bg-forest-ink py-20 text-white sm:mx-3 sm:my-16 sm:py-24"
    >
      <Image src="/images/partnership.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-center" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,oklch(0.16_0.03_160/0.92)_0%,oklch(0.16_0.03_160/0.78)_50%,oklch(0.16_0.03_160/0.6)_100%)]"
      />
      <div className="shell-inset grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow text-leaf dark:text-leaf">The Partnership</p>
          <h2 className="mt-4 text-4xl leading-[1.05] tracking-tight sm:text-5xl">One Team</h2>
          <p className="mt-6 text-base leading-relaxed text-white/70">
            Lowveld Events runs the event. Third Eye Africa brings the HR and strategy depth, so every programme is
            built around what HR leaders actually need.
          </p>
        </Reveal>

        <Reveal as="dl" delay={0.1} className="list-rows-dark self-end">
          {pillars.map((p) => (
            <div key={p.lead} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-6">
              <dt className="font-heading text-2xl font-semibold tracking-[-0.03em]">{p.lead}</dt>
              <dd className="leading-relaxed text-white/65">{p.text}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
