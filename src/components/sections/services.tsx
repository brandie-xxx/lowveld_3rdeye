import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const services = [
  {
    title: "HR Conferences & Summits",
    text: "Programme design, speakers, delegate registration and on-the-day coordination, from 50 delegates to a national summit.",
  },
  {
    title: "HR Awards & Recognition",
    text: "Awards evenings that celebrate HR excellence and the people practices behind great workplaces.",
  },
  {
    title: "Workshops & Masterclasses",
    text: "Focused learning days for HR teams and people leaders, from briefing facilitators to the last evaluation form.",
  },
  {
    title: "Leadership & HR Forums",
    text: "Roundtables, networking breakfasts and member forums where practitioners compare notes.",
  },
  {
    title: "Engagement & Wellness Days",
    text: "Employee wellness, engagement and team days that HR teams can be proud to put their name to.",
  },
  {
    title: "Production & Logistics",
    text: "Venues, AV, delegate registration, badges and run-sheets: the details delegates never see.",
  },
];

export function Services() {
  return (
    <section id="services" className="shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Services"
        title="What We Run"
        description="HR events are all we do. Pick one service or hand us the whole programme."
      >
        <a href="#contact" data-intent="event" className="btn-outline">
          Start a brief <Arrow />
        </a>
      </SectionHeading>

      <Reveal as="ol" className="list-rows numbered mt-14">
        {services.map((s) => (
          <li key={s.title} className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline sm:gap-8">
            <h3 className="text-2xl font-normal tracking-tight sm:text-3xl">{s.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
