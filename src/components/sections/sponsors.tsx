import { ArrowUpRightIcon, CalendarCheckIcon, CheckIcon, DownloadIcon, MegaphoneIcon, MicIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/spotlight";
import { formatUsd, tickets } from "@/lib/site";
import { cn } from "@/lib/utils";

const exhibition = tickets[1];

// Package contents are indicative; confirm with the hosts before launch.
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
    icon: CalendarCheckIcon,
    title: "Host your own HR Day moment",
    text: "Planning an activity at your organisation on 20 May? Tell us and we'll feature it alongside the main event.",
    cta: "Submit your activity",
    href: "#contact",
    option: "Host an HR Day activity",
  },
  {
    icon: MicIcon,
    title: "Speak at HR Day",
    text: "Have an insight HR leaders need to hear? Put yourself forward for a keynote, panel or workshop.",
    cta: "Propose a session",
    href: "#contact",
    option: undefined,
  },
  {
    icon: DownloadIcon,
    title: "Campaign toolkit",
    text: "Banners, social images and email signatures to help your team promote HR Day Zimbabwe.",
    cta: "Coming soon",
    href: undefined,
    option: undefined,
  },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute -top-20 left-1/2 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-ember/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Partner with HR Day 2027"
          title={
            <>
              Put your brand in front of <em className="text-gradient-brand not-italic">Zimbabwe&apos;s HR community.</em>
            </>
          }
          description="Sponsor and exhibitor packages connect you with the leaders who shape how organisations hire, develop and look after their people."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={cn(
                  "h-full rounded-[2rem] p-px",
                  t.featured ? "bg-brand-blend shadow-2xl shadow-ember/20" : "bg-border",
                )}
              >
                <Spotlight
                  glow={t.featured ? "oklch(0.68 0.2 40 / 0.16)" : undefined}
                  className="flex h-full flex-col rounded-[calc(2rem-1px)] bg-card p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-normal">{t.name}</h3>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[0.65rem] tracking-wider uppercase",
                        t.featured ? "bg-ember text-white" : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {t.note}
                    </span>
                  </div>
                  {t.price ? (
                    <p className="mt-6 flex items-baseline gap-2">
                      <span className="font-heading text-4xl font-extrabold">{formatUsd(t.price)}</span>
                      <span className="text-sm text-muted-foreground">USD / ticket</span>
                    </p>
                  ) : (
                    <p className="mt-6 text-sm text-muted-foreground">Pricing in the sponsor prospectus</p>
                  )}
                  <ul className="mt-8 space-y-3.5">
                    {t.perks.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed">
                        <CheckIcon className={cn("mt-0.5 size-4 shrink-0", t.featured ? "text-ember" : "text-leaf")} />
                        <span className="text-muted-foreground">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <Button
                      asChild
                      variant={t.featured ? "default" : "outline"}
                      className={cn("h-12 w-full rounded-full text-base", t.featured && "bg-ember text-white hover:bg-ember-deep")}
                    >
                      {t.price ? (
                        <a href="#contact" data-intent="attend" data-intent-option={exhibition.option}>
                          Book exhibition space
                        </a>
                      ) : (
                        <a href="#contact" data-intent="sponsor" data-intent-option={t.name}>
                          Request the prospectus
                        </a>
                      )}
                    </Button>
                  </div>
                </Spotlight>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Headline and Gold benefits shown are indicative; final details and pricing are in the sponsor prospectus.
          </p>
        </Reveal>

        {/* Get involved */}
        <div className="mt-24">
          <Reveal className="flex items-center gap-4">
            <MegaphoneIcon className="size-5 text-ember" />
            <h3 className="text-3xl font-normal">More ways to get involved</h3>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {involve.map(({ icon: Icon, title, text, cta, href, option }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <article className="group flex h-full flex-col rounded-3xl border border-border bg-gradient-to-br from-card to-ember-soft/40 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ember/10 dark:to-ember/5">
                  <span className="grid size-11 place-items-center rounded-2xl bg-ember/12 text-ember">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-6 font-heading text-2xl">{title}</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                  {href ? (
                    <a href={href} data-intent="speak" data-intent-option={option} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-deep dark:text-ember">
                      {cta}
                      <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <span className="mt-6 font-mono text-xs tracking-wider text-muted-foreground uppercase">{cta}</span>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
