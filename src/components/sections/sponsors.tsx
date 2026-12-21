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

export function Sponsors() {
  return (
    <section id="sponsors" className="shell pt-4 pb-24 sm:pt-8 sm:pb-32">
      <SectionHeading
        eyebrow="Partner with us"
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
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-3xl tracking-tight">{t.name}</h3>
              <span
                className={cn(
                  "shrink-0 rounded-full border px-3 py-0.5 text-[0.65rem] font-semibold tracking-wider uppercase",
                  t.featured ? "border-ember text-ember-deep dark:text-ember" : "border-border text-muted-foreground",
                )}
              >
                {t.note}
              </span>
            </div>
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
    </section>
  );
}
