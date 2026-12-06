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
      className="m-2 rounded-[2rem] bg-[oklch(0.18_0.025_45)] py-20 text-white sm:m-3 sm:py-24"
    >
      <div className="shell sm:px-12">
        {/* Co-host lockup */}
        <Reveal as="p" className="eyebrow eyebrow-ember flex border-b border-white/12 pb-8 tracking-[0.18em] sm:tracking-[0.28em]">
          Co-hosted by Lowveld Events &amp; Third Eye Africa
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2
              id="hr-day-title"
              className="text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.02] tracking-[-0.035em]"
            >
              International HR Day <span className="text-ember">Zimbabwe {hrDay.edition}</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
              A day for the people who look after people. HR leaders, practitioners and partners from across the
              country, together on 20 May, International HR Day.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/60">
              This year&apos;s global message: <q className="text-white/85">Lead change. Keep it human.</q>
              <button
                type="button"
                onClick={() => copyText(hrDay.hashtag, "Hashtag")}
                aria-label={`Copy hashtag ${hrDay.hashtag}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-0.5 text-xs transition-colors hover:border-white/50 hover:text-white"
              >
                {hrDay.hashtag}
                <CopyIcon className="size-3" strokeWidth={1.5} />
              </button>
            </p>
          </Reveal>

          {/* Event image with the date laid over it. Swap public/images/hr-day-2027.jpg for a real photo. */}
          <Reveal as="figure" delay={0.05} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/hr-day-2027.jpg"
              alt="An evening HR Day venue under festoon lights"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute inset-x-0 top-0 p-6 sm:p-8">
              <span className="block font-display text-[clamp(3rem,7vw,5.5rem)] leading-none tabular-nums">
                20<span className="text-ember">/</span>05<span className="text-ember">/</span>27
              </span>
              <span className="mt-3 block text-xs tracking-[0.28em] text-white/75 uppercase">
                Thursday · {hrDay.dateLabel}
              </span>
            </figcaption>
          </Reveal>
        </div>

        {/* Countdown */}
        <Reveal
          delay={0.1}
          role="timer"
          aria-live="off"
          aria-label={c ? `${c.days} days until ${hrDay.name}` : `Countdown to ${hrDay.dateLabel}`}
          className="mt-14 grid grid-cols-4 divide-x divide-white/12 rounded-2xl border border-white/12"
        >
          {units.map((u) => (
            <p
              key={u.label}
              className="px-3 py-6 text-center font-mono text-3xl font-medium tabular-nums sm:py-8 sm:text-6xl"
            >
              {u.value === undefined ? "--" : String(u.value).padStart(2, "0")}
              <span className="mt-2 block font-sans text-[0.6rem] font-normal tracking-[0.25em] text-white/55 uppercase sm:text-xs">
                {u.label}
              </span>
            </p>
          ))}
        </Reveal>

        {/* Details + actions */}
        <Reveal delay={0.15} className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <dl className="grid gap-x-10 gap-y-3 text-sm sm:grid-cols-3">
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
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#tickets" className="btn-ember">
              Get tickets <Arrow />
            </a>
            <a href="#sponsors" className="btn-outline-dark">
              Become a sponsor <Arrow />
            </a>
          </div>
        </Reveal>

        <Reveal as="p" delay={0.2} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65">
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

        {/* Tickets */}
        <section
          id="tickets"
          aria-labelledby="tickets-title"
          className="mt-20 scroll-mt-28 border-t border-white/12 pt-14"
        >
          <Reveal as="header" className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="eyebrow eyebrow-ember sm:col-span-2">Tickets</p>
            <h3 id="tickets-title" className="text-3xl tracking-tight sm:text-5xl">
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
                {t.featured ? (
                  <span className="absolute top-8 right-8 rounded-full border border-ember px-3 py-1 text-[0.65rem] font-semibold tracking-wider text-ember uppercase sm:top-10 sm:right-10">
                    For exhibitors
                  </span>
                ) : null}
                <h4 className="font-heading text-2xl">{t.name}</h4>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65 sm:min-h-[2.75rem]">{t.summary}</p>
                <p className="mt-8 text-sm text-white/60">
                  <span
                    className={cn(
                      "mr-2 font-display text-6xl font-extrabold tracking-tight text-white tabular-nums sm:text-7xl",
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
          className="mt-20 flex flex-col justify-between gap-4 border-t border-white/12 pt-14 sm:flex-row sm:items-end"
        >
          <h3 className="text-3xl tracking-tight sm:text-4xl">What to Expect</h3>
          <p className="text-xs tracking-[0.2em] text-white/55 uppercase">Full programme & speakers announced soon</p>
        </Reveal>
        <Reveal as="ol" className="list-rows-dark numbered numbered-dark mt-10">
          {formats.map((f) => (
            <li key={f.title} className="grid gap-1 py-6 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6">
              <h4 className="font-heading text-2xl">{f.title}</h4>
              <p className="leading-relaxed text-white/65">{f.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
