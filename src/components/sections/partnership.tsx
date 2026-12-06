import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";

const pillars = [
  { lead: "Lowveld Events", text: "Event design, production and on-the-day delivery." },
  { lead: "Third Eye Africa", text: "HR, strategy and business consulting expertise." },
];

export function Partnership() {
  return (
    <section id="partnership" className="px-2 py-12 sm:px-3 sm:py-16">
      <div className="mx-auto max-w-[96rem] rounded-[2rem] bg-forest-ink px-6 py-20 text-white sm:px-14 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <Reveal className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-10">
            <LowveldLogo variant="stacked" tone="light" className="h-auto w-52 sm:w-56" />
            <span aria-hidden className="font-heading text-3xl text-white/40">×</span>
            <ThirdEyeLogo tone="light" className="h-auto w-44 sm:w-48" />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-leaf dark:text-leaf">The partnership</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-normal tracking-tight sm:text-5xl">two firms, one team.</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Lowveld Events runs the event. Third Eye Africa brings the HR and strategy depth, so every programme is built
              around what HR leaders actually need.
            </p>
            <dl className="list-rows-dark mt-10">
              {pillars.map((p) => (
                <div key={p.lead} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="font-heading text-xl">{p.lead}</dt>
                  <dd className="leading-relaxed text-white/65">{p.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
