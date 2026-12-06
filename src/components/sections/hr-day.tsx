"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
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

const linkCls = "underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white";

export function HrDay() {
  const c = useCountdown();
  const units = [
    { label: "Days", value: c?.days },
    { label: "Hours", value: c?.hours },
    { label: "Minutes", value: c?.minutes },
    { label: "Seconds", value: c?.seconds },
  ];

  return (
    <section id="hr-day" aria-labelledby="hr-day-title" className="px-2 py-6 sm:px-3">
      <div className="rounded-[2rem] bg-[oklch(0.18_0.025_45)] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-12 sm:py-24">
          {/* Co-host lockup */}
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b border-white/12 pb-8">
            <p className="eyebrow eyebrow-ember">Co-hosted by</p>
            <div className="flex items-center gap-4">
              <LowveldLogo variant="horizontal" tone="light" className="h-auto w-32" />
              <span aria-hidden className="text-white/40">×</span>
              <ThirdEyeLogo tone="light" className="h-auto w-28" />
            </div>
          </Reveal>

          <div className="mt-12 grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal>
              <h2 id="hr-day-title" className="text-[clamp(2.3rem,5.4vw,5rem)] leading-[1.02] font-normal tracking-[-0.02em]">
                International HR Day <span className="text-ember">Zimbabwe {hrDay.edition}</span>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
                A day for the people who look after people. HR leaders, practitioners and partners from across the country,
                together on 20 May, International HR Day.
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/60">
                This year&apos;s global message: <span className="text-white/85">&ldquo;Lead change. Keep it human.&rdquo;</span>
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

            <Reveal delay={0.05} className="lg:text-right">
              <p className="font-heading text-[clamp(3.2rem,8vw,7rem)] leading-none tabular-nums">
                20<span className="text-ember">.</span>05<span className="text-ember">.</span>27
              </p>
              <p className="mt-3 text-xs tracking-[0.28em] text-white/60 uppercase">Thursday · {hrDay.dateLabel}</p>
            </Reveal>
          </div>

          {/* Countdown */}
          <Reveal delay={0.1} className="mt-14">
            <div
              role="timer"
              aria-live="off"
              aria-label={c ? `${c.days} days until ${hrDay.name}` : `Countdown to ${hrDay.dateLabel}`}
              className="grid grid-cols-4 divide-x divide-white/12 rounded-2xl border border-white/12"
            >
              {units.map((u) => (
                <div key={u.label} className="px-3 py-6 text-center sm:py-8">
                  <span className="block font-mono text-3xl font-medium tabular-nums sm:text-6xl">
                    {u.value === undefined ? "--" : String(u.value).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-[0.6rem] tracking-[0.25em] text-white/55 uppercase sm:text-xs">{u.label}</span>
                </div>
              ))}
            </div>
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

          <Reveal delay={0.2} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65">
            <span>Save the date:</span>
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
          <div id="tickets" className="mt-20 scroll-mt-28 border-t border-white/12 pt-14">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow eyebrow-ember">Tickets</p>
                <h3 className="mt-4 text-3xl font-normal tracking-tight sm:text-5xl">choose your ticket.</h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-right">
                Prices in US dollars, per ticket. Request yours below and we&apos;ll reply to confirm your booking.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {tickets.map((t, i) => (
                <Reveal key={t.id} delay={i * 0.06}>
                  <article
                    className={cn(
                      "flex h-full flex-col rounded-[1.5rem] border p-8 sm:p-10",
                      t.featured ? "border-ember bg-white/[0.04]" : "border-white/15",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-heading text-2xl">{t.name}</h4>
                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65 sm:min-h-[2.75rem]">{t.summary}</p>
                      </div>
                      {t.featured ? (
                        <span className="shrink-0 rounded-full border border-ember px-3 py-1 text-[0.65rem] font-semibold tracking-wider text-ember uppercase">
                          For exhibitors
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-8 flex items-baseline gap-2">
                      <span className={cn("font-heading text-6xl font-extrabold tracking-tight tabular-nums sm:text-7xl", t.featured && "text-ember")}>
                        {formatUsd(t.price)}
                      </span>
                      <span className="text-sm text-white/60">USD / ticket</span>
                    </p>
                    <ul className="mt-8 space-y-3">
                      {t.includes.map((inc) => (
                        <li key={inc} className="flex gap-3 text-sm text-white/80">
                          <CheckIcon className="mt-0.5 size-4 shrink-0 text-ember" strokeWidth={1.75} />
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-10">
                      <a
                        href="#contact"
                        data-intent="attend"
                        data-intent-option={t.option}
                        className={cn("w-full", t.featured ? "btn-ember" : "btn-light")}
                      >
                        Request {t.featured ? "exhibition tickets" : "delegate tickets"} <Arrow />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Programme formats */}
          <div className="mt-20 border-t border-white/12 pt-14">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h3 className="text-3xl font-normal tracking-tight sm:text-4xl">what to expect.</h3>
              <p className="text-xs tracking-[0.2em] text-white/55 uppercase">Full programme & speakers announced soon</p>
            </Reveal>
            <Reveal>
              <ol className="list-rows-dark mt-10">
                {formats.map((f, i) => (
                  <li key={f.title} className="grid gap-1 py-6 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6">
                    <span className="font-mono text-sm text-white/45 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-heading text-2xl">{f.title}</p>
                    <p className="leading-relaxed text-white/65">{f.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
