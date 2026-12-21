import { CalendarDaysIcon, MapPinIcon, MicIcon, TicketIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { Reveal } from "@/components/reveal";
import { formatUsd, hrDay, hrDayCalendar, tickets } from "@/lib/site";

const exhibition = tickets[1];

const facts = [
  { icon: CalendarDaysIcon, label: "Date", value: "Thursday 20/05/27" },
  { icon: MicIcon, label: "Format", value: "Keynotes, panels, workshops" },
  { icon: TicketIcon, label: "Tickets", value: `From ${formatUsd(tickets[0].price)}` },
  { icon: MapPinIcon, label: "Venue", value: hrDay.venue },
];

/** The card that overlaps the foot of the hero: the HR Day actions and key facts in one place. */
export function QuickActions() {
  return (
    <Reveal as="section" aria-label="HR Day 2027 quick actions" className="shell relative z-10 -mt-24 sm:-mt-28">
      <div className="rounded-[1.75rem] border border-border bg-card p-5 shadow-[0_1px_2px_oklch(0_0_0/0.04),0_24px_48px_-24px_oklch(0.3_0.04_60/0.25)] sm:p-8 dark:shadow-none">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow text-ember-deep dark:text-ember">Quick Actions</p>
            <h2 className="mt-2 text-xl tracking-tight sm:text-2xl">Reserve a Seat, Exhibit or Save the Date</h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:justify-end">
            <a href="#tickets" className="btn-ember col-span-2 sm:col-span-1">
              Get tickets <Arrow />
            </a>
            <a href="#contact" data-intent="attend" data-intent-option={exhibition.option} className="btn-primary">
              Book a stand
            </a>
            <a href="#programme" className="btn-outline">
              Programme
            </a>
            <a
              href={hrDayCalendar.google}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline col-span-2 sm:col-span-1"
            >
              Add to calendar
            </a>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-2.5 border-t border-border pt-6 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl bg-muted/60 p-4 dark:bg-white/[0.04]">
              <Icon className="size-[1.1rem] text-ember-deep dark:text-ember" strokeWidth={1.75} aria-hidden />
              <dt className="mt-3 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">{label}</dt>
              <dd className="mt-1 text-sm font-semibold sm:text-[0.8125rem]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
