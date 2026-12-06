import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function Manifesto() {
  return (
    <Reveal as="section" id="manifesto" className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
      <h2 className="eyebrow">Who We Are</h2>
      <p className="mt-8 font-heading text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.15] font-semibold tracking-[-0.025em]">
        We only do HR events. Conferences, awards, masterclasses, forums and engagement days,{" "}
        <span className="accent-leaf">planned and run by one team</span> from the first brief to the last session.
      </p>
      <p className="mt-12 flex items-center gap-4 border-t border-border pt-6 text-sm text-muted-foreground">
        <Image src="/logos/lowveld-events-icon.svg" alt="" width={378} height={469} className="h-10 w-auto" />
        Lowveld Events, with Third Eye Africa Consulting Group
      </p>
    </Reveal>
  );
}
