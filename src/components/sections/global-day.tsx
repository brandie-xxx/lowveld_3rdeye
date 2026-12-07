import Image from "next/image";
import { Arrow } from "@/components/arrow";
import { Reveal } from "@/components/reveal";

// Facts as published on internationalhrday.org.
const stats = [
  { value: "20 May", label: "Every year, worldwide" },
  { value: "2019", label: "First celebrated, in seven pilot countries" },
  { value: "80+", label: "Countries taking part by 2024" },
];

const ways = [
  {
    title: "Host an HR Day Moment",
    text: "Planning something at your organisation on 20 May? Tell us and we'll feature it alongside the main event.",
    cta: "Submit your activity",
    href: "#contact",
    intent: "speak",
    option: "Host an HR Day activity",
  },
  {
    title: "Speak at HR Day",
    text: "Have an insight HR leaders need to hear? Put yourself forward for a keynote, panel or workshop.",
    cta: "Propose a session",
    href: "#contact",
    intent: "speak",
    option: undefined,
  },
  {
    title: "Campaign Toolkit",
    text: "Official International HR Day logos, banners and social graphics to help your team spread the word.",
    cta: "Open the official toolkit",
    href: "https://internationalhrday.org/resources-toolkit/",
    intent: undefined,
    option: undefined,
  },
] as const;

/** International HR Day, the global day behind our Zimbabwe edition, and the ways to take part. */
export function GlobalDay() {
  return (
    <section id="global-day" aria-labelledby="global-day-title" className="shell py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal as="header">
          <p className="eyebrow">The Global Day</p>
          <h2 id="global-day-title" className="mt-4 text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            One Day a Year for the <span className="accent-ember">People Profession</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            International HR Day recognises the work HR and people professionals do for organisations and the people in
            them. Started by the European Association for People Management, it is now marked by HR communities around
            the world. International HR Day Zimbabwe brings it home.
          </p>
          <figure className="mt-10 border-l-2 border-ember pl-6">
            <blockquote className="font-hero text-3xl leading-tight font-semibold tracking-[-0.02em] sm:text-4xl">
              Lead change. Keep it human.
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              The 2027 global message ·{" "}
              <a
                href="https://internationalhrday.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                internationalhrday.org
              </a>
            </figcaption>
          </figure>
        </Reveal>

        <div className="grid content-start gap-3">
          <Reveal as="figure" delay={0.04} className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
            <Image
              src="/images/global-day.jpg"
              alt="HR and people professionals working together"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal as="dl" delay={0.08} className="grid content-start gap-3 sm:grid-cols-3">
            {stats.map((s) => (
              <div
                key={s.value}
                className="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-ember-soft p-5 sm:p-6 dark:bg-white/[0.04]"
              >
                <dd className="order-first text-4xl font-semibold tracking-[-0.04em] sm:text-[2.75rem]">{s.value}</dd>
                <dt className="text-sm leading-snug text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <Reveal as="ul" delay={0.1} className="mt-16 grid gap-3 md:grid-cols-3">
        {ways.map((w) => {
          const external = w.href.startsWith("http");
          return (
            <li key={w.title}>
              <a
                href={w.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                data-intent={w.intent}
                data-intent-option={w.option}
                className="matte group flex h-full flex-col rounded-[1.5rem] p-7"
              >
                <h3 className="text-xl tracking-tight">{w.title}</h3>
                <p className="mt-3 mb-8 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-ember-deep dark:text-ember">
                  {w.cta}
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          );
        })}
      </Reveal>
    </section>
  );
}
