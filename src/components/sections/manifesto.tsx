import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";

/** The two partner marks, side by side, between the Global Day and Services. */
export function Manifesto() {
  return (
    <Reveal
      as="section"
      id="manifesto"
      aria-label="Lowveld Events in partnership with Third Eye Africa"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="flex items-center justify-center gap-6 border-y border-border py-10 sm:gap-10">
        <LowveldLogo variant="horizontal" className="h-10 w-auto sm:h-12" />
        <span aria-hidden className="h-10 w-px bg-border sm:h-12" />
        <ThirdEyeLogo className="h-auto w-32 sm:w-40" />
      </div>
    </Reveal>
  );
}
