import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    title: "Discover",
    text: "We listen first: your objectives, your audience, your budget, and what you want people to take back to work.",
    tags: "Objectives · Audience · Budget",
  },
  {
    title: "Design",
    text: "A programme, venue and speaker plan, with a transparent proposal you can sign off on with confidence.",
    tags: "Programme · Venue · Proposal",
  },
  {
    title: "Produce",
    text: "We coordinate every supplier, timeline and detail so that nothing is left to chance.",
    tags: "Speakers · Registration · Run-sheet",
  },
  {
    title: "Deliver",
    text: "On the day, our team runs the programme quietly in the background, so you can focus on your people.",
    tags: "Check-in · Coordination · Debrief",
  },
];

export function Process() {
  return (
    <section id="process" className="border-y border-border bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Process"
            title="how we work."
            description="Four stages. One team. You always know what happens next."
          />
        </div>

        <Reveal>
          <ol className="list-rows">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 py-8 sm:grid-cols-[4rem_1fr]">
                <span className="font-mono text-sm text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl font-normal tracking-tight sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{s.text}</p>
                  <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">{s.tags}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
