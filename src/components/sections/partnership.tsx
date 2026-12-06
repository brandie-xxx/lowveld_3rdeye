import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";

export function Partnership() {
  return (
    <section id="partnership" className="px-3 py-12 sm:px-5 sm:py-16">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-forest-ink px-6 py-20 text-white sm:px-14 sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-32 size-[30rem] rounded-full bg-forest blur-3xl" />
          <div className="absolute -right-24 -bottom-40 size-[26rem] rounded-full bg-leaf/25 blur-3xl" />
          <div className="absolute right-[18%] bottom-[-6rem] size-56 rounded-full bg-ember/15 blur-3xl" />
          <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center">
            {/* Lowveld Events leads: larger, first */}
            <LowveldLogo variant="stacked" tone="light" className="h-auto w-56 sm:w-64" />
            <span aria-hidden className="font-heading text-4xl font-light text-white/40">×</span>
            <ThirdEyeLogo tone="light" className="h-auto w-40 opacity-90 sm:w-44" />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-leaf">The partnership</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-normal sm:text-5xl">
              Creative production, <em className="text-leaf italic">strategic depth.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Lowveld Events brings the creativity and on-the-ground production. Third Eye Africa Consulting Group brings
              strategic and business expertise. Together, we deliver events that are as well run as they are memorable.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
