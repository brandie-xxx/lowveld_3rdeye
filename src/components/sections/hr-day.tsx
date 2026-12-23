"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { formatUsd, hrDay, hrDayCalendar, tickets } from "@/lib/site";
import { cn } from "@/lib/utils";
import { copyText, shareHrDay } from "@/lib/share";
import { useCountdown } from "@/lib/use-countdown";

const formats = [
  { title: "Keynotes", text: "Leaders on the future of work and people in Zimbabwe and beyond." },
  { title: "Panels", text: "Practitioners debate the issues HR teams face right now." },
  { title: "Workshops", text: "Hands-on sessions you can take straight back to your organisation." },
  { title: "Networking", text: "Meet peers, partners and sponsors across the HR community." },
];

const linkCls =
  "underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white";

export function HrDay() {
  const c = useCountdown();
  const units = [
    { label: "Days", value: c?.days },
    { label: "Hours", value: c?.hours },
    { label: "Minutes", value: c?.minutes },
    { label: "Seconds", value: c?.seconds },
  ];

  return (
    <section
      id="hr-day"
      aria-labelledby="hr-day-title"
      className="m-2 overflow-hidden rounded-[2rem] bg-[oklch(0.18_0.025_45)] pb-20 text-white sm:m-3 sm:pb-24"
    >
      {/* Event hero: a full background image under the title, date and countdown. */}
      <div className="relative isolate">
        <Image src="/images/hr-day-hero.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-center" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,oklch(0.18_0.025_45/0.9)_0%,oklch(0.18_0.025_45/0.72)_55%,oklch(0.18_0.025_45/0.62)_100%),linear-gradient(180deg,oklch(0.18_0.025_45/0.3)_0%,transparent_30%,transparent_70%,oklch(0.18_0.025_45)_100%)]"
        />
        <div className="shell-inset pt-20 pb-16 sm:pt-24">
          {/* Co-host lockup */}
          <Reveal
            as="p"
            className="eyebrow eyebrow-ember flex border-b border-white/12 pb-8 tracking-[0.18em] sm:tracking-[0.28em]"
          >
            Co-hosted by Lowveld Events &amp; Third Eye Africa
          </Reveal>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <h2 id="hr-day-title" className="text-[clamp(1.875rem,3.6vw,3.25rem)] leading-[1.06] tracking-[-0.02em]">
                International HR Day <span className="text-ember">Zimbabwe {hrDay.edition}</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75">
                A day for the people who look after people. HR leaders, practitioners and partners from across the
                country, together on 20 May, International HR Day.
              </p>
              <p className="mt-4 text-sm text-white/60">
                This year&apos;s global message: <q className="text-white/85">Lead change. Keep it human.</q>
              </p>
              <button
                type="button"
                onClick={() => copyText(hrDay.hashtag, "Hashtag")}
                aria-label={`Copy hashtag ${hrDay.hashtag}`}
                className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-ember/60 bg-ember/10 px-4 py-2.5 text-lg font-semibold text-ember transition-colors hover:border-ember hover:bg-ember/20 sm:text-xl"
              >
                {hrDay.hashtag}
                <CopyIcon className="size-4" strokeWidth={1.75} />
              </button>
            </Reveal>

            {/* Event image with the date laid over it. Swap public/images/hr-day-2027.jpg for a real photo. */}
            <Reveal as="figure" delay={0.05} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/hr-day-2027.jpg"
                alt="A speaker addressing a full conference hall"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption
                aria-label={`Thursday, ${hrDay.dateLabel}`}
                className="absolute inset-x-0 bottom-0 bg-[oklch(0.18_0.025_45)]/85 px-6 py-5 text-[clamp(3rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.02em] sm:px-8 sm:py-6"
              >
                20<span className="text-ember">/</span>05<span className="text-ember">/</span>27
              </figcaption>
            </Reveal>
          </div>

          {/* Countdown, with the key details beside it */}
          <Reveal
            delay={0.1}
            className="mt-16 flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12"
          >
            <div
              role="timer"
              aria-live="off"
              aria-label={c ? `${c.days} days until ${hrDay.name}` : `Countdown to ${hrDay.dateLabel}`}
              className="flex gap-5 sm:gap-8"
            >
              {units.map((u) => (
                <p key={u.label} className="font-sans text-[2.25rem] font-semibold tracking-[-0.02em] tabular-nums sm:text-[4.5rem]">
                  {u.value === undefined ? "--" : String(u.value).padStart(2, "0")}
                  <span className="mt-3 block font-sans text-[0.6rem] font-normal tracking-[0.16em] text-white/55 uppercase sm:text-xs sm:tracking-[0.25em]">
                    {u.label}
                  </span>
                </p>
              ))}
            </div>
            <dl className="grid gap-x-8 gap-y-3 border-white/15 text-sm sm:grid-cols-3 lg:grid-cols-1 lg:border-l lg:pl-12">
              {[
                ["Venue", hrDay.venue],
                ["For", "HR leaders, practitioners & partners"],
                ["Tickets", `From ${formatUsd(tickets[0].price)}`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs tracking-[0.2em] text-white/50 uppercase">{k}</dt>
                  <dd className="mt-1 text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Actions */}
          <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#tickets" className="btn-ember">
              Get tickets <Arrow />
            </a>
            <a href="#sponsors" className="btn-outline-dark">
              Become a sponsor <Arrow />
            </a>
          </Reveal>

          <Reveal
            as="p"
            delay={0.2}
            className="mt-6 flex font-sans flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65"
          >
            Save the date:
            <a href={hrDayCalendar.ics} className={linkCls}>
              Apple / Outlook (.ics)
            </a>
            <a href={hrDayCalendar.google} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Google Calendar
            </a>
            <button type="button" onClick={() => shareHrDay()} className={linkCls}>
              Share with your team
            </button>
          </Reveal>
        </div>
      </div>

      <div className="shell-inset">
        {/* Tickets */}
        <section id="tickets" aria-labelledby="tickets-title" className="scroll-mt-28 border-t border-white/12 pt-14">
          <Reveal as="header" className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="eyebrow eyebrow-ember sm:col-span-2">Tickets</p>
            <h3 id="tickets-title" className="font-hero text-3xl tracking-[-0.015em] sm:text-5xl">
              Choose Your Ticket
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-right">
              Prices in US dollars, per ticket. Request yours below and we&apos;ll reply to confirm your booking.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {tickets.map((t, i) => (
              <Reveal
                as="article"
                key={t.id}
                delay={i * 0.06}
                className={cn(
                  "relative flex flex-col rounded-[1.5rem] border p-8 sm:p-10",
                  t.featured ? "border-ember bg-white/[0.04]" : "border-white/15",
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h4 className="font-heading text-3xl">{t.name}</h4>
                  {t.featured ? (
                    <span className="shrink-0 rounded-full border border-ember px-3 py-1 text-[0.65rem] font-semibold tracking-wider text-ember uppercase">
                      For exhibitors
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65 sm:min-h-[3.25rem]">{t.summary}</p>
                <p className="mt-8 text-sm text-white/60">
                  <span
                    className={cn(
                      "mr-2 text-6xl font-semibold tracking-[-0.03em] text-white sm:text-7xl",
                      t.featured && "text-ember",
                    )}
                  >
                    {formatUsd(t.price)}
                  </span>
                  USD / ticket
                </p>
                <ul className="mt-8 mb-10 space-y-3">
                  {t.includes.map((inc) => (
                    <li key={inc} className="flex gap-3 text-sm text-white/80">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-ember" strokeWidth={1.75} />
                      {inc}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  data-intent="attend"
                  data-intent-option={t.option}
                  className={cn("mt-auto w-full", t.featured ? "btn-ember" : "btn-light")}
                >
                  Request {t.featured ? "exhibition tickets" : "delegate tickets"} <Arrow />
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Programme formats */}
        <Reveal
          as="header"
          id="programme"
          className="mt-20 flex scroll-mt-28 flex-col justify-between gap-4 border-t border-white/12 pt-14 sm:flex-row sm:items-end"
        >
          <div>
            <h3 className="font-hero text-3xl tracking-[-0.015em] sm:text-4xl">What to Expect</h3>
            <p className="mt-2 text-sm text-white/60">Full programme and speakers announced soon.</p>
          </div>
          <a href="#contact" data-intent="attend" className={cn(linkCls, "text-sm text-white/85")}>
            Get early programme updates
          </a>
        </Reveal>
        <Reveal as="ol" className="list-rows-dark numbered numbered-dark mt-10">
          {formats.map((f) => (
            <li key={f.title} className="grid gap-1 py-6 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6">
              <h4 className="font-heading text-3xl">{f.title}</h4>
              <p className="leading-relaxed text-white/65">{f.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
