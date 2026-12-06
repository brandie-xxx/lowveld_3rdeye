import { MessageCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqList, type Faq } from "@/components/sections/faq-list";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const faqs: Faq[] = [
  {
    cat: "HR Day",
    q: "When and where is International HR Day Zimbabwe 2027?",
    a: "Thursday, 20 May 2027, which is International HR Day worldwide. The venue and full programme will be announced here first.",
  },
  {
    cat: "HR Day",
    q: "How much are HR Day 2027 tickets?",
    a: "A delegate ticket is $100. A delegate ticket with exhibition space is $350. Prices are in US dollars, per ticket. Request tickets through the form and we'll reply to confirm your booking.",
  },
  {
    cat: "HR Day",
    q: "Who is HR Day Zimbabwe for?",
    a: "HR directors, managers and practitioners, people leaders, students entering the profession, and the organisations and suppliers who support them.",
  },
  {
    cat: "HR Day",
    q: "How can my organisation sponsor or exhibit?",
    a: "To exhibit, book the $350 delegate + exhibition ticket. For Headline and Gold sponsorship, request the prospectus in the Sponsors section and we'll help you pick the package that fits your goals.",
  },
  {
    cat: "Planning",
    q: "How far in advance should we book?",
    a: "As early as you can, especially for conferences and dates around HR Day in May. Get in touch even if your plans are still taking shape and we'll advise on timelines.",
  },
  {
    cat: "Planning",
    q: "Do you plan the full HR event, or individual parts?",
    a: "Both. We can take care of everything from programme to wrap-up, or support you with specific parts such as venue and AV, delegate registration or on-the-day coordination.",
  },
  {
    cat: "Planning",
    q: "Can you work within our budget?",
    a: "Yes. We'll start with a clear conversation about budget and priorities, then recommend where to invest for the most impact.",
  },
  {
    cat: "Planning",
    q: "Do you travel outside the Lowveld?",
    a: "The Lowveld is home, but we're happy to discuss events further afield. Tell us about your location when you enquire.",
  },
  {
    cat: "Partnership",
    q: "What does the partnership with Third Eye Africa mean for me?",
    a: "HR and strategic expertise alongside our production team, so programmes are built around what HR leaders actually need.",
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
            <p className="mt-2 text-muted-foreground">Tell us about your HR event and we&apos;ll answer anything we haven&apos;t covered here.</p>
            <Button asChild variant="outline" className="mt-6 h-11 rounded-full px-5">
              <a href="#contact" data-intent="event">Ask us directly</a>
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <FaqList faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
