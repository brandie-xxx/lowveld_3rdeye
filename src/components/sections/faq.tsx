import { MessageCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const faqs = [
  {
    q: "When and where is International HR Day Zimbabwe 2027?",
    a: "Thursday, 20 May 2027, which is International HR Day worldwide. The venue and full programme will be announced here first. Register your interest to be notified.",
  },
  {
    q: "Who is HR Day Zimbabwe for?",
    a: "HR directors, managers and practitioners, people leaders, students entering the profession, and the organisations and suppliers who support them.",
  },
  {
    q: "How can my organisation sponsor or exhibit?",
    a: "Choose the Sponsors section above and request the prospectus. We'll share the available packages and help you pick the one that fits your goals.",
  },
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
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="FAQ" title="Questions, answered" description="Everything you might want to know before we talk." />
          <Reveal delay={0.1} className="mt-10 rounded-3xl border border-border bg-gradient-to-br from-card to-secondary p-7">
            <span className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <MessageCircleIcon className="size-5" />
            </span>
            <p className="mt-5 font-heading text-2xl">Still curious?</p>
            <p className="mt-2 text-muted-foreground">Tell us about your event and we&apos;ll answer anything we haven&apos;t covered here.</p>
            <Button asChild variant="outline" className="mt-6 h-11 rounded-full px-5">
              <a href="#contact">Ask us directly</a>
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border py-2">
                <AccordionTrigger className="py-6 font-heading text-xl font-normal hover:no-underline sm:text-2xl">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
