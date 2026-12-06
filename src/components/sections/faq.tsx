import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const faqs = [
  {
    q: "How far in advance should we book?",
    a: "As early as you can, especially for weddings and peak-season dates. Get in touch even if your plans are still taking shape and we'll advise on timelines.",
  },
  {
    q: "Do you plan the full event, or individual parts?",
    a: "Both. We can take care of everything from concept to clean-up, or support you with specific services such as décor, production or on-the-day coordination.",
  },
  {
    q: "Can you work within our budget?",
    a: "Yes. We'll start with a clear conversation about budget and priorities, then recommend where to invest for the most impact.",
  },
  {
    q: "Do you travel outside the Lowveld?",
    a: "The Lowveld is home, but we're happy to discuss events further afield. Tell us about your location when you enquire.",
  },
  {
    q: "What does the partnership with Third Eye Africa mean for me?",
    a: "Access to strategic and business expertise alongside our creative team, which is especially valuable for corporate and large-scale events.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description={
            <>
              Can&apos;t find what you need?{" "}
              <a href="#contact" className="font-medium text-foreground underline decoration-leaf underline-offset-4">
                Ask us directly
              </a>
              .
            </>
          }
        />
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border py-2">
                <AccordionTrigger className="py-5 font-heading text-xl font-normal hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
