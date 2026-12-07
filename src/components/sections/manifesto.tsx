import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";

export function Manifesto() {
  return (
    <Reveal as="section" id="manifesto" className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
      <h2 className="eyebrow">Who We Are</h2>
      <p className="mt-8 font-heading text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.15] font-semibold tracking-[-0.025em]">
        We only do HR events. Conferences, awards, masterclasses, forums and engagement days,{" "}
        <span className="accent-leaf">planned and run by one team</span> from the first brief to the last session.
      </p>
      <div className="mt-12 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-5">
          <LowveldLogo variant="horizontal" className="h-9 w-auto" />
          <span aria-hidden className="h-8 w-px bg-border" />
          <ThirdEyeLogo className="h-auto w-28" />
        </p>
        <p className="text-sm text-muted-foreground">Lowveld Events, with Third Eye Africa Consulting Group</p>
      </div>
    </Reveal>
  );
}
