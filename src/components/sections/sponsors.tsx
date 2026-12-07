import { CheckIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { formatUsd, tickets } from "@/lib/site";
import { cn } from "@/lib/utils";

const exhibition = tickets[1];

// Headline and Gold contents are indicative; confirm with the hosts before launch.
const tiers = [
  {
    name: "Headline Partner",
    option: "Headline partner",
    note: "Premier",
    featured: true,
    price: undefined as number | undefined,
    perks: [
      "Naming alongside the hosts on all event branding",
      "Keynote or welcome address slot",
      "Premium exhibition space",
      "Delegate passes for your team",
      "Logo on stage, badges and the website",
    ],
  },
  {
    name: "Gold Sponsor",
    option: "Gold sponsor",
    note: "Featured",
    featured: false,
    price: undefined as number | undefined,
    perks: ["Panel or workshop slot", "Exhibition space", "Delegate passes", "Logo on stage and the website"],
  },
  {
    name: "Exhibitor",
    option: exhibition.option,
    note: "Stand",
    featured: false,
    price: exhibition.price as number | undefined,
    perks: [
      "Exhibition space at HR Day 2027",
      "One delegate ticket included",
      "Keynotes, panels, workshops and networking",
    ],
  },
];

const involve = [
  {
    title: "Host Your Own HR Day Moment",
    text: "Planning an activity at your organisation on 20 May? Tell us and we'll feature it alongside the main event.",
    cta: "Submit your activity",
    option: "Host an HR Day activity" as string | undefined,
  },
  {
    title: "Speak at HR Day",
    text: "Have an insight HR leaders need to hear? Put yourself forward for a keynote, panel or workshop.",
    cta: "Propose a session",
    option: undefined,
  },
  {
    title: "Campaign Toolkit",
    text: "Banners, social images and email signatures to help your team promote HR Day Zimbabwe.",
    cta: undefined,
    option: undefined,
  },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Partner with HR Day 2027"
        title="Sponsor HR Day 2027"
        description="Put your organisation in front of the leaders who shape how Zimbabwe hires, develops and looks after its people."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {tiers.map((t, i) => (
          <Reveal
            as="article"
            key={t.name}
            delay={i * 0.06}
            className={cn(
              "matte relative flex flex-col rounded-[1.5rem] p-8",
              t.featured && "border-ember hover:border-ember",
            )}
          >
            <span
              className={cn(
                "absolute top-9 right-8 rounded-full border px-3 py-0.5 text-[0.65rem] font-semibold tracking-wider uppercase",
                t.featured ? "border-ember text-ember-deep dark:text-ember" : "border-border text-muted-foreground",
              )}
            >
              {t.note}
            </span>
            <h3 className="text-2xl tracking-tight">{t.name}</h3>
            <p className="mt-6 text-sm text-muted-foreground">
              {t.price ? (
                <>
                  <span className="mr-2 text-4xl font-semibold tracking-[-0.02em] text-foreground">
                    {formatUsd(t.price)}
                  </span>
                  USD / ticket
                </>
              ) : (
                "Pricing in the sponsor prospectus"
              )}
            </p>
            <ul className="mt-8 mb-10 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {t.perks.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckIcon
                    className={cn("mt-0.5 size-4 shrink-0", t.featured ? "text-ember" : "text-leaf")}
                    strokeWidth={1.75}
                  />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              data-intent={t.price ? "attend" : "sponsor"}
              data-intent-option={t.option}
              className={cn("mt-auto w-full", t.featured ? "btn-ember" : "btn-outline")}
            >
              {t.price ? "Book exhibition space" : "Request the prospectus"} <Arrow />
            </a>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Headline and Gold benefits shown are indicative; final details and pricing are in the sponsor prospectus.
      </p>

      <Reveal as="h3" className="mt-24 text-3xl tracking-tight sm:text-4xl">
        More Ways to Take Part
      </Reveal>
      <Reveal as="ul" className="list-rows mt-8">
        {involve.map((it) => (
          <li key={it.title} className="grid gap-3 py-7 md:grid-cols-[1fr_1.3fr_12rem] md:items-baseline md:gap-8">
            <h4 className="font-heading text-2xl">{it.title}</h4>
            <p className="leading-relaxed text-muted-foreground">{it.text}</p>
            {it.cta ? (
              <a
                href="#contact"
                data-intent="speak"
                data-intent-option={it.option}
                className="inline-flex items-center gap-1.5 text-sm font-medium underline decoration-foreground/30 underline-offset-6 transition-colors hover:decoration-foreground md:justify-self-end"
              >
                {it.cta} <Arrow />
              </a>
            ) : (
              <span className="text-xs tracking-wider text-muted-foreground uppercase md:justify-self-end">
                Coming soon
              </span>
            )}
          </li>
        ))}
      </Reveal>
    </section>
  );
}
