import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function Manifesto() {
  return (
    <section id="manifesto" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Who we are</p>
          <p className="mt-8 font-heading text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.15] tracking-tight text-foreground">
            We only do HR events. Conferences, awards, masterclasses, forums and engagement days,{" "}
            <span className="accent-leaf">planned and run by one team</span> from the first brief to the last session.
          </p>
          <div className="mt-12 flex items-center gap-4 border-t border-border pt-6">
            <Image src="/logos/lowveld-events-icon.svg" alt="" width={378} height={469} className="h-10 w-auto" />
            <span className="text-sm text-muted-foreground">Lowveld Events, with Third Eye Africa Consulting Group</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
