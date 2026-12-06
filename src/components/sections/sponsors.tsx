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
    name: "Headline partner",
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
    name: "Gold sponsor",
    note: "Featured",
    featured: false,
    price: undefined as number | undefined,
    perks: ["Panel or workshop slot", "Exhibition space", "Delegate passes", "Logo on stage and the website"],
  },
  {
    name: "Exhibitor",
    note: "Stand",
    featured: false,
    price: exhibition.price as number | undefined,
    perks: ["Exhibition space at HR Day 2027", "One delegate ticket included", "Keynotes, panels, workshops and networking"],
  },
];

const involve = [
  {
    title: "Host your own HR Day moment",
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
    title: "Campaign toolkit",
    text: "Banners, social images and email signatures to help your team promote HR Day Zimbabwe.",
    cta: undefined,
    option: undefined,
  },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Partner with HR Day 2027"
          title="sponsor HR Day 2027."
          description="Put your organisation in front of the leaders who shape how Zimbabwe hires, develops and looks after its people."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <article className={cn("matte flex h-full flex-col rounded-[1.5rem] p-8", t.featured && "border-ember hover:border-ember")}>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-normal tracking-tight">{t.name}</h3>
                  <span
                    className={cn(
                      "rounded-full border px-3 py-0.5 text-[0.65rem] font-semibold tracking-wider uppercase",
                      t.featured ? "border-ember text-ember-deep dark:text-ember" : "border-border text-muted-foreground",
                    )}
                  >
                    {t.note}
                  </span>
                </div>
                {t.price ? (
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-extrabold tabular-nums">{formatUsd(t.price)}</span>
                    <span className="text-sm text-muted-foreground">USD / ticket</span>
                  </p>
                ) : (
                  <p className="mt-6 text-sm text-muted-foreground">Pricing in the sponsor prospectus</p>
                )}
                <ul className="mt-8 space-y-3">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed">
                      <CheckIcon className={cn("mt-0.5 size-4 shrink-0", t.featured ? "text-ember" : "text-leaf")} strokeWidth={1.75} />
                      <span className="text-muted-foreground">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-10">
                  {t.price ? (
                    <a href="#contact" data-intent="attend" data-intent-option={exhibition.option} className="btn-outline w-full">
                      Book exhibition space <Arrow />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      data-intent="sponsor"
                      data-intent-option={t.name}
                      className={cn("w-full", t.featured ? "btn-ember" : "btn-outline")}
                    >
                      Request the prospectus <Arrow />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Headline and Gold benefits shown are indicative; final details and pricing are in the sponsor prospectus.
        </p>

        {/* Get involved */}
        <div className="mt-24">
          <Reveal>
            <h3 className="text-3xl font-normal tracking-tight sm:text-4xl">more ways to take part.</h3>
          </Reveal>
          <Reveal>
            <ul className="list-rows mt-8">
              {involve.map((it) => (
                <li key={it.title} className="grid gap-3 py-7 md:grid-cols-[1fr_1.3fr_12rem] md:items-baseline md:gap-8">
                  <p className="font-heading text-2xl">{it.title}</p>
                  <p className="leading-relaxed text-muted-foreground">{it.text}</p>
                  {it.cta ? (
                    <a
                      href="#contact"
                      data-intent="speak"
                      data-intent-option={it.option}
                      className="inline-flex items-center gap-1.5 text-sm font-medium md:justify-self-end"
                    >
                      <span className="border-b border-foreground/30 pb-0.5 transition-colors hover:border-foreground">{it.cta}</span>
                      <Arrow />
                    </a>
                  ) : (
                    <span className="text-xs tracking-wider text-muted-foreground uppercase md:justify-self-end">Coming soon</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
