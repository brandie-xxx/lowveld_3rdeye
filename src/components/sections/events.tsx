import { CalendarIcon, MapPinIcon, MicIcon, TicketIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import { formatUsd, hrDay, tickets } from "@/lib/site";

const details = [
  { icon: CalendarIcon, label: "Date", value: "Thursday, 20 May 2027" },
  { icon: MapPinIcon, label: "Venue", value: hrDay.venue },
  { icon: MicIcon, label: "Programme", value: "Keynotes, panels, workshops and networking" },
  {
    icon: TicketIcon,
    label: "Tickets",
    value: `${formatUsd(tickets[0].price)} delegate · ${formatUsd(tickets[1].price)} with exhibition`,
  },
];

/** The next event, given the whole width. */
export function Events() {
  return (
    <section id="events" className="shell py-24 sm:py-32">
      <SectionHeading eyebrow="Events" title="What’s On" description="Dates and tickets land here first." />

      <Reveal as="article" className="matte mt-14 grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-72 sm:min-h-96">
          <Image
            src="/images/event-hr-day.jpg"
            alt="HR professionals in the audience at a conference session"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          <span className="absolute top-5 left-5 rounded-full bg-ember-cta px-3 py-1 text-xs font-medium text-white">
            Up next · Flagship
          </span>
          <p
            aria-hidden
            className="absolute inset-x-0 bottom-0 bg-[oklch(0.18_0.025_45)]/85 px-6 font-sans py-4 text-[clamp(2.5rem,5vw,4.25rem)] leading-none font-semibold tracking-[-0.03em] text-white sm:px-8 sm:py-5"
          >
            20<span className="text-ember">/</span>05<span className="text-ember">/</span>27
          </p>
        </div>

        <div className="flex flex-col p-7 sm:p-10">
          <p className="eyebrow text-ember-deep dark:text-ember">Co-hosted with Third Eye Africa</p>
          <h3 className="mt-3 text-3xl leading-[1.05] tracking-tight sm:text-4xl">
            {hrDay.name} {hrDay.edition}
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A day for the people who look after people, on International HR Day.
          </p>

          <dl className="mt-8 divide-y divide-border border-y border-border">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 py-3.5 text-sm">
                <Icon
                  className="mt-0.5 size-4 shrink-0 text-ember-deep dark:text-ember"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <dt className="w-24 shrink-0 text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
            <a href="#tickets" className="btn-ember">
              Get tickets <Arrow />
            </a>
            <a href="#hr-day" className="btn-outline">
              Event details
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
