import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";

const pillars = [
  { lead: "Lowveld Events", text: "Creative direction, design and on-the-ground production." },
  { lead: "Third Eye Africa", text: "HR, strategy and business consulting expertise." },
];

export function Partnership() {
  return (
    <section id="partnership" className="px-2 py-12 sm:px-3 sm:py-16">
      <div className="relative isolate mx-auto max-w-[96rem] overflow-hidden rounded-[2.25rem] bg-forest-ink px-6 py-20 text-white sm:px-14 sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-32 size-[34rem] rounded-full bg-forest/60 blur-[120px]" />
          <div className="absolute -right-24 -bottom-40 size-[28rem] rounded-full bg-leaf/25 blur-3xl" />
          <div className="absolute right-[22%] bottom-[-8rem] size-64 rounded-full bg-ember/20 blur-3xl" />
          <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative flex flex-col items-center gap-10 sm:flex-row sm:justify-center sm:gap-6">
            {/* Lowveld Events leads: larger and first */}
            <div className="relative grid place-items-center">
              <span aria-hidden className="absolute size-72 animate-spin-slower rounded-full border border-dashed border-white/10" />
              <span aria-hidden className="absolute size-56 rounded-full bg-leaf/10 blur-2xl" />
              <LowveldLogo variant="stacked" tone="light" className="relative h-auto w-56 sm:w-60" />
            </div>
            <div aria-hidden className="relative flex h-10 w-10 items-center sm:h-px sm:w-20">
              <span className="hidden h-px w-full bg-gradient-to-r from-leaf/60 via-gold to-ember/60 sm:block" />
              <span className="absolute left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-white/15 bg-forest-ink font-heading text-xl font-light text-white/80">
                ×
              </span>
            </div>
            <div className="relative grid place-items-center">
              <span aria-hidden className="absolute size-52 rounded-full bg-ember/15 blur-2xl" />
              <ThirdEyeLogo tone="light" className="relative h-auto w-44 sm:w-48" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-leaf">The partnership</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-light sm:text-6xl">
              Creative production, <em className="text-gradient-ember not-italic">strategic depth.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Together we deliver events that are as well run as they are memorable, with the creativity to engage your delegates
              and the rigour to deliver on every promise.
            </p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <div key={p.lead} className="glass rounded-2xl p-5">
                  <dt className="font-heading text-xl">{p.lead}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-white/65">{p.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
