import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const services = [
  {
    title: "HR conferences & summits",
    text: "Programme design, speakers, delegate registration and on-the-day coordination, from 50 delegates to a national summit.",
  },
  {
    title: "HR awards & recognition",
    text: "Awards evenings that celebrate HR excellence and the people practices behind great workplaces.",
  },
  {
    title: "Workshops & masterclasses",
    text: "Focused learning days for HR teams and people leaders, from briefing facilitators to the last evaluation form.",
  },
  {
    title: "Leadership & HR forums",
    text: "Roundtables, networking breakfasts and member forums where practitioners compare notes.",
  },
  {
    title: "Engagement & wellness days",
    text: "Employee wellness, engagement and team days that HR teams can be proud to put their name to.",
  },
  {
    title: "Production & logistics",
    text: "Venues, AV, delegate registration, badges and run-sheets: the details delegates never see.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Services"
            title="what we run."
            description="HR events are all we do. Pick one service or hand us the whole programme."
          />
          <Reveal>
            <a href="#contact" data-intent="event" className="btn-outline">
              Start a brief <Arrow />
            </a>
          </Reveal>
        </div>

        <Reveal>
          <ol className="list-rows mt-14">
            {services.map((s, i) => (
              <li key={s.title} className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline sm:gap-8">
                <span className="font-mono text-sm text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-normal tracking-tight sm:text-3xl">{s.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
