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
      className="mx-2 my-12 backdrop-dawn rounded-[2rem] py-20 text-white sm:mx-3 sm:my-16 sm:py-24"
    >
      <div className="shell grid gap-12 sm:px-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow text-leaf dark:text-leaf">The Partnership</p>
          <h2 className="mt-4 text-4xl leading-[1.05] tracking-tight sm:text-5xl">Two Firms, One Team</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Lowveld Events runs the event. Third Eye Africa brings the HR and strategy depth, so every programme is
            built around what HR leaders actually need.
          </p>
        </Reveal>

        <Reveal as="dl" delay={0.1} className="list-rows-dark self-end">
          {pillars.map((p) => (
            <div key={p.lead} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-heading text-xl font-semibold">{p.lead}</dt>
              <dd className="leading-relaxed text-white/65">{p.text}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
