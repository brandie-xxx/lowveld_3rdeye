import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const steps = [
  { title: "Discover", text: "We listen first: your vision, guests, budget and the feeling you want people to leave with." },
  { title: "Design", text: "A clear concept, venue and supplier plan, with a transparent proposal you can sign off on." },
  { title: "Produce", text: "We coordinate every supplier, timeline and detail so nothing is left to chance." },
  { title: "Celebrate", text: "On the day, our team runs the show so you can simply enjoy it." },
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-muted/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="A calm, considered process"
          description="Four clear stages, one dedicated team, and no surprises along the way."
        />

        <ol className="relative mt-20 grid gap-10 before:absolute before:top-7 before:right-[12%] before:left-[12%] before:hidden before:h-px before:bg-gradient-to-r before:from-transparent before:via-leaf/50 before:to-transparent md:grid-cols-4 md:gap-6 md:before:block">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="relative flex flex-col items-center text-center">
              <span className="relative grid size-14 place-items-center rounded-full border border-border bg-background font-heading text-xl text-forest shadow-sm dark:text-leaf">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-2xl font-normal">{s.title}</h3>
              <p className="mt-3 max-w-[16rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
